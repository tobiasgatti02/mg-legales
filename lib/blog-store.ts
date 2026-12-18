import "server-only"
import { Pool } from "pg"
import { attachDatabasePool } from "@vercel/functions"
import { revalidatePath } from "next/cache"
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { randomUUID } from "node:crypto"
import { articleInput, type Article } from "./blog-model"

const path = () => process.env.BLOG_DATA_FILE || join(process.cwd(), ".blog-data", "articles.json")
const sampleArticles: Article[] = [
  {slug:"documentacion-amparo-de-salud",title:"¿Qué documentación necesitás para un amparo de salud?",excerpt:"Una guía para ordenar la documentación médica y preparar una consulta con el estudio.",category:"Salud",relatedService:"/amparos-de-salud",blocks:[{type:"paragraph",text:"Para analizar un reclamo por una cobertura médica, es importante reunir la documentación vinculada con la prestación solicitada."},{type:"heading",text:"Documentación para la consulta"},{type:"list",text:"DNI y credencial de la obra social o prepaga.\nOrden médica y documentación clínica relacionada.\nCertificado de discapacidad, cuando corresponda.\nRespuesta escrita de la cobertura, si existe."},{type:"paragraph",text:"El equipo del estudio puede evaluar qué documentación adicional necesita según tu situación."}]},
  {slug:"consulta-sucesoria",title:"Los primeros pasos para una consulta sucesoria",excerpt:"Qué documentos reunir al comenzar a organizar una herencia.",category:"Sucesiones",relatedService:"/sucesiones-y-derecho-inmobiliario",blocks:[{type:"paragraph",text:"Una consulta inicial permite ordenar la información sobre la persona fallecida, los vínculos familiares y los bienes."},{type:"heading",text:"Qué llevar a la consulta"},{type:"list",text:"Partida de defunción.\nDNI de los herederos y documentación que acredite el vínculo.\nTítulos o escrituras de los bienes, si están disponibles."}]},
  {slug:"consulta-art",title:"¿Cuándo consultar con un abogado por tu ART?",excerpt:"Situaciones habituales que requieren una evaluación del reclamo laboral.",category:"Derecho laboral",relatedService:"/accidentes-de-trabajo",blocks:[{type:"paragraph",text:"Si sufriste un accidente de trabajo o una enfermedad relacionada con tu actividad, una consulta sirve para evaluar los pasos a seguir."},{type:"heading",text:"Situaciones frecuentes"},{type:"list",text:"Alta médica con síntomas persistentes.\nRechazo o demora en la atención.\nDisconformidad con la determinación de incapacidad.\nNecesidad de continuar el tratamiento."}]},
].map(article => ({...article,author:"MG Legales",seoTitle:"",seoDescription:"",status:"published",createdAt:"2026-12-17T12:00:00Z",updatedAt:"2026-12-17T12:00:00Z",publishedAt:"2026-12-17T12:00:00Z"} as Article))

type ArticleSummary = Omit<Article, "blocks">
let pool: Pool | undefined
export function database() {
  if (!process.env.DATABASE_URL) return undefined
  if (!pool) {
    pool = new Pool({connectionString:process.env.DATABASE_URL,max:4,idleTimeoutMillis:10_000,connectionTimeoutMillis:5_000})
    if (process.env.VERCEL) attachDatabasePool(pool)
  }
  return pool
}
const fileAllowed = () => process.env.NODE_ENV === "development" || Boolean(process.env.BLOG_DATA_FILE)

// The articles table creates itself on first use, so a new database needs no
// manual migration (db/blog.sql documents the same schema).
let schema: Promise<unknown> | undefined
async function blogDatabase(): Promise<Pool | undefined> {
  const sql = database()
  if (!sql) return undefined
  schema ??= sql.query(`CREATE TABLE IF NOT EXISTS mg_blog_articles (
      slug text PRIMARY KEY,
      document jsonb NOT NULL,
      CHECK (document->>'slug' = slug),
      CHECK (document->>'status' IN ('draft', 'published'))
    );
    CREATE INDEX IF NOT EXISTS mg_blog_published_idx
      ON mg_blog_articles ((document->>'publishedAt') DESC)
      WHERE document->>'status' = 'published';`).catch(error => { schema = undefined; throw error })
  await schema
  return sql
}

function localArticles(): Article[] {
  if (!fileAllowed()) return []
  return existsSync(path()) ? JSON.parse(readFileSync(path(), "utf8")) : process.env.NODE_ENV === "development" ? sampleArticles : []
}

export async function listArticles(): Promise<Article[]> {
  const sql = await blogDatabase()
  if (!sql) return localArticles()
  const {rows} = await sql.query("SELECT document FROM mg_blog_articles ORDER BY document->>'updatedAt' DESC")
  return rows.map(row => row.document as Article)
}

export async function publishedArticles(service?: string): Promise<ArticleSummary[]> {
  const sql = await blogDatabase()
  if (sql) {
    const {rows} = service
      ? await sql.query("SELECT document - 'blocks' AS document FROM mg_blog_articles WHERE document->>'status' = 'published' AND document->>'relatedService' = $1 ORDER BY document->>'publishedAt' DESC", [service])
      : await sql.query("SELECT document - 'blocks' AS document FROM mg_blog_articles WHERE document->>'status' = 'published' ORDER BY document->>'publishedAt' DESC")
    return rows.map(row => row.document as ArticleSummary)
  }
  return localArticles()
    .filter(article => article.status === "published" && (!service || article.relatedService === service))
    .sort((a,b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""))
    .map(article => {
      const {blocks: _blocks, ...summary} = article
      void _blocks
      return summary
    })
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  const sql = await blogDatabase()
  if (!sql) return localArticles().find(article => article.slug === slug)
  const {rows} = await sql.query("SELECT document FROM mg_blog_articles WHERE slug = $1", [slug])
  return rows[0]?.document as Article | undefined
}

function persist(articles: Article[]) {
  if (!fileAllowed()) throw new Error("Configurá DATABASE_URL para activar el administrador del blog.")
  const file = path()
  mkdirSync(dirname(file), {recursive:true})
  const temp = file + "." + randomUUID()
  writeFileSync(temp,JSON.stringify(articles,null,2),{mode:0o600})
  renameSync(temp,file)
}
function invalidateArticle(article: Pick<Article, "slug" | "relatedService">, previousService?: string) {
  revalidatePath("/")
  revalidatePath("/blog")
  revalidatePath("/sitemap.xml")
  revalidatePath(`/blog/${article.slug}`)
  if (article.relatedService) revalidatePath(article.relatedService)
  if (previousService && previousService !== article.relatedService) revalidatePath(previousService)
}

export async function saveArticle(input: unknown, originalSlug?: string): Promise<Article> {
  const article = articleInput.parse(input)
  if (originalSlug && originalSlug !== article.slug) throw new Error("La URL de un artículo existente es permanente.")
  const sql = await blogDatabase()
  const articles = sql ? [] : localArticles()
  const previous = originalSlug
    ? sql ? await getArticle(originalSlug) : articles.find(item => item.slug === originalSlug)
    : undefined
  if (originalSlug && !previous) throw new Error("El artículo no existe.")
  if (!previous && articles.some(item => item.slug === article.slug)) throw new Error("Ya existe un artículo con esta URL.")
  const version = typeof input === "object" && input !== null && "updatedAt" in input ? input.updatedAt : undefined
  if (previous && typeof version === "string" && version !== previous.updatedAt) {
    throw new Error("El artículo fue actualizado en otra sesión. Volvé a abrirlo antes de guardar.")
  }
  const now = new Date().toISOString()
  const saved: Article = {...article, createdAt: previous?.createdAt ?? now, updatedAt: now,
    publishedAt: article.status === "published" ? previous?.publishedAt ?? now : previous?.publishedAt}
  if (sql) {
    if (previous) {
      const {rows} = await sql.query("UPDATE mg_blog_articles SET document = $1::jsonb WHERE slug = $2 AND document->>'updatedAt' = $3 RETURNING slug", [JSON.stringify(saved), saved.slug, previous.updatedAt])
      if (!rows.length) throw new Error("El artículo cambió mientras editabas. Volvé a abrirlo.")
    } else {
      const {rows} = await sql.query("INSERT INTO mg_blog_articles (slug, document) VALUES ($1, $2::jsonb) ON CONFLICT DO NOTHING RETURNING slug", [saved.slug, JSON.stringify(saved)])
      if (!rows.length) throw new Error("Ya existe un artículo con esta URL.")
    }
  } else {
    persist([...articles.filter(item => item.slug !== saved.slug), saved])
  }
  invalidateArticle(saved, previous?.relatedService)
  return saved
}

export async function deleteArticle(slug: string) {
  const sql = await blogDatabase()
  if (sql) {
    const {rows} = await sql.query("DELETE FROM mg_blog_articles WHERE slug = $1 RETURNING document", [slug])
    if (!rows.length) throw new Error("El artículo no existe.")
    invalidateArticle(rows[0].document as Article)
  } else {
    const articles = localArticles()
    const previous = articles.find(article => article.slug === slug)
    if (!previous) throw new Error("El artículo no existe.")
    persist(articles.filter(article => article.slug !== slug))
    invalidateArticle(previous)
  }
}
