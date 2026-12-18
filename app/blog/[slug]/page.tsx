import type { Metadata } from "next"
import { cache } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BlogBody } from "@/components/blog-article"
import { BlogIndex } from "@/components/blog-index"
import { getArticle, publishedArticles } from "@/lib/blog-store"
import { serviceNames, type Article } from "@/lib/blog-model"
import { breadcrumbs, firmId, firmName, jsonLd, lawyers, siteUrl } from "@/lib/seo"

export const dynamic = "force-dynamic"
type Props = {params: Promise<{slug:string}>}
const loadArticle = cache(getArticle)

function imageUrls(article:Article) {
  return article.blocks.flatMap((block,index)=>block.type==="image"
    ? [block.src.startsWith("data:") ? siteUrl+`/blog/media/${article.slug}/${index}` : block.src]
    : [])
}
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const article = await loadArticle((await params).slug)
  if (!article || article.status !== "published") return {robots:{index:false,follow:false}}
  const url = siteUrl+`/blog/${article.slug}`
  const title = article.seoTitle || `${article.title} | MG Legales`
  const description = article.seoDescription || article.excerpt
  const images = imageUrls(article)
  return {title,description,alternates:{canonical:url},openGraph:{type:"article",title,description,url:`/blog/${article.slug}`,siteName:"MG Legales",locale:"es_AR",publishedTime:article.publishedAt,modifiedTime:article.updatedAt,authors:[article.author],images:images.length?images:[siteUrl+"/opengraph-image"]},twitter:{card:"summary_large_image",title,description,images:images.length?images:[siteUrl+"/opengraph-image"]}}
}
function dateLabel(date:string) {
  return new Intl.DateTimeFormat("es-AR",{dateStyle:"long",timeZone:"America/Argentina/Buenos_Aires"}).format(new Date(date))
}
export default async function ArticlePage({params}:Props) {
  const article = await loadArticle((await params).slug)
  if (!article || article.status !== "published") notFound()
  const url = siteUrl+`/blog/${article.slug}`
  const author = lawyers.find(lawyer=>lawyer.name===article.author)
  const authorSchema = author ? {"@id":author["@id"]} : article.author==="MG Legales" || article.author===firmName
    ? {"@id":firmId}
    : {"@type":"Person",name:article.author}
  const images = imageUrls(article)
  const schema = {
    "@context":"https://schema.org","@type":"BlogPosting","@id":url+"#articulo",
    headline:article.title,description:article.excerpt,author:authorSchema,publisher:{"@id":firmId},
    ...(images.length?{image:images}:{}),
    datePublished:article.publishedAt,dateModified:article.updatedAt,mainEntityOfPage:url,inLanguage:"es-AR",
    articleSection:article.category, isPartOf:{"@type":"Blog",name:"Blog jurídico de MG Legales",url:siteUrl+"/blog"},
    citation:article.blocks.filter(block=>block.type==="link").map(block=>block.url),
  }
  const related = (await publishedArticles(article.relatedService || undefined)).filter(item=>item.slug!==article.slug).slice(0,3)
  const trail = breadcrumbs([{name:"Inicio",path:"/"},{name:"Blog",path:"/blog"},{name:article.title,path:`/blog/${article.slug}`}])
  return <><Navbar/><main id="contenido" className="section-wrap article-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd([schema,trail])}}/>
    <nav className="breadcrumb" aria-label="Ruta de navegación"><Link href="/">Inicio</Link> / <Link href="/blog">Blog</Link> / <span>{article.category}</span></nav>
    <article><header><p className="eyebrow">{article.category}</p><h1>{article.title}</h1><p className="lead">{article.excerpt}</p><p className="article-meta">{author || article.author==="MG Legales" || article.author===firmName ? <Link href="/#nosotros">{article.author}</Link> : article.author} · <time dateTime={article.publishedAt}>{dateLabel(article.publishedAt!)}</time>{article.publishedAt && dateLabel(article.updatedAt)!==dateLabel(article.publishedAt) && <> · Actualizado el <time dateTime={article.updatedAt}>{dateLabel(article.updatedAt)}</time></>}</p></header>
      <BlogBody article={article}/>
      <p className="editorial-note">Información jurídica general. Si necesitás orientación, podés consultar al estudio por tu caso particular.</p>
      {article.relatedService && <Link className="primary-link article-service" href={article.relatedService}>{serviceNames[article.relatedService]} ↗</Link>}
    </article>
    {related.length>0 && <section className="related-articles article-related"><h2>Otras notas del estudio.</h2><BlogIndex articles={related}/></section>}
  </main><Footer/></>
}
