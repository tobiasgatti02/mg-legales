import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Article } from "@/lib/blog-model"
export function BlogIndex({articles,heading: Heading = "h3"}: {articles: Omit<Article,"blocks">[]; heading?: "h2" | "h3"}) {
  return <div className="blog-list">{articles.map(article => <Link className="blog-row" key={article.slug} href={`/blog/${article.slug}`}><span className="eyebrow">{article.category}</span><div><Heading>{article.title}</Heading><p>{article.excerpt}</p></div><ArrowUpRight size={24} strokeWidth={1.25}/></Link>)}{!articles.length && <p className="muted">Próximamente, artículos del estudio.</p>}</div>
}
