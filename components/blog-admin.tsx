"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Plus, X, ArrowUp, ArrowDown, ArrowLeft, Copy, Check, Eye, EyeOff } from "lucide-react"
import { BrandMark } from "./brand-mark"
import { BrandLoader } from "./brand-loader"
import { BlogBody } from "./blog-article"
import { type Article, type ArticleInput, type Block, serviceNames, slugify } from "@/lib/blog-model"
import type { DayDetails, Stats } from "@/lib/analytics"
import type { DashboardStats } from "@/lib/admin-insights"
import { AdminInsights, Change, ExecutiveReport } from "./admin-insights"

type Tab = "resumen" | "articulos" | "conectar"
const empty = (): ArticleInput => ({ slug: "", title: "", excerpt: "", author: "MG Legales", category: "", seoTitle: "", seoDescription: "", relatedService: "", status: "draft", blocks: [] })
const blockLabels = { paragraph: "Párrafo", heading: "Subtítulo", quote: "Cita", list: "Lista", image: "Imagen", link: "Enlace" }
function newBlock(type: Block["type"]): Block {
  if (type === "image") return { type, src: "", alt: "", caption: "" }
  if (type === "link") return { type, text: "", url: "" }
  return { type, text: "" }
}
const number = new Intl.NumberFormat("es-AR")
const shortDate = (day: string) => new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(day + "T12:00:00Z"))

const rememberKey = "mg-admin-user"

export function BlogAdmin() {
  const [user, setUser] = useState("")
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(true)
  const [signedIn, setSignedIn] = useState(false)
  const [locked, setLocked] = useState(false)
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState("")
  const [tab, setTab] = useState<Tab>("resumen")
  const [articles, setArticles] = useState<Article[]>([])
  const [stats, setStats] = useState<DashboardStats>()
  const [statsError, setStatsError] = useState(false)
  const [statsReady, setStatsReady] = useState(false)
  const [days, setDays] = useState(30)
  const [editing, setEditing] = useState<{ article: ArticleInput; originalSlug: string } | null>(null)

  const request = useCallback(async (path: string, method = "GET", body?: unknown) => {
    const response = await fetch(path, { method, credentials: "same-origin", headers: { "Content-Type": "application/json" }, ...(body ? { body: JSON.stringify(body) } : {}) })
    if (response.status === 413) throw new Error("El artículo es demasiado grande. Reducí el peso de las imágenes o usá un enlace de imagen.")
    const result = await response.json().catch(() => ({}))
    if (response.status === 401) setLocked(true)
    if (!response.ok) throw new Error(result.error || "No se pudo completar la operación.")
    return result
  }, [])

  async function load() {
    try {
      const result = await request("/api/blog")
      setArticles(result.articles); setNotice("")
    } catch (error) { setNotice((error as Error).message) }
    finally { setLoading(false) }
  }
  // "Recordarme" keeps the user name on this device; the password is left to
  // the browser's password manager, which the form's autocomplete invites.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(rememberKey)
      if (saved) setUser(saved)
      else if (localStorage.getItem(rememberKey + ":off")) setRemember(false)
    } catch { /* storage unavailable */ }
  }, [])
  useEffect(() => {
    const controller = new AbortController()
    fetch("/api/admin/session", { cache: "no-store", signal: controller.signal }).then(response => response.json())
      .then(session => {
        if (controller.signal.aborted) return
        setSignedIn(Boolean(session.authenticated))
        if (session.authenticated) void load()
        else { setLocked(true); setLoading(false) }
      })
      .catch(() => { if (!controller.signal.aborted) { setLocked(true); setLoading(false) } })
    return () => controller.abort()
  }, [])

  async function signIn() {
    setNotice("")
    const response = await fetch("/api/admin/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ user, password, remember }) })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) { setNotice(result.error || "No se pudo ingresar."); return }
    try {
      if (remember) { localStorage.setItem(rememberKey, user.trim()); localStorage.removeItem(rememberKey + ":off") }
      else { localStorage.removeItem(rememberKey); localStorage.setItem(rememberKey + ":off", "1") }
    } catch { /* storage unavailable */ }
    setPassword(""); setStatsReady(false); setLocked(false); setSignedIn(true); setLoading(true); await load()
  }

  useEffect(() => {
    if (locked || !signedIn) return
    let cancelled = false
    setStats(undefined); setStatsError(false)
    request(`/api/stats?days=${days}`)
      .then(data => { if (!cancelled) setStats(data) })
      .catch(() => { if (!cancelled) setStatsError(true) })
      .finally(() => { if (!cancelled) setStatsReady(true) })
    return () => { cancelled = true }
  }, [days, locked, signedIn, request])

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" }).catch(() => undefined)
    setSignedIn(false); setArticles([]); setStats(undefined); setStatsReady(false); setEditing(null); setLocked(true); setNotice("")
  }
  async function refresh() { const data = await request("/api/blog"); setArticles(data.articles) }
  async function refreshStats() { const data = await request(`/api/stats?days=${days}`); setStats(data) }
  const views = useMemo(() => new Map(stats?.blog.map(item => [item.slug, item.views])), [stats])

  if (loading || (signedIn && !locked && !statsReady)) return <main><BrandLoader label="Cargando administración" /></main>
  if (locked) return <main className="admin-login">
    <Link href="/" className="brand__mark brand-draw" aria-label="MG Legales, inicio"><BrandMark /></Link>
    <h1>Acceso al estudio.</h1>
    <p>Ingresá con tu usuario y contraseña.</p>
    <form className="admin-login__form" onSubmit={event => { event.preventDefault(); void signIn() }}>
      <label>Usuario<input name="username" autoComplete="username" value={user} onChange={event => setUser(event.target.value)} required autoFocus={!user} /></label>
      <label>Contraseña<input type="password" name="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} required autoFocus={Boolean(user)} /></label>
      <label className="admin-login__remember"><input type="checkbox" name="remember" checked={remember} onChange={event => setRemember(event.target.checked)} /><span>Recordarme en este dispositivo<small>Guarda tu usuario y mantiene la sesión abierta 30 días.</small></span></label>
      <button className="primary-link">Ingresar <ArrowUpRight size={18} /></button>
    </form>
    <p role="status">{notice}</p>
  </main>

  return <main className="admin">
    <header className="admin-top">
      <Link href="/" className="brand brand-draw" aria-label="MG Legales, inicio"><span className="brand__mark"><BrandMark /></span><span className="brand__name">Administración<small>MG LEGALES</small></span></Link>
      <nav className="admin-tabs" aria-label="Secciones">
        {([["resumen", "Resumen"], ["articulos", "Artículos"], ["conectar", "Conectar IA"]] as const).map(([key, label]) =>
          <button key={key} aria-current={tab === key ? "page" : undefined} onClick={() => { setTab(key); setEditing(null) }}>{label}</button>)}
      </nav>
      <div className="admin-top__end"><Link href="/" className="text-link">Ver sitio <ArrowUpRight size={14} /></Link>{signedIn && <button className="admin-quiet" onClick={() => void logout()}>Salir</button>}</div>
    </header>

    <div className="admin-body">
      {tab === "resumen" && <Overview stats={stats} statsError={statsError} days={days} setDays={setDays} openArticles={() => setTab("articulos")} onSaved={refreshStats} />}
      {tab === "articulos" && (editing
        ? <Editor key={editing.originalSlug || "new"} initial={editing.article} originalSlug={editing.originalSlug} request={request}
            onClose={() => setEditing(null)} onSaved={refresh} />
        : <ArticleList articles={articles} views={views} onOpen={article => setEditing({ article: article ?? empty(), originalSlug: article?.slug ?? "" })} />)}
      {tab === "conectar" && <Connect request={request} />}
    </div>
  </main>
}

/* ---------- Resumen ---------- */

function Overview({ stats, statsError, days, setDays, openArticles, onSaved }: { stats?: DashboardStats; statsError: boolean; days: number; setDays: (days: number) => void; openArticles: () => void; onSaved: () => Promise<void> }) {
  const [hover, setHover] = useState<number | null>(null)
  const [selected, setSelected] = useState<string>()
  const [metric, setMetric] = useState<"visits" | "contacts">("visits")
  const [reportVersion, setReportVersion] = useState(0)
  if (!stats) return <section className="admin-section">{statsError ? <p className="admin-muted" role="status">No se pudieron cargar las estadísticas de producción. Recargá la página para reintentar.</p> : <BrandLoader compact label="Cargando estadísticas" />}</section>
  const max = Math.max(1, ...stats.series.map(day => day[metric]))
  const selectedDay = stats.series.find(day => day.day === selected)
  const active = hover !== null ? stats.series[hover] : selectedDay
  const contacts = stats.contactsByType.filter(item => item.count > 0)
  return <section className="admin-section">
    <div className="admin-head">
      <div><h1>Resumen</h1><p className="admin-muted">Producción · www.mglegales.com · Hora argentina</p></div>
      <div className="admin-range" role="group" aria-label="Período">
        {[7, 30, 90].map(value => <button key={value} aria-pressed={days === value} onClick={() => setDays(value)}>{value} días</button>)}
      </div>
    </div>

    <div className="admin-kpis">
      <Kpi label="Visitas" value={stats.summary.visits} previous={stats.previous.visits} />
      <Kpi label="Interacciones" value={stats.summary.contacts} previous={stats.previous.contacts} hint="WhatsApp, llamadas, correos, mapa y formularios" />
      <Kpi label="Páginas vistas" value={stats.summary.pageViews} previous={stats.previous.pageViews} />
      <Kpi label="Tasa de interacción" value={`${stats.summary.conversionRate.toLocaleString("es-AR")} %`} hint="Interacciones por cada 100 páginas vistas" previous={stats.previous.conversionRate} numeric={stats.summary.conversionRate} points />
    </div>

    <ExecutiveReport key={`${stats.days}-${reportVersion}`} days={stats.days} />
    <div className="admin-card">
      <div className="admin-card__head"><h2>Evolución diaria</h2><div className="admin-range" role="group" aria-label="Indicador del gráfico"><button aria-pressed={metric === "visits"} onClick={() => setMetric("visits")}>Visitas</button><button aria-pressed={metric === "contacts"} onClick={() => setMetric("contacts")}>Interacciones</button></div></div>
      <div className="admin-card__head"><p className="admin-muted" aria-live="polite">{active ? `${shortDate(active.day)} · ${number.format(active.visits)} visitas · ${number.format(active.contacts)} interacciones` : "Seleccioná un día para ver todas sus interacciones"}</p></div>
      <div className="admin-chart-scroll">
        <div className="admin-chart-inner" style={{ ["--days" as string]: stats.series.length }}>
          <div className="admin-chart" onMouseLeave={() => setHover(null)}>
            {stats.series.map((day, index) => <button key={day.day} className="admin-chart__bar" style={{ ["--h" as string]: `${day[metric] / max * 100}%` }}
              aria-label={`${shortDate(day.day)}: ${day.visits} visitas, ${day.contacts} interacciones`} data-active={hover === index || selected === day.day || undefined} aria-pressed={selected === day.day} onClick={() => setSelected(day.day)}
              onMouseEnter={() => setHover(index)} onFocus={() => setHover(index)} onBlur={() => setHover(null)}><span /></button>)}
          </div>
          <div className="admin-chart__axis"><span>{shortDate(stats.series[0].day)}</span><span>{number.format(max)} máx.</span><span>{shortDate(stats.series.at(-1)!.day)}</span></div>
        </div>
      </div>
    </div>

    {selectedDay && <DailyDetails key={selectedDay.day} day={selectedDay} close={() => setSelected(undefined)} />}

    <div className="admin-columns">
      <div className="admin-card">
        <h2>Interacciones por canal</h2>
        {contacts.length ? <Rows items={stats.contactsByType.map(item => ({ key: item.type, label: item.label, value: item.count }))} /> : <p className="admin-muted">Todavía no hay interacciones en este período.</p>}
      </div>
      <div className="admin-card">
        <h2>Páginas más vistas</h2>
        {stats.topPages.length ? <Rows items={stats.topPages.map(page => ({ key: page.path, label: pageName(page.path), value: page.views, note: page.contacts ? `${page.contacts} interacciones` : undefined }))} /> : <p className="admin-muted">Sin visitas registradas todavía.</p>}
      </div>
    </div>

    <AdminInsights stats={stats} onSaved={async () => { await onSaved(); setReportVersion(version => version + 1) }} />
    <div className="admin-card">
      <div className="admin-card__head"><h2>Artículos más leídos</h2><button className="text-link" onClick={openArticles}>Ver artículos</button></div>
      {stats.blog.length ? <Rows items={stats.blog.map(item => ({ key: item.slug, label: item.title, value: item.views, note: item.contacts ? `${item.contacts} interacciones` : undefined }))} /> : <p className="admin-muted">Todavía no hay lecturas del blog en este período.</p>}
    </div>
    <p className="admin-footnote">Medición propia, sin cookies ni datos personales. Los clics y formularios representan acciones en el sitio. Los eventos históricos pueden carecer de datos de origen.</p>
  </section>
}

const detailTime = new Intl.DateTimeFormat("es-AR", { timeZone: "America/Argentina/Buenos_Aires", hour: "2-digit", minute: "2-digit", second: "2-digit" })
const detailLabels: Record<string, string> = { page_view: "Página vista", whatsapp_click: "WhatsApp", phone_click: "Teléfono", email_click: "Correo", map_click: "Cómo llegar", form_submit: "Formulario" }

function DailyDetails({ day, close }: { day: Stats["series"][number]; close: () => void }) {
  const [contactsOnly, setContactsOnly] = useState(true)
  const [page, setPage] = useState(1)
  const [details, setDetails] = useState<DayDetails>()
  const [error, setError] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    setDetails(undefined); setError(false)
    fetch(`/api/stats?day=${day.day}&page=${page}&contacts=${contactsOnly}`, { cache: "no-store", signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error(); return response.json() })
      .then(setDetails).catch(() => { if (!controller.signal.aborted) setError(true) })
    return () => controller.abort()
  }, [day.day, page, contactsOnly])
  return <div className="admin-card admin-day-details">
    <div className="admin-card__head"><div><h2>Detalle del {shortDate(day.day)}</h2><p className="admin-muted">{number.format(day.visits)} visitas · {number.format(day.views)} páginas vistas · {number.format(day.contacts)} interacciones</p></div><button className="admin-quiet" onClick={close}><X size={15} /> Cerrar</button></div>
    <div className="admin-range admin-detail-filter" role="group" aria-label="Eventos del día">
      <button aria-pressed={contactsOnly} onClick={() => { setContactsOnly(true); setPage(1) }}>Interacciones ({number.format(day.contacts)})</button>
      <button aria-pressed={!contactsOnly} onClick={() => { setContactsOnly(false); setPage(1) }}>Todos ({number.format(day.contacts + day.views)})</button>
    </div>
    {error ? <p role="alert">No se pudo cargar el detalle.</p> : !details ? <BrandLoader compact label="Cargando detalle" /> : details.events.length ? <>
      <div className="admin-detail-scroll"><table className="admin-detail-table"><thead><tr>{["Hora", "Acción", "Página", "Botón / destino", "Origen", "Página de entrada"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody>
        {details.events.map((event, index) => <tr key={index}><td>{detailTime.format(new Date(event.at))}</td><td>{detailLabels[event.type]}</td><td>{pageName(event.path)}<small>{event.path !== pageName(event.path) && event.path}</small></td><td>{event.target || "—"}</td><td>{event.source || "Sin datos"}{event.medium && <small>Medio: {event.medium}</small>}{event.campaign && <small>Campaña: {event.campaign}</small>}</td><td>{event.landing || "—"}</td></tr>)}
      </tbody></table></div>
      <div className="admin-card__head"><button className="admin-quiet" disabled={page === 1} onClick={() => setPage(page - 1)}>Anterior</button><span className="admin-muted">Página {page}</span><button className="admin-quiet" disabled={!details.hasMore} onClick={() => setPage(page + 1)}>Siguiente</button></div>
    </> : <p className="admin-muted">No hay {contactsOnly ? "interacciones" : "eventos"} registrados para este día.</p>}
  </div>
}

const pageNames: Record<string, string> = { "/": "Inicio", "/blog": "Blog", "/gracias": "Gracias", ...serviceNames }
const pageName = (path: string) => pageNames[path] ?? path

function Kpi({ label, value, hint, previous, numeric, points }: { label: string; value: number | string; hint?: string; previous?: number; numeric?: number; points?: boolean }) {
  return <div className="admin-kpi"><span>{label}</span><strong>{typeof value === "number" ? number.format(value) : value}</strong>{previous !== undefined && <Change value={numeric ?? Number(value)} previous={previous} points={points} />}{hint && <small>{hint}</small>}</div>
}
function Rows({ items }: { items: { key: string; label: string; value: number; note?: string }[] }) {
  const max = Math.max(1, ...items.map(item => item.value))
  return <ol className="admin-rows">{items.map(item => <li key={item.key}>
    <div><span>{item.label}</span>{item.note && <small>{item.note}</small>}</div>
    <strong>{number.format(item.value)}</strong>
    <i style={{ ["--w" as string]: `${item.value / max * 100}%` }} aria-hidden="true" />
  </li>)}</ol>
}

/* ---------- Artículos ---------- */

function ArticleList({ articles, views, onOpen }: { articles: Article[]; views: Map<string, number>; onOpen: (article?: Article) => void }) {
  return <section className="admin-section">
    <div className="admin-head"><h1>Artículos</h1><button className="primary-link" onClick={() => onOpen()}>Nuevo artículo <Plus size={17} /></button></div>
    {articles.length === 0 ? <div className="admin-card admin-empty"><p>Todavía no hay artículos.</p><p className="admin-muted">Escribí el primero o pedíselo a tu asistente desde «Conectar IA».</p></div> :
      <ul className="admin-articles">{articles.map(article => <li key={article.slug}><button onClick={() => onOpen(article)}>
        <span className="admin-articles__title">{article.title || "Sin título"}</span>
        <span className={`admin-pill${article.status === "published" ? " is-live" : ""}`}>{article.status === "published" ? "Publicado" : "Borrador"}</span>
        <span className="admin-muted">{number.format(views.get(article.slug) ?? 0)} visitas</span>
        <span className="admin-muted">{new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "short" }).format(new Date(article.updatedAt))}</span>
      </button></li>)}</ul>}
  </section>
}

type RequestFn = (path: string, method?: string, body?: unknown) => Promise<any> // eslint-disable-line @typescript-eslint/no-explicit-any

function Editor({ initial, originalSlug: startSlug, request, onClose, onSaved }: { initial: ArticleInput; originalSlug: string; request: RequestFn; onClose: () => void; onSaved: () => Promise<void> }) {
  const [article, setArticle] = useState<ArticleInput>(initial)
  const [originalSlug, setOriginalSlug] = useState(startSlug)
  const [slugEdited, setSlugEdited] = useState(!!startSlug)
  const [preview, setPreview] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState("")
  const change = <K extends keyof ArticleInput>(key: K, value: ArticleInput[K]) => setArticle(current => ({ ...current, [key]: value }))
  const updateBlock = (index: number, value: Block) => setArticle(current => ({ ...current, blocks: current.blocks.map((block, i) => i === index ? value : block) }))
  function move(index: number, direction: number) {
    const blocks = [...article.blocks], next = index + direction
    if (next < 0 || next >= blocks.length) return
    ;[blocks[index], blocks[next]] = [blocks[next], blocks[index]]
    change("blocks", blocks)
  }
  function upload(index: number, file?: File) {
    if (!file) return
    if (!["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type) || file.size > 2_800_000) { setNotice("Elegí una imagen PNG, JPG, WebP o GIF de hasta 2,8 MB."); return }
    const reader = new FileReader()
    reader.onload = () => setArticle(current => ({ ...current, blocks: current.blocks.map((block, i) => i === index && block.type === "image" ? { ...block, src: String(reader.result) } : block) }))
    reader.readAsDataURL(file)
  }
  async function save(status: ArticleInput["status"]) {
    setBusy(true); setNotice("")
    try {
      const payload = { article: { ...article, status, author: article.author || "MG Legales", category: article.category || "General" }, originalSlug: originalSlug || undefined }
      if (new Blob([JSON.stringify(payload)]).size > 4_000_000) throw new Error("El artículo supera los 4 MB. Reducí el peso de las imágenes o usá enlaces de imagen.")
      const result = await request("/api/blog", "POST", payload)
      setArticle(result.article); setOriginalSlug(result.article.slug); setSlugEdited(true)
      await onSaved()
      setNotice(status === "published" ? "Publicado." : "Borrador guardado.")
    } catch (error) { setNotice((error as Error).message) }
    finally { setBusy(false) }
  }
  async function remove() {
    if (!originalSlug || !window.confirm("¿Eliminar este artículo? No se puede deshacer.")) return
    setBusy(true)
    try { await request("/api/blog", "DELETE", { slug: originalSlug }); await onSaved(); onClose() }
    catch (error) { setNotice((error as Error).message); setBusy(false) }
  }

  return <section className="admin-section admin-editor">
    <div className="admin-head">
      <button className="admin-back" onClick={onClose}><ArrowLeft size={16} /> Artículos</button>
      <div className="admin-head__actions">
        {originalSlug && article.status === "published" && <Link className="text-link" href={`/blog/${originalSlug}`} target="_blank">Ver publicado <ArrowUpRight size={14} /></Link>}
        <button className="admin-quiet" onClick={() => setPreview(!preview)}>{preview ? "Editar" : "Vista previa"}</button>
      </div>
    </div>

    {preview ? <div className="editor-preview"><p className="eyebrow">{article.category}</p><h2>{article.title || "Título del artículo"}</h2><p className="lead">{article.excerpt}</p><BlogBody article={article} preview /></div> : <div className="editor">
      <textarea className="editor-title" rows={1} aria-label="Título" value={article.title} placeholder="Título del artículo"
        onChange={event => setArticle(current => ({ ...current, title: event.target.value, slug: slugEdited ? current.slug : slugify(event.target.value) }))} />
      <textarea className="editor-excerpt" aria-label="Bajada" rows={2} value={article.excerpt} onChange={event => change("excerpt", event.target.value)} placeholder="Bajada: una o dos oraciones que resuman el artículo." />
      <div className="editor-grid">
        <label>Área<select value={article.relatedService} onChange={event => change("relatedService", event.target.value as ArticleInput["relatedService"])}><option value="">Sin área</option>{Object.entries(serviceNames).map(([key, value]) => <option key={key} value={key}>{value}</option>)}</select></label>
        <label>Categoría<input value={article.category} onChange={event => change("category", event.target.value)} placeholder="Ej. Salud" /></label>
      </div>

      <div className="editor-blocks">
        {article.blocks.map((block, index) => <div className="editor-block" key={index}>
          <div className="block-head"><span>{blockLabels[block.type]}</span><div>
            <button aria-label="Subir bloque" onClick={() => move(index, -1)}><ArrowUp size={15} /></button>
            <button aria-label="Bajar bloque" onClick={() => move(index, 1)}><ArrowDown size={15} /></button>
            <button aria-label="Eliminar bloque" onClick={() => change("blocks", article.blocks.filter((_, i) => i !== index))}><X size={16} /></button>
          </div></div>
          {block.type === "image" ? <div className="editor-grid">
            <label>Archivo<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={event => upload(index, event.target.files?.[0])} /></label>
            <label>o URL<input value={block.src.startsWith("data:") ? "" : block.src} placeholder={block.src.startsWith("data:") ? "Imagen cargada" : "https://…"} onChange={event => updateBlock(index, { ...block, src: event.target.value })} /></label>
            <label>Descripción de la imagen<input value={block.alt} onChange={event => updateBlock(index, { ...block, alt: event.target.value })} /></label>
            <label>Epígrafe<input value={block.caption} onChange={event => updateBlock(index, { ...block, caption: event.target.value })} /></label>
          </div> : block.type === "link" ? <div className="editor-grid">
            <label>Texto<input value={block.text} onChange={event => updateBlock(index, { ...block, text: event.target.value })} /></label>
            <label>URL<input type="url" value={block.url} onChange={event => updateBlock(index, { ...block, url: event.target.value })} /></label>
          </div> : <textarea aria-label={blockLabels[block.type]} value={block.text} rows={block.type === "heading" ? 1 : 4} className={`block-${block.type}`}
            placeholder={block.type === "list" ? "Un elemento por línea" : "Escribí aquí…"} onChange={event => updateBlock(index, { ...block, text: event.target.value })} />}
        </div>)}
        <div className="block-options"><span className="admin-muted">Agregar</span>{Object.entries(blockLabels).map(([key, label]) => <button key={key} onClick={() => change("blocks", [...article.blocks, newBlock(key as Block["type"])])}><Plus size={14} />{label}</button>)}</div>
      </div>

      <details className="editor-more">
        <summary>Más opciones: autor, URL y buscadores</summary>
        <div className="editor-grid">
          <label>Autor<input value={article.author} onChange={event => change("author", event.target.value)} /></label>
          <label>URL<input value={article.slug} disabled={!!originalSlug} onChange={event => { setSlugEdited(true); change("slug", slugify(event.target.value)) }} /><small>{originalSlug ? "La URL de un artículo publicado no cambia." : `mglegales.com/blog/${article.slug || "…"}`}</small></label>
        </div>
        <label>Título en Google<input value={article.seoTitle} onChange={event => change("seoTitle", event.target.value)} placeholder={article.title || "Usa el título del artículo"} /><small>{(article.seoTitle || article.title).length} / 60 caracteres sugeridos</small></label>
        <label>Descripción en Google<textarea rows={2} value={article.seoDescription} onChange={event => change("seoDescription", event.target.value)} placeholder={article.excerpt || "Usa la bajada"} /><small>{(article.seoDescription || article.excerpt).length} / 155 caracteres sugeridos</small></label>
      </details>
    </div>}

    <div className="editor-actions">
      <p className="admin-notice" role="status">{notice}</p>
      {originalSlug && <button className="admin-danger" disabled={busy} onClick={() => void remove()}>Eliminar</button>}
      <button className="admin-quiet" disabled={busy} onClick={() => void save("draft")}>{article.status === "published" ? "Pasar a borrador" : "Guardar borrador"}</button>
      <button className="primary-link" disabled={busy} onClick={() => void save("published")}>{article.status === "published" && originalSlug ? "Actualizar" : "Publicar"} <ArrowUpRight size={17} /></button>
    </div>
  </section>
}

/* ---------- Conectar IA ---------- */

const clients = [
  { name: "ChatGPT", steps: ["Configuración → Aplicaciones y conectores → Configuración avanzada: activá el modo desarrollador.", "Volvé a Aplicaciones y conectores y elegí «Crear».", "Pegá la URL del conector, elegí «Sin autenticación» y guardá."] },
  { name: "Claude", steps: ["En claude.ai o Claude Desktop: Configuración → Conectores.", "Elegí «Agregar conector personalizado».", "Poné de nombre MG Legales, pegá la URL y guardá."] },
  { name: "Gemini", steps: ["En Gemini CLI, abrí el archivo ~/.gemini/settings.json.", "Agregá el bloque de abajo con la URL del conector.", "Reiniciá Gemini CLI y escribí /mcp para verlo conectado."], code: (url: string) => `{\n  "mcpServers": {\n    "mg-legales": { "httpUrl": "${url}" }\n  }\n}` },
  { name: "Claude Code", steps: ["En la terminal, ejecutá el comando de abajo."], code: (url: string) => `claude mcp add --transport http mg-legales ${url}` },
]

function Connect({ request }: { request: RequestFn }) {
  const [url, setUrl] = useState("")
  const [error, setError] = useState("")
  const [shown, setShown] = useState(false)
  const [copied, setCopied] = useState("")
  useEffect(() => { request("/api/connector").then(result => setUrl(result.url)).catch(failure => setError((failure as Error).message)) }, [request])
  async function copy(value: string, key: string) { await navigator.clipboard.writeText(value); setCopied(key); setTimeout(() => setCopied(""), 1600) }
  const masked = url ? url.replace(/[^/]+$/, key => key.slice(0, 4) + "•".repeat(12)) : ""
  return <section className="admin-section">
    <div className="admin-head"><h1>Conectar IA</h1></div>
    <p className="admin-lead">Conectá ChatGPT, Claude o Gemini al blog. Desde el chat vas a poder escribir, editar, publicar y borrar artículos, y consultar las estadísticas del sitio.</p>

    <div className="admin-card admin-connector">
      <h2>URL del conector</h2>
      {error ? <p className="admin-notice">{error}</p> : <div className="admin-connector__url">
        <code>{url ? (shown ? url : masked) : "Cargando…"}</code>
        <button className="admin-quiet" onClick={() => setShown(!shown)} aria-label={shown ? "Ocultar URL" : "Mostrar URL"}>{shown ? <EyeOff size={16} /> : <Eye size={16} />}</button>
        <button className="primary-link" disabled={!url} onClick={() => void copy(url, "url")}>{copied === "url" ? <>Copiada <Check size={16} /></> : <>Copiar <Copy size={16} /></>}</button>
      </div>}
      <p className="admin-muted">Tratala como una contraseña: quien la tenga puede editar el blog. Si se comparte por error, cambiá la clave de administración en Vercel y esta URL deja de funcionar.</p>
    </div>

    <div className="admin-clients">{clients.map(client => <div className="admin-card" key={client.name}>
      <h2>{client.name}</h2>
      <ol>{client.steps.map(step => <li key={step}>{step}</li>)}</ol>
      {client.code && url && <div className="admin-code"><pre>{client.code(shown ? url : masked)}</pre><button className="admin-quiet" onClick={() => void copy(client.code!(url), client.name)}>{copied === client.name ? <Check size={15} /> : <Copy size={15} />}</button></div>}
    </div>)}</div>

    <div className="admin-card">
      <h2>Qué le podés pedir</h2>
      <ul className="admin-prompts">
        <li>«Escribí un borrador sobre qué hacer si la obra social rechaza una cobertura, para el área de amparos.»</li>
        <li>«Corregí la bajada del artículo sobre la ART y publicalo.»</li>
        <li>«¿Cuántas consultas por WhatsApp tuvimos este mes y desde qué páginas?»</li>
        <li>«¿Qué artículos del blog se leyeron más en los últimos 90 días?»</li>
        <li>«Pasá a borrador el artículo de sucesiones y borrá el de prueba.»</li>
      </ul>
    </div>
  </section>
}
