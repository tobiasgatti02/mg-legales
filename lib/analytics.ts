import "server-only"
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { randomUUID } from "node:crypto"
import { database } from "./blog-store"
import { listArticles } from "./blog-store"

/** First-party measurement: page views and real contact clicks.
 *  No cookies, no IP address, no personal data. A random id kept in the
 *  visitor's sessionStorage only lets us count visits, not people. */
export const eventTypes = ["page_view", "whatsapp_click", "phone_click", "email_click", "map_click", "form_submit"] as const
export type EventType = typeof eventTypes[number]
export type TrackedEvent = { at: string; env: string; type: EventType; path: string; target: string; sid: string }

const contactTypes: EventType[] = ["whatsapp_click", "phone_click", "email_click", "map_click", "form_submit"]
export const eventLabels: Record<EventType, string> = {
  page_view: "Páginas vistas",
  whatsapp_click: "Clics en WhatsApp",
  phone_click: "Llamadas",
  email_click: "Correos",
  map_click: "Cómo llegar",
  form_submit: "Formularios enviados",
}

// Production, preview and local data never mix, even on a shared database.
const environment = () => process.env.VERCEL_ENV || "development"
const filePath = () => join(dirname(process.env.BLOG_DATA_FILE || join(process.cwd(), ".blog-data", "articles.json")), "events.json")
const fileAllowed = () => process.env.NODE_ENV === "development" || Boolean(process.env.BLOG_DATA_FILE)

let ready: Promise<unknown> | undefined
function ensureTable() {
  const sql = database()
  if (!sql) return undefined
  ready ??= sql.query(`CREATE TABLE IF NOT EXISTS mg_events (
      id bigserial PRIMARY KEY,
      at timestamptz NOT NULL DEFAULT now(),
      env text NOT NULL,
      type text NOT NULL,
      path text NOT NULL,
      target text NOT NULL DEFAULT '',
      sid text NOT NULL DEFAULT ''
    );
    CREATE INDEX IF NOT EXISTS mg_events_env_at_idx ON mg_events (env, at DESC);`).catch(error => { ready = undefined; throw error })
  return sql
}

function localEvents(): TrackedEvent[] {
  if (!fileAllowed() || !existsSync(filePath())) return []
  try { return JSON.parse(readFileSync(filePath(), "utf8")) } catch { return [] }
}

export async function recordEvent(event: Omit<TrackedEvent, "at" | "env">) {
  const sql = ensureTable()
  if (sql) {
    await ready
    await sql.query("INSERT INTO mg_events (env, type, path, target, sid) VALUES ($1, $2, $3, $4, $5)", [environment(), event.type, event.path, event.target, event.sid])
    return
  }
  if (!fileAllowed()) return
  // Local prototype: keep the most recent 20,000 events.
  const events = [...localEvents(), { ...event, at: new Date().toISOString(), env: environment() }].slice(-20_000)
  const file = filePath()
  mkdirSync(dirname(file), { recursive: true })
  const temp = file + "." + randomUUID()
  writeFileSync(temp, JSON.stringify(events), { mode: 0o600 })
  renameSync(temp, file)
}

type Row = { day: string; type: EventType; path: string; count: number }
const zone = "America/Argentina/Buenos_Aires"
const dayOf = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso))

async function rows(days: number): Promise<{ rows: Row[]; visits: Map<string, number> }> {
  const since = new Date(Date.now() - days * 86_400_000).toISOString()
  const sql = ensureTable()
  if (sql) {
    await ready
    const [grouped, sessions] = await Promise.all([
      sql.query(`SELECT to_char(at AT TIME ZONE '${zone}', 'YYYY-MM-DD') AS day, type, path, count(*)::int AS count
        FROM mg_events WHERE env = $1 AND at >= $2 GROUP BY 1, 2, 3`, [environment(), since]),
      sql.query(`SELECT to_char(at AT TIME ZONE '${zone}', 'YYYY-MM-DD') AS day, count(DISTINCT sid)::int AS visits
        FROM mg_events WHERE env = $1 AND at >= $2 AND sid <> '' GROUP BY 1`, [environment(), since]),
    ])
    return { rows: grouped.rows as Row[], visits: new Map(sessions.rows.map(row => [row.day as string, row.visits as number])) }
  }
  const counts = new Map<string, Row>(), sids = new Map<string, Set<string>>()
  for (const event of localEvents()) {
    if (event.env !== environment() || event.at < since) continue
    const day = dayOf(event.at), key = `${day}|${event.type}|${event.path}`
    const row = counts.get(key) ?? { day, type: event.type, path: event.path, count: 0 }
    row.count++; counts.set(key, row)
    if (event.sid) { const set = sids.get(day) ?? new Set(); set.add(event.sid); sids.set(day, set) }
  }
  return { rows: [...counts.values()], visits: new Map([...sids].map(([day, set]) => [day, set.size])) }
}

export async function getStats(days = 30) {
  days = Math.max(1, Math.min(365, Math.round(days) || 30))
  const [{ rows: data, visits }, articles] = await Promise.all([rows(days), listArticles().catch(() => [])])

  const totals = Object.fromEntries(eventTypes.map(type => [type, 0])) as Record<EventType, number>
  const pages = new Map<string, { views: number; contacts: number }>()
  const daily = new Map<string, { views: number; contacts: number }>()
  for (const row of data) {
    totals[row.type] += row.count
    const contact = contactTypes.includes(row.type)
    const page = pages.get(row.path) ?? { views: 0, contacts: 0 }
    const day = daily.get(row.day) ?? { views: 0, contacts: 0 }
    if (contact) { page.contacts += row.count; day.contacts += row.count } else { page.views += row.count; day.views += row.count }
    pages.set(row.path, page); daily.set(row.day, day)
  }

  const series = Array.from({ length: days }, (_, index) => {
    const day = dayOf(new Date(Date.now() - (days - 1 - index) * 86_400_000).toISOString())
    return { day, views: daily.get(day)?.views ?? 0, contacts: daily.get(day)?.contacts ?? 0, visits: visits.get(day) ?? 0 }
  })
  const titles = new Map(articles.map(article => [`/blog/${article.slug}`, article.title]))
  const pageList = [...pages].map(([path, value]) => ({ path, ...value })).sort((a, b) => b.views - a.views || b.contacts - a.contacts)
  const contacts = contactTypes.reduce((sum, type) => sum + totals[type], 0)

  return {
    days,
    environment: environment(),
    summary: {
      visits: series.reduce((sum, day) => sum + day.visits, 0),
      pageViews: totals.page_view,
      contacts,
      conversionRate: totals.page_view ? Math.round(contacts / totals.page_view * 1000) / 10 : 0,
    },
    contactsByType: contactTypes.map(type => ({ type, label: eventLabels[type], count: totals[type] })),
    series,
    topPages: pageList.filter(page => !page.path.startsWith("/blog/")).slice(0, 10),
    blog: pageList.filter(page => page.path.startsWith("/blog/")).map(page => ({ ...page, slug: page.path.slice(6), title: titles.get(page.path) ?? page.path.slice(6) })).slice(0, 20),
  }
}
export type Stats = Awaited<ReturnType<typeof getStats>>
