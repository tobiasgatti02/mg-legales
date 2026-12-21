"use client"

import { useEffect, useState } from "react"
import { Activity, ArrowDownRight, ArrowUpRight, CalendarDays, ChartNoAxesCombined, CircleDollarSign, Lightbulb, Sparkles, Target, Users } from "lucide-react"
import type { DashboardStats, Outcome } from "@/lib/admin-insights"
import { BrandLoader } from "./brand-loader"

const nf = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 1 })
const format = (value: number | null) => value === null ? "—" : nf.format(value)
const pct = (contacts: number, views: number) => views ? `${format(contacts / views * 100)}%` : "—"
const currency = (value: number | null, code = "ARS") => value === null ? "—" : code ? new Intl.NumberFormat("es-AR", { style: "currency", currency: code, maximumFractionDigits: 2 }).format(value) : format(value)
const dateLabel = (day: string) => new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(day + "T12:00:00Z"))

export function Change({ value, previous, points = false }: { value: number; previous: number; points?: boolean }) {
  if (!previous && !points) return <small className="insight-neutral">{value ? "Sin base anterior" : "Sin actividad anterior"}</small>
  const delta = points ? value - previous : (value - previous) / previous * 100
  const Icon = delta >= 0 ? ArrowUpRight : ArrowDownRight
  return <small className={`insight-change ${delta > 0 ? "is-up" : delta < 0 ? "is-down" : ""}`}><Icon size={13} /> {delta > 0 ? "+" : ""}{format(delta)}{points ? " pp" : "%"} vs período anterior</small>
}

type Report = { report: string; ai: boolean; reason?: string; at?: string }
export function ExecutiveReport({ days }: { days: number }) {
  const [report, setReport] = useState<Report>()
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    setError(false); setReport(undefined)
    fetch(`/api/stats/insights?days=${days}`, { method: "POST", signal: controller.signal, cache: "no-store" })
      .then(response => { if (!response.ok) throw new Error(); return response.json() }).then(setReport)
      .catch(() => { if (!controller.signal.aborted) setError(true) })
    return () => controller.abort()
  }, [days, attempt])
  return <section className="insight-executive" aria-label="Resumen ejecutivo">
    <div className="insight-executive__top"><div className="insight-executive__icon"><Sparkles size={21} /></div><div><h2>Resumen ejecutivo</h2><p>{report?.ai ? "Análisis generado con IA · actualización diaria" : "Análisis de rendimiento del período"}</p></div>{report && <span className="insight-badge">{report.ai ? "IA" : "Datos"}</span>}</div>
    {error ? <p role="alert">No se pudo generar el informe. <button className="insight-retry" onClick={() => setAttempt(attempt + 1)}>Reintentar</button></p> : report ? <><div className="insight-report">{report.report.split(/\n+/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>{!report.ai && <p className="insight-report__status">{report.reason}. Resumen calculado con las métricas disponibles. {report.reason !== "Sin actividad suficiente" && <button className="insight-retry" onClick={() => setAttempt(attempt + 1)}>Reintentar IA</button>}</p>}</> : <BrandLoader compact label="Generando resumen ejecutivo" />}
  </section>
}

function PerformanceTable({ rows, title, subtitle }: { rows: { key: string; name: string; note?: string; views: number; contacts: number }[]; title: string; subtitle?: string }) {
  const max = Math.max(1, ...rows.map(row => row.views))
  return <div className="admin-card insight-card"><div><h2>{title}</h2>{subtitle && <p className="admin-muted">{subtitle}</p>}</div>{rows.length ? <div className="admin-detail-scroll"><table className="insight-table"><thead><tr><th scope="col">Nombre</th><th scope="col">Vistas</th><th scope="col">Interacciones</th><th scope="col">Tasa</th></tr></thead><tbody>{rows.map(row => <tr key={row.key}><td><strong>{row.name}</strong>{row.note && <small>{row.note}</small>}<div className="insight-mini-bar" aria-hidden="true"><i style={{ width: `${row.views / max * 100}%` }} /></div></td><td>{format(row.views)}</td><td>{format(row.contacts)}</td><td><span className="insight-rate">{pct(row.contacts, row.views)}</span></td></tr>)}</tbody></table></div> : <p className="admin-muted">Sin datos registrados en este período.</p>}</div>
}

export function MonthlyEvolution({ months }: { months: DashboardStats["months"] }) {
  const max = Math.max(1, ...months.map(month => month.visits))
  const maxContacts = Math.max(1, ...months.map(month => month.contacts))
  return <div className="admin-card insight-card"><div className="insight-heading"><ChartNoAxesCombined size={21} /><div><h2>Evolución mensual</h2><p className="admin-muted">Últimos cuatro meses calendario · el mes en curso es parcial</p></div></div><div className="insight-months">{months.map(month => <div key={month.month} className="insight-month"><strong>{new Intl.DateTimeFormat("es-AR", { month: "short", year: "2-digit", timeZone: "UTC" }).format(new Date(month.month + "-01T12:00:00Z"))}</strong><div><div className="insight-month__bar"><i style={{ width: `${month.visits / max * 100}%` }} /></div><span>{format(month.visits)} visitas</span></div><div><div className="insight-month__bar is-contacts"><i style={{ width: `${month.contacts / maxContacts * 100}%` }} /></div><span>{format(month.contacts)} interacciones</span></div></div>)}</div></div>
}

function Heatmap({ values }: { values: number[][] }) {
  const weekdays = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]
  const max = Math.max(0, ...values.flat())
  const [selected, setSelected] = useState<[number, number]>()
  const peak = values.flatMap((row, day) => row.map((count, hour) => ({ count, day, hour }))).sort((a, b) => b.count - a.count)[0]
  return <div className="admin-card insight-card"><div className="insight-heading"><CalendarDays size={19} /><div><h2>Horarios de mayor demanda</h2><p className="admin-muted">Interacciones por día y hora argentina</p></div></div>
    <div className="insight-heatmap-scroll"><div className="insight-heatmap"><span />{Array.from({ length: 24 }, (_, hour) => <span key={hour}>{hour % 3 === 0 ? `${hour}h` : ""}</span>)}{values.map((row, day) => <div className="insight-heatmap__row" key={day}><span>{weekdays[day]}</span>{row.map((count, hour) => <button key={hour} title={`${weekdays[day]} ${hour}:00 · ${count} interacciones`} aria-label={`${weekdays[day]} ${hour}:00, ${count} interacciones`} aria-pressed={selected?.[0] === day && selected?.[1] === hour} onClick={() => setSelected([day, hour])} style={{ background: count > 0 ? `color-mix(in srgb, #526c55 ${25 + count / max * 75}%, #eae8e1)` : undefined }} />)}</div>)}</div></div>
    <div className="insight-heatmap__legend"><span aria-live="polite">{selected ? `${weekdays[selected[0]]} ${selected[1]}:00 · ${format(values[selected[0]][selected[1]])} interacciones` : max ? `Pico: ${weekdays[peak.day]} ${peak.hour}:00 · ${format(peak.count)} interacciones` : "Aún no hay interacciones"}</span><span>Menos <i /> Más</span></div>
  </div>
}

function OutcomeEditor({ stats, onSaved }: { stats: DashboardStats; onSaved: () => Promise<void> }) {
  const [day, setDay] = useState(stats.period.end)
  const existing = stats.outcomes.find(outcome => outcome.day === day)
  const [form, setForm] = useState<Record<Exclude<keyof Outcome, "day">, string>>({ consultations: "", clients: "", adsSpend: "", adsConversions: "" })
  const [notice, setNotice] = useState("")
  const [saving, setSaving] = useState(false)
  useEffect(() => { setForm({ consultations: existing?.consultations?.toString() ?? "", clients: existing?.clients?.toString() ?? "", adsSpend: existing?.adsSpend?.toString() ?? "", adsConversions: existing?.adsConversions?.toString() ?? "" }); setNotice("") }, [existing, day])
  const fields = [{ key: "consultations", label: "Consultas efectivas", step: "1" }, { key: "clients", label: "Clientes nuevos", step: "1" }, { key: "adsSpend", label: "Inversión Google Ads (ARS)", step: "0.01" }, { key: "adsConversions", label: "Conversiones Google Ads", step: "0.01" }] as const
  return <details className="insight-editor"><summary>Registrar resultados comerciales o inversión</summary><form onSubmit={async event => {
    event.preventDefault(); setSaving(true); setNotice("")
    try { const body = { day, ...Object.fromEntries(Object.entries(form).map(([key, value]) => [key, value === "" ? null : Number(value)])) }
      const response = await fetch("/api/stats/outcomes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); if (!response.ok) { const result = await response.json(); throw new Error(result.error) }
      await onSaved(); setNotice("Resultados guardados.")
    } catch (error) { setNotice((error as Error).message || "No se pudo guardar.") } finally { setSaving(false) }
  }}><p className="admin-muted">Cargá resultados correspondientes a consultas originadas en el sitio de producción y datos de Google Ads de sus campañas. Dejá en blanco los valores desconocidos.</p><label>Fecha<input type="date" value={day} min={stats.period.start} max={stats.period.end} required onChange={event => setDay(event.target.value)} /></label><div className="insight-form-grid">{fields.map(field => <label key={field.key}>{field.label}<input type="number" min="0" step={field.step} value={form[field.key]} placeholder="Sin datos" onChange={event => setForm(current => ({ ...current, [field.key]: event.target.value }))} /></label>)}</div><button className="admin-quiet" disabled={saving} type="submit">{saving ? "Guardando…" : "Guardar resultados"}</button><p role="status" className="admin-muted">{notice}</p></form></details>
}

function Funnel({ stats, onSaved }: { stats: DashboardStats; onSaved: () => Promise<void> }) {
  const { consultations, clients } = stats.funnel
  const max = Math.max(1, stats.summary.visits, stats.intentVisits, consultations.total ?? 0, clients.total ?? 0)
  const stages = [{ label: "Visitas", value: stats.summary.visits, note: "Sesiones por día" }, { label: "Intención de contacto", value: stats.intentVisits, note: `${pct(stats.intentVisits, stats.summary.visits)} de las visitas` }, { label: "Consultas efectivas", value: consultations.total, note: `${consultations.days}/${stats.days} días informados` }, { label: "Clientes nuevos", value: clients.total, note: `${clients.days}/${stats.days} días informados` }]
  return <div className="admin-card insight-card"><div className="insight-heading"><Users size={20} /><div><h2>Embudo de oportunidades</h2><p className="admin-muted">Del tráfico al seguimiento comercial</p></div></div><div className="insight-funnel">{stages.map((stage, index) => <div className="insight-funnel__stage" key={stage.label}><div><span>{stage.label}</span><strong>{format(stage.value)}</strong></div><div className="insight-funnel__track"><i style={{ width: `${(stage.value ?? 0) / max * 100}%`, opacity: 1 - index * .15 }} /></div><small>{stage.note}</small></div>)}</div><p className="admin-muted">La intención cuenta sesiones con WhatsApp, teléfono, correo o formulario. Las etapas comerciales son totales por fecha informados por el estudio y pueden corresponder a visitas anteriores.</p><OutcomeEditor stats={stats} onSaved={onSaved} /></div>
}

function Ads({ stats }: { stats: DashboardStats }) {
  const connected = stats.ads.status === "connected" ? stats.ads : undefined
  const manual = stats.manualAds
  const spend = connected ? connected.spend : manual.spend.total
  const conversions = connected ? connected.conversions : manual.conversions.total
  const cost = connected ? connected.conversions > 0 ? connected.spend / connected.conversions : null : manual.pairedConversions.total && manual.pairedSpend.total !== null ? manual.pairedSpend.total / manual.pairedConversions.total : null
  const code = connected ? connected.currency : "ARS"
  return <div className="admin-card insight-card"><div className="insight-heading"><CircleDollarSign size={21} /><div><h2>Google Ads</h2><p className="admin-muted">Inversión y rendimiento publicitario</p></div><span className={`insight-status${connected ? " is-connected" : ""}`}>{connected ? "Conectado" : manual.spend.days ? "Datos manuales" : stats.ads.status === "unavailable" ? "Conexión pendiente" : "Sin conexión"}</span></div>
    <div className="insight-ads-kpis"><div><span>Inversión</span><strong>{currency(spend, code)}</strong></div><div><span>Conversiones Ads</span><strong>{format(conversions)}</strong></div><div><span>Costo por conversión</span><strong>{currency(cost, code)}</strong></div></div>
    {connected ? <><p className="admin-muted">{format(connected.impressions)} impresiones · {format(connected.clicks)} clics · CTR {pct(connected.clicks, connected.impressions)}</p>{connected.campaigns.length > 0 && <div className="admin-detail-scroll"><table className="insight-table"><thead><tr><th>Campaña</th><th>Inversión</th><th>Conversiones</th><th>Costo / conv.</th></tr></thead><tbody>{connected.campaigns.map(campaign => <tr key={campaign.id}><td>{campaign.name}</td><td>{currency(campaign.spend, code)}</td><td>{format(campaign.conversions)}</td><td>{currency(campaign.conversions > 0 ? campaign.spend / campaign.conversions : null, code)}</td></tr>)}</tbody></table></div>}</> : <p className="admin-muted">{manual.spend.days ? `Inversión informada: ${manual.spend.days}/${stats.days} días. Costo calculado en días con inversión y conversiones informadas.` : "Para ver inversión y conversiones reales, conectá la cuenta publicitaria o cargá resultados en el seguimiento comercial."}</p>}
    <p className="admin-muted">Las conversiones de Google Ads dependen de las acciones configuradas en la plataforma.</p></div>
}

export function AdminInsights({ stats, onSaved }: { stats: DashboardStats; onSaved: () => Promise<void> }) {
  return <>
    <MonthlyEvolution months={stats.months} />
    <div className="insight-section-heading"><ChartNoAxesCombined size={22} /><div><h2>Rendimiento y oportunidades</h2><p>Qué canales y contenidos generan demanda</p></div></div>
    <div className="admin-columns insight-columns"><PerformanceTable title="Áreas jurídicas" subtitle="Páginas de servicios y artículos relacionados" rows={stats.areas.map(area => ({ key: area.path, name: area.label, views: area.views, contacts: area.contacts }))} /><PerformanceTable title="Origen del tráfico" subtitle="Fuentes identificadas durante la visita" rows={stats.sources.slice(0, 10).map(source => ({ key: source.source, name: source.source, ...source }))} /></div>
    <PerformanceTable title="Campañas y medios" subtitle="Atribución UTM y tráfico identificado; interacciones por cada 100 vistas" rows={stats.campaigns.slice(0, 15).map((campaign, index) => ({ key: String(index), name: campaign.campaign || "Sin nombre de campaña", note: [campaign.source, campaign.medium].filter(Boolean).join(" · "), views: campaign.views, contacts: campaign.contacts }))} />
    <PerformanceTable title="Conversión por página" subtitle="Páginas con mayor cantidad de interacciones" rows={[...stats.pages].sort((a, b) => b.contacts - a.contacts || b.views - a.views).slice(0, 15).map(page => ({ key: page.path, name: page.title, note: page.path, views: page.views, contacts: page.contacts }))} />
    <PerformanceTable title="Páginas de entrada" subtitle="Interacciones atribuidas a la página por la que comenzó la visita" rows={stats.landings.slice(0, 10).map(page => ({ key: page.path, name: page.title, note: page.path, views: page.views, contacts: page.contacts }))} />
    <div className="admin-card insight-card"><div className="insight-heading"><Lightbulb size={21} /><div><h2>Oportunidades de mejora</h2><p className="admin-muted">Páginas con al menos 10 vistas, sin interacciones o con tasa inferior a la media ({format(stats.summary.conversionRate)}%)</p></div></div>{stats.opportunities.length ? <div className="insight-opportunities">{stats.opportunities.map(page => <div key={page.path}><Target size={18} /><div><strong>{page.title}</strong><p>{format(page.views)} vistas · {format(page.contacts)} interacciones · {pct(page.contacts, page.views)}</p><small>Revisar visibilidad, ubicación y claridad del llamado a la acción.</small></div><a href={`https://www.mglegales.com${page.path}`} target="_blank" rel="noreferrer" aria-label={`Ver ${page.title}`}><ArrowUpRight size={18} /></a></div>)}</div> : <p className="admin-muted">Todavía no hay páginas que cumplan el criterio de oportunidad.</p>}</div>
    <Heatmap values={stats.heatmap} />
    <div className="insight-section-heading"><Activity size={22} /><div><h2>Resultados comerciales</h2><p>Seguimiento de consultas e inversión</p></div></div>
    <div className="admin-columns insight-columns"><Funnel stats={stats} onSaved={onSaved} /><Ads stats={stats} /></div>
    <p className="admin-footnote">Período del {dateLabel(stats.period.start)} al {dateLabel(stats.period.end)} · Comparación del {dateLabel(stats.previous.period.start)} al {dateLabel(stats.previous.period.end)}.</p>
  </>
}
