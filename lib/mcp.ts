import "server-only"
import { createHmac, timingSafeEqual } from "node:crypto"
import { ZodError } from "zod"
import { listArticles, getArticle, saveArticle, deleteArticle } from "./blog-store"
import { getStats } from "./analytics"
import { serviceNames, slugify, type Article, type Block } from "./blog-model"

/** The blog MCP server (Streamable HTTP, JSON responses). Two routes use it:
 *  /api/mcp with a Bearer token, and /api/mcp/<key> for clients such as
 *  ChatGPT or claude.ai that only take a URL. The key is derived from
 *  BLOG_ADMIN_TOKEN, so changing that token also revokes every connector URL. */

export function connectorKey() {
  const secret = process.env.BLOG_ADMIN_TOKEN
  if (!secret) return process.env.NODE_ENV === "development" ? "local" : undefined
  return createHmac("sha256", secret).update("mg-legales-mcp-connector").digest("hex").slice(0, 40)
}
export function connectorKeyMatches(key: string) {
  const expected = connectorKey()
  if (!expected) return false
  const a = Buffer.from(expected), b = Buffer.from(key)
  return a.length === b.length && timingSafeEqual(a, b)
}

const text = { type: "string" }
const services = ["", ...Object.keys(serviceNames)]
const blocks = {
  type: "array",
  description: "Contenido del artículo, en orden. Alternativa: usar markdown.",
  items: { oneOf: [
    { type: "object", properties: { type: { enum: ["paragraph", "heading", "quote", "list"] }, text: { type: "string", description: "En listas, un elemento por línea." } }, required: ["type", "text"] },
    { type: "object", properties: { type: { const: "image" }, src: { type: "string", description: "URL https o data:image/...;base64" }, alt: text, caption: text }, required: ["type", "src", "alt"] },
    { type: "object", properties: { type: { const: "link" }, text, url: text }, required: ["type", "text", "url"] },
  ] },
}
const fields = {
  title: { type: "string", description: "Título del artículo." },
  excerpt: { type: "string", description: "Bajada de una o dos oraciones. Obligatoria para publicar." },
  author: { type: "string", description: "Autor. Por defecto: MG Legales." },
  category: { type: "string", description: "Categoría visible, por ejemplo Salud, Familia o Sucesiones." },
  relatedService: { type: "string", enum: services, description: "Área de práctica relacionada." },
  seoTitle: { type: "string", description: "Título para buscadores (opcional)." },
  seoDescription: { type: "string", description: "Descripción para buscadores (opcional)." },
  markdown: { type: "string", description: "Contenido en Markdown simple: ## subtítulos, > citas, listas con -, ![alt](url \"epígrafe\") y [texto](url) en su propia línea." },
  blocks,
}
const slugInput = { type: "object", properties: { slug: { type: "string" } }, required: ["slug"] }
const readOnly = { readOnlyHint: true, destructiveHint: false, openWorldHint: false }

const tools = [
  { name: "list_articles", description: "Lista todos los artículos del blog (publicados y borradores) con sus visitas de los últimos 30 días.", inputSchema: { type: "object", properties: {} }, annotations: readOnly },
  { name: "get_article", description: "Lee un artículo completo por su slug.", inputSchema: slugInput, annotations: readOnly },
  { name: "create_article", description: "Crea un artículo nuevo. Queda como borrador salvo que status sea published. El contenido va en markdown o en blocks.", inputSchema: { type: "object", properties: { ...fields, slug: { type: "string", description: "URL del artículo. Si se omite, se genera desde el título." }, status: { type: "string", enum: ["draft", "published"] } }, required: ["title"] }, annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false } },
  { name: "update_article", description: "Edita un artículo existente. Solo cambian los campos enviados; el contenido se reemplaza si se envía markdown o blocks. La URL (slug) no cambia.", inputSchema: { type: "object", properties: { slug: { type: "string" }, ...fields, status: { type: "string", enum: ["draft", "published"] } }, required: ["slug"] }, annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false } },
  { name: "publish_article", description: "Publica un borrador.", inputSchema: slugInput, annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false } },
  { name: "unpublish_article", description: "Retira un artículo publicado y lo deja como borrador.", inputSchema: slugInput, annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false } },
  { name: "delete_article", description: "Elimina un artículo de forma definitiva.", inputSchema: slugInput, annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false } },
  { name: "get_stats", description: "Estadísticas del sitio: visitas, páginas vistas, clics reales en WhatsApp, llamadas, correos, cómo llegar y formularios, por día, por página y por artículo del blog.", inputSchema: { type: "object", properties: { days: { type: "number", description: "Período en días, de 1 a 365. Por defecto 30." } } }, annotations: readOnly },
]

const instructions = "Servidor del blog jurídico de MG Legales (Mazzarini & Gatti, Bahía Blanca y Tornquist). Escribí en español rioplatense, con tono sobrio y claro, sin prometer resultados. Antes de publicar, confirmá con la persona el título y el contenido. Usá get_stats para responder sobre visitas y consultas."

/** Simple Markdown to the blog's blocks. */
export function markdownToBlocks(markdown: string): Block[] {
  const out: Block[] = []
  let paragraph: string[] = [], list: string[] = []
  const flush = () => {
    if (paragraph.length) out.push({ type: "paragraph", text: paragraph.join(" ").trim() })
    if (list.length) out.push({ type: "list", text: list.join("\n") })
    paragraph = []; list = []
  }
  for (const raw of markdown.replace(/\r/g, "").split("\n")) {
    const line = raw.trim()
    if (!line) { flush(); continue }
    let match
    if ((match = line.match(/^#{1,6}\s+(.+)$/))) { flush(); out.push({ type: "heading", text: match[1].trim() }); continue }
    if ((match = line.match(/^>\s?(.*)$/))) { flush(); out.push({ type: "quote", text: match[1].trim() }); continue }
    if ((match = line.match(/^(?:[-*+]|\d+[.)])\s+(.+)$/))) { if (paragraph.length) { out.push({ type: "paragraph", text: paragraph.join(" ") }); paragraph = [] } list.push(match[1].trim()); continue }
    if ((match = line.match(/^!\[([^\]]*)\]\((\S+)(?:\s+"([^"]*)")?\)$/))) { flush(); out.push({ type: "image", alt: match[1] || "Imagen del artículo", src: match[2], caption: match[3] ?? "" }); continue }
    if ((match = line.match(/^\[([^\]]+)\]\((https?:\/\/\S+)\)$/))) { flush(); out.push({ type: "link", text: match[1], url: match[2] }); continue }
    if (list.length) { out.push({ type: "list", text: list.join("\n") }); list = [] }
    paragraph.push(line.replace(/\*\*(.+?)\*\*/g, "$1").replace(/__(.+?)__/g, "$1"))
  }
  flush()
  return out
}

type Args = Record<string, unknown>
const str = (value: unknown) => typeof value === "string" ? value : undefined
function content(args: Args): Block[] | undefined {
  if (typeof args.markdown === "string") return markdownToBlocks(args.markdown)
  if (Array.isArray(args.blocks)) return (args.blocks as Block[]).map(block => block.type === "image" ? { ...block, caption: block.caption ?? "" } : block)
}
function editable(args: Args) {
  const picked: Partial<Article> = {}
  for (const key of ["title", "excerpt", "author", "category", "relatedService", "seoTitle", "seoDescription"] as const) {
    const value = str(args[key]); if (value !== undefined) (picked as Record<string, string>)[key] = value
  }
  if (args.status === "draft" || args.status === "published") picked.status = args.status
  const body = content(args); if (body) picked.blocks = body
  return picked
}
const message = (error: unknown) => error instanceof ZodError ? error.issues.map(issue => `${issue.path.join(".") || "artículo"}: ${issue.message}`).join(" · ") : error instanceof Error ? error.message : "No se pudo completar la operación."

async function call(name: string, args: Args) {
  switch (name) {
    case "list_articles": {
      const [articles, stats] = await Promise.all([listArticles(), getStats(30).catch(() => undefined)])
      const views = new Map(stats?.blog.map(item => [item.slug, item.views]))
      return articles.map(({ slug, title, status, category, relatedService, updatedAt, publishedAt }) => ({ slug, title, status, category, relatedService, updatedAt, publishedAt, url: `/blog/${slug}`, views30d: views.get(slug) ?? 0 }))
    }
    case "get_article": {
      const article = await getArticle(String(args.slug)); if (!article) throw new Error("Artículo no encontrado.")
      return article
    }
    case "create_article": {
      const fields = editable(args)
      const slug = str(args.slug) ? slugify(String(args.slug)) : slugify(fields.title ?? "")
      return saveArticle({ slug, title: "", excerpt: "", author: "MG Legales", category: "General", seoTitle: "", seoDescription: "", relatedService: "", status: "draft", blocks: [], ...fields })
    }
    case "update_article": {
      const existing = await getArticle(String(args.slug)); if (!existing) throw new Error("Artículo no encontrado.")
      return saveArticle({ ...existing, ...editable(args) }, existing.slug)
    }
    case "publish_article":
    case "unpublish_article": {
      const existing = await getArticle(String(args.slug)); if (!existing) throw new Error("Artículo no encontrado.")
      return saveArticle({ ...existing, status: name === "publish_article" ? "published" : "draft" }, existing.slug)
    }
    case "delete_article": await deleteArticle(String(args.slug)); return { deleted: true, slug: args.slug }
    case "get_stats": return getStats(typeof args.days === "number" ? args.days : 30)
  }
  throw Object.assign(new Error("Unknown tool"), { code: -32602 })
}

export async function handleMcp(request: Request) {
  let body
  try { body = await request.json() } catch { return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) }
  if (!body || typeof body !== "object" || Array.isArray(body)) return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid request" } })
  const { id, method, params } = body
  const result = (data: unknown) => Response.json({ jsonrpc: "2.0", id, result: data })
  const fail = (code: number, text: string) => Response.json({ jsonrpc: "2.0", id: id ?? null, error: { code, message: text } })
  if (body.jsonrpc !== "2.0" || typeof method !== "string") return fail(-32600, "Invalid request")
  if (method === "initialize") return result({
    protocolVersion: ["2025-03-26", "2025-06-18", "2025-11-25"].includes(params?.protocolVersion) ? params.protocolVersion : "2025-06-18",
    capabilities: { tools: { listChanged: false } },
    serverInfo: { name: "mg-legales-blog", title: "Blog de MG Legales", version: "1.0.0" },
    instructions,
  })
  if (method.startsWith("notifications/")) return new Response(null, { status: 202 })
  if (method === "ping") return result({})
  if (method === "tools/list") return result({ tools })
  if (method !== "tools/call") return fail(-32601, "Method not found")
  try {
    const data = await call(String(params?.name), params?.arguments ?? {})
    return result({ content: [{ type: "text", text: JSON.stringify(data, null, 2) }], structuredContent: Array.isArray(data) ? { items: data } : data })
  } catch (error) {
    if ((error as { code?: number }).code === -32602) return fail(-32602, "Unknown tool")
    return result({ isError: true, content: [{ type: "text", text: message(error) }] })
  }
}

export const methodNotAllowed = () => new Response(null, { status: 405, headers: { Allow: "POST" } })
