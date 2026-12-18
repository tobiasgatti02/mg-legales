import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BlogIndex } from "@/components/blog-index"
import { SplitText } from "@/components/split-text"
import { Illustration, illustrations } from "@/components/illustration"
import { publishedArticles } from "@/lib/blog-store"
import { breadcrumbs, jsonLd, siteUrl, ogImage } from "@/lib/seo"
export const revalidate = 3600
export const metadata: Metadata = {
  title:"Blog jurídico de MG Legales | Abogados en Bahía Blanca",
  description:"Guías de MG Legales sobre amparos de salud, reclamos a la ART, familia, sucesiones y derecho inmobiliario en Argentina.",
  alternates:{canonical:siteUrl+"/blog"},
  openGraph:{ images: [ogImage],title:"Blog jurídico | MG Legales",url:siteUrl+"/blog",description:"Guías jurídicas del estudio Mazzarini & Gatti.",type:"website",locale:"es_AR",siteName:"MG Legales"},
}
export default async function Blog() {
  const articles = await publishedArticles()
  const schema = {"@context":"https://schema.org","@type":"CollectionPage",url:siteUrl+"/blog",name:"Blog jurídico de MG Legales",inLanguage:"es-AR",mainEntity:{"@type":"ItemList",itemListElement:articles.map((article,index)=>({"@type":"ListItem",position:index+1,url:siteUrl+"/blog/"+article.slug,name:article.title}))}}
  return <><Navbar/><main id="contenido" className="section-wrap blog-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd([schema,breadcrumbs([{name:"Inicio",path:"/"},{name:"Blog",path:"/blog"}])])}}/><section className="service-hero blog-hero"><div className="service-hero__copy"><p className="eyebrow">Mazzarini & Gatti</p><h1 className="hero-title"><SplitText text="Blog jurídico."/></h1><p className="lead entrance-copy">Información jurídica clara para entender tus derechos.</p></div><Illustration art={illustrations.blog} priority className="service-illus" sizes="(max-width: 700px) 92vw, 40vw"/></section><BlogIndex articles={articles} heading="h2"/></main><Footer/></>
}
