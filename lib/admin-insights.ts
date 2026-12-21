import "server-only"
import { z } from "zod"
import { database } from "./blog-store"
import { getStats, periodDates } from "./analytics"
import { googleAdsReport } from "./google-ads-insights"

const daySchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(day => Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0, 10) === day)
const count = z.number().int().min(0).max(1000000).nullable()
export const outcomeInput = z.object({ day: daySchema, consultations: count, clients: count, adsSpend: z.number().finite().min(0).max(1000000000).nullable(), adsConversions: z.number().finite().min(0).max(1000000).nullable() })
export type Outcome = z.infer<typeof outcomeInput>
let ready: Promise<unknown> | undefined
async function insightDatabase() {
  const sql = database()
  if (!sql) return undefined
  ready ??= sql.query(`CREATE TABLE IF NOT EXISTS mg_daily_outcomes (
    day date PRIMARY KEY, consultations integer, clients integer, ads_spend numeric, ads_conversions numeric,
    updated_at timestamptz NOT NULL DEFAULT now()
  ); CREATE TABLE IF NOT EXISTS mg_executive_reports (
    period_start date NOT NULL, period_end date NOT NULL, report text NOT NULL,
    generated_at timestamptz NOT NULL DEFAULT now(), report_version integer NOT NULL DEFAULT 1, PRIMARY KEY (period_start, period_end)
  ); ALTER TABLE mg_executive_reports ADD COLUMN IF NOT EXISTS report_version integer NOT NULL DEFAULT 1;`).catch(error => { ready = undefined; throw error })
  await ready
  return sql
}
export async function saveOutcome(outcome: Outcome) {
  const sql = await insightDatabase()
  if (!sql) throw new Error("El seguimiento requiere una base de datos.")
  await sql.query(`INSERT INTO mg_daily_outcomes (day, consultations, clients, ads_spend, ads_conversions) VALUES ($1,$2,$3,$4,$5)
    ON CONFLICT (day) DO UPDATE SET consultations=excluded.consultations, clients=excluded.clients,
      ads_spend=excluded.ads_spend, ads_conversions=excluded.ads_conversions, updated_at=now()`, [outcome.day, outcome.consultations, outcome.clients, outcome.adsSpend, outcome.adsConversions])
  await sql.query("DELETE FROM mg_executive_reports WHERE period_start <= $1 AND period_end >= $1", [outcome.day])
}
export async function getOutcomes(start: string, end: string): Promise<Outcome[]> {
  const sql = await insightDatabase()
  if (!sql) return []
  const { rows } = await sql.query(`SELECT to_char(day, 'YYYY-MM-DD') AS day, consultations, clients, ads_spend::float AS "adsSpend", ads_conversions::float AS "adsConversions" FROM mg_daily_outcomes WHERE day BETWEEN $1 AND $2 ORDER BY day`, [start, end])
  return rows as Outcome[]
}
function aggregate(outcomes: Outcome[], key: "consultations" | "clients" | "adsSpend" | "adsConversions") {
  const valid = outcomes.filter(outcome => outcome[key] !== null)
  return { total: valid.length ? valid.reduce((sum, outcome) => sum + Number(outcome[key]), 0) : null, days: valid.length }
}
export const normalizeDays = (days: number) => Math.max(1, Math.min(365, Math.round(days) || 30))
export async function getDashboardStats(days: number) {
  days = normalizeDays(days)
  const period = periodDates(days)
  const monthStart = period.end.slice(0, 7) + "-01"
  const firstMonth = new Date(monthStart + "T12:00:00Z")
  firstMonth.setUTCMonth(firstMonth.getUTCMonth() - 3)
  const monthDays = Math.round((Date.parse(period.end + "T12:00:00Z") - firstMonth.getTime()) / 86_400_000) + 1
  const [stats, previous, outcomes, ads, monthStats] = await Promise.all([getStats(days), getStats(days, days), getOutcomes(period.start, period.end), googleAdsReport(period.start, period.end), getStats(monthDays)])
  const months = new Map<string, { month: string; visits: number; views: number; contacts: number }>()
  for (const day of monthStats.series) {
    const month = day.day.slice(0, 7), counts = months.get(month) ?? { month, visits: 0, views: 0, contacts: 0 }
    counts.visits += day.visits; counts.views += day.views; counts.contacts += day.contacts; months.set(month, counts)
  }
  const opportunities = stats.pages.filter(page => page.views >= 10 && (page.contacts === 0 || page.contacts / page.views * 100 < stats.summary.conversionRate)).sort((a, b) => b.views - a.views).slice(0, 5)
  return { ...stats, months: [...months.values()], previous: { period: previous.period, ...previous.summary, intentVisits: previous.intentVisits }, outcomes,
    funnel: { consultations: aggregate(outcomes, "consultations"), clients: aggregate(outcomes, "clients") },
    manualAds: { spend: aggregate(outcomes, "adsSpend"), conversions: aggregate(outcomes, "adsConversions"), pairedSpend: aggregate(outcomes.filter(outcome => outcome.adsConversions !== null), "adsSpend"), pairedConversions: aggregate(outcomes.filter(outcome => outcome.adsSpend !== null), "adsConversions") },
    ads, opportunities }
}
export type DashboardStats = Awaited<ReturnType<typeof getDashboardStats>>

const reportVersion = 2
export async function getCachedReport(start: string, end: string) {
  const sql = await insightDatabase()
  if (!sql) return undefined
  const { rows } = await sql.query("SELECT report, generated_at AS at FROM mg_executive_reports WHERE period_start=$1 AND period_end=$2 AND report_version=$3 AND generated_at > now() - interval '24 hours'", [start, end, reportVersion])
  return rows[0] as { report: string; at: string } | undefined
}
export async function cacheReport(start: string, end: string, report: string) {
  const sql = await insightDatabase()
  if (sql) await sql.query(`INSERT INTO mg_executive_reports (period_start, period_end, report, report_version) VALUES ($1,$2,$3,$4)
    ON CONFLICT (period_start, period_end) DO UPDATE SET report=excluded.report, report_version=excluded.report_version, generated_at=now()`, [start, end, report, reportVersion])
}
