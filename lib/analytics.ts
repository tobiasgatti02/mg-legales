import "server-only"
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { randomUUID } from "node:crypto"
import { database } from "./blog-store"
import { listArticles } from "./blog-store"
import { serviceNames } from "./blog-model"

/** First-party measurement: page views and real contact clicks.
 *  No cookies, no IP address, no personal data. A random id kept in the
 *  visitor's sessionStorage only lets us count visits, not people. */
export const eventTypes = ["page_view", "whatsapp_click", "phone_click", "email_click", "map_click", "form_submit"] as const
export type EventType = typeof eventTypes[number]
export type TrackedEvent = { at: string; env: string; type: EventType; path: string; target: string; sid: string; source: string; medium: string; campaign: string; landing: string }

const contactTypes: EventType[] = ["whatsapp_click", "phone_click", "email_click", "map_click", "form_submit"]
export const eventLabels: Record<EventType, string> = {
  page_view: "Páginas vistas",
  whatsapp_click: "Clics en WhatsApp",
  phone_click: "Clics en teléfono",
  email_click: "Clics en correo",
  map_click: "Cómo llegar",
  form_submit: "Formularios enviados",
}

// Production, preview and local data never mix, even on a shared database.
const production = "production"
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
    ALTER TABLE mg_events ADD COLUMN IF NOT EXISTS source text NOT NULL DEFAULT '';
    ALTER TABLE mg_events ADD COLUMN IF NOT EXISTS medium text NOT NULL DEFAULT '';
    ALTER TABLE mg_events ADD COLUMN IF NOT EXISTS campaign text NOT NULL DEFAULT '';
    ALTER TABLE mg_events ADD COLUMN IF NOT EXISTS landing text NOT NULL DEFAULT '';
    CREATE INDEX IF NOT EXISTS mg_events_env_at_idx ON mg_events (env, at DESC);`).catch(error => { ready = undefined; throw error })
  return sql
}

function localEvents(): TrackedEvent[] {
  if (!fileAllowed() || !existsSync(filePath())) return []
  try { return JSON.parse(readFileSync(filePath(), "utf8")) } catch { return [] }
}

export async function recordEvent(event: Omit<TrackedEvent, "at" | "env">) {
  if (process.env.VERCEL_ENV !== production) return
  const sql = ensureTable()
  if (sql) {
    await ready
    await sql.query("INSERT INTO mg_events (env, type, path, target, sid, source, medium, campaign, landing) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)", [production, event.type, event.path, event.target, event.sid, event.source, event.medium, event.campaign, event.landing])
    return
  }
  if (!fileAllowed()) return
  // Local prototype: keep the most recent 20,000 events.
  const events = [...localEvents(), { ...event, at: new Date().toISOString(), env: production }].slice(-20_000)
  const file = filePath()
  mkdirSync(dirname(file), { recursive: true })
  const temp = file + "." + randomUUID()
  writeFileSync(temp, JSON.stringify(events), { mode: 0o600 })
  renameSync(temp, file)
}

type Row = { day: string; hour: number; type: EventType; path: string; source: string; medium: string; campaign: string; landing: string; count: number }
const intentTypes: EventType[] = ["whatsapp_click", "phone_click", "email_click", "form_submit"]
const zone = "America/Argentina/Buenos_Aires"
const startOfDay = (day: string) => new Date(`${day}T00:00:00-03:00`).toISOString()
const dayOf = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso))

export function periodDates(days: number, offset = 0) {
  const end = dayOf(new Date(Date.now() - offset * 86_400_000).toISOString())
  const start = dayOf(new Date(Date.now() - (days - 1 + offset) * 86_400_000).toISOString())
  return { start, end }
}
async function rows(days: number, offset: number): Promise<{ rows: Row[]; visits: Map<string, number>; intentVisits: number }> {
  const { start, end } = periodDates(days, offset)
  const since = startOfDay(start)
  const until = new Date(Date.parse(startOfDay(end)) + 86_400_000).toISOString()
  const sql = ensureTable()
  if (sql) {
    await ready
    const [grouped, sessions] = await Promise.all([
      sql.query(`SELECT to_char(at AT TIME ZONE '${zone}', 'YYYY-MM-DD') AS day, extract(hour FROM at AT TIME ZONE '${zone}')::int AS hour, type, path, source, medium, campaign, landing, count(*)::int AS count
        FROM mg_events WHERE env = $1 AND at >= $2 AND at < $3 GROUP BY 1, 2, 3, 4, 5, 6, 7, 8`, [production, since, until]),
      sql.query(`SELECT to_char(at AT TIME ZONE '${zone}', 'YYYY-MM-DD') AS day, count(DISTINCT sid)::int AS visits, count(DISTINCT sid) FILTER (WHERE type = ANY($4::text[]))::int AS intent_visits
        FROM mg_events WHERE env = $1 AND at >= $2 AND at < $3 AND sid <> '' GROUP BY 1`, [production, since, until, intentTypes]),
    ])
    return { rows: grouped.rows as Row[], visits: new Map(sessions.rows.map(row => [row.day as string, row.visits as number])), intentVisits: sessions.rows.reduce((sum, row) => sum + Number(row.intent_visits), 0) }
  }
  const counts = new Map<string, Row>(), sids = new Map<string, Set<string>>(), intentSids = new Map<string, Set<string>>()
  for (const event of localEvents()) {
    if (event.env !== production || event.at < since || event.at >= until) continue
    const day = dayOf(event.at), source = event.source || "", medium = event.medium || "", campaign = event.campaign || "", landing = event.landing || ""
    const hour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", hourCycle: "h23" }).format(new Date(event.at)))
    const key = JSON.stringify([day, hour, event.type, event.path, source, medium, campaign, landing])
    const row = counts.get(key) ?? { day, hour, type: event.type, path: event.path, source, medium, campaign, landing, count: 0 }
    row.count++; counts.set(key, row)
    if (event.sid) {
      const set = sids.get(day) ?? new Set(); set.add(event.sid); sids.set(day, set)
      if (intentTypes.includes(event.type)) { const intents = intentSids.get(day) ?? new Set(); intents.add(event.sid); intentSids.set(day, intents) }
    }
  }
  return { rows: [...counts.values()], visits: new Map([...sids].map(([day, set]) => [day, set.size])), intentVisits: [...intentSids.values()].reduce((sum, set) => sum + set.size, 0) }
}

export async function getStats(days = 30, offset = 0) {
  days = Math.max(1, Math.min(365, Math.round(days) || 30))
  const [{ rows: data, visits, intentVisits }, articles] = await Promise.all([rows(days, offset), listArticles().catch(() => [])])

  const articleAreas = new Map(articles.map(article => [`/blog/${article.slug}`, article.relatedService]))
  const totals = Object.fromEntries(eventTypes.map(type => [type, 0])) as Record<EventType, number>
  const pages = new Map<string, { views: number; contacts: number }>()
  const sources = new Map<string, { views: number; contacts: number }>()
  const landingPages = new Map<string, { views: number; contacts: number }>()
  const campaigns = new Map<string, { source: string; medium: string; campaign: string; views: number; contacts: number }>()
  const areas = new Map<string, { views: number; contacts: number }>(Object.keys(serviceNames).map(path => [path, { views: 0, contacts: 0 }]))
  const heatmap = Array.from({ length: 7 }, () => Array<number>(24).fill(0))
  const daily = new Map<string, { views: number; contacts: number }>()
  for (const row of data) {
    totals[row.type] += row.count
    const contact = contactTypes.includes(row.type)
    const page = pages.get(row.path) ?? { views: 0, contacts: 0 }
    const day = daily.get(row.day) ?? { views: 0, contacts: 0 }
    if (contact) { page.contacts += row.count; day.contacts += row.count } else { page.views += row.count; day.views += row.count }
    const source = row.source || "Sin datos de origen"
    const areaPath = row.path === "/sucesiones" ? "/sucesiones-y-derecho-inmobiliario" : articleAreas.get(row.path) || row.path
    const area = areas.get(areaPath)
    if (area) { if (contact) area.contacts += row.count; else area.views += row.count }
    if (contact) heatmap[(new Date(row.day + "T12:00:00Z").getUTCDay() + 6) % 7][row.hour] += row.count
    if (row.landing) {
      const landing = landingPages.get(row.landing) ?? { views: 0, contacts: 0 }
      if (contact) landing.contacts += row.count; else landing.views += row.count
      landingPages.set(row.landing, landing)
    }
    if (row.campaign || row.medium) {
      const key = JSON.stringify([source, row.medium, row.campaign])
      const campaign = campaigns.get(key) ?? { source, medium: row.medium, campaign: row.campaign, views: 0, contacts: 0 }
      if (contact) campaign.contacts += row.count; else campaign.views += row.count
      campaigns.set(key, campaign)
    }
    const origin = sources.get(source) ?? { views: 0, contacts: 0 }
    if (contact) origin.contacts += row.count
    else origin.views += row.count
    sources.set(source, origin)
    pages.set(row.path, page); daily.set(row.day, day)
  }

  const series = Array.from({ length: days }, (_, index) => {
    const day = dayOf(new Date(Date.now() - (days - 1 - index + offset) * 86_400_000).toISOString())
    return { day, views: daily.get(day)?.views ?? 0, contacts: daily.get(day)?.contacts ?? 0, visits: visits.get(day) ?? 0 }
  })
  const titles = new Map(articles.map(article => [`/blog/${article.slug}`, article.title]))
  const pageList = [...pages].map(([path, value]) => ({ path, ...value })).sort((a, b) => b.views - a.views || b.contacts - a.contacts)
  const contacts = contactTypes.reduce((sum, type) => sum + totals[type], 0)

  return {
    days,
    period: periodDates(days, offset),
    intentVisits,
    heatmap,
    areas: [...areas].map(([path, counts]) => ({ path, label: serviceNames[path], ...counts })).sort((a, b) => b.contacts - a.contacts || b.views - a.views),
    landings: [...landingPages].map(([path, counts]) => ({ path, title: titles.get(path) || serviceNames[path] || (path === "/" ? "Inicio" : path), ...counts })).sort((a, b) => b.contacts - a.contacts || b.views - a.views),
    campaigns: [...campaigns.values()].sort((a, b) => b.contacts - a.contacts || b.views - a.views),
    pages: pageList.map(page => ({ ...page, title: titles.get(page.path) || serviceNames[page.path] || (page.path === "/" ? "Inicio" : page.path) })),
    environment: production,
    summary: {
      visits: series.reduce((sum, day) => sum + day.visits, 0),
      pageViews: totals.page_view,
      contacts,
      conversionRate: totals.page_view ? Math.round(contacts / totals.page_view * 1000) / 10 : 0,
    },
    contactsByType: contactTypes.map(type => ({ type, label: eventLabels[type], count: totals[type] })),
    series,
    sources: [...sources].map(([source, counts]) => ({ source, ...counts })).sort((a, b) => b.contacts - a.contacts || b.views - a.views),
    topPages: pageList.filter(page => !page.path.startsWith("/blog/")).slice(0, 10),
    blog: pageList.filter(page => page.path.startsWith("/blog/")).map(page => ({ ...page, slug: page.path.slice(6), title: titles.get(page.path) ?? page.path.slice(6) })).slice(0, 20),
  }
}
export type Stats = Awaited<ReturnType<typeof getStats>>


const detailPageSize = 50
export async function getDayDetails(day: string, page = 1, contactsOnly = false) {
  const since = startOfDay(day)
  const until = new Date(Date.parse(since) + 86_400_000).toISOString()
  const offset = (page - 1) * detailPageSize
  const sql = ensureTable()
  type Detail = Omit<TrackedEvent, "env" | "sid">
  let events: Detail[]
  if (sql) {
    await ready
    const result = await sql.query(`SELECT at, type, path, target, source, medium, campaign, landing
      FROM mg_events WHERE env = $1 AND at >= $2 AND at < $3 AND (NOT $4::boolean OR type <> 'page_view')
      ORDER BY at DESC, id DESC LIMIT $5 OFFSET $6`, [production, since, until, contactsOnly, detailPageSize + 1, offset])
    events = result.rows as Detail[]
  } else {
    events = localEvents().filter(event => event.env === production && event.at >= since && event.at < until && (!contactsOnly || event.type !== "page_view"))
      .sort((a, b) => b.at.localeCompare(a.at)).slice(offset, offset + detailPageSize + 1)
      .map(({ at, type, path, target, source, medium, campaign, landing }) => ({ at, type, path, target, source, medium, campaign, landing }))
  }
  return { day, page, hasMore: events.length > detailPageSize, events: events.slice(0, detailPageSize) }
}
export type DayDetails = Awaited<ReturnType<typeof getDayDetails>>
