import type { MetadataRoute } from "next"
import { publishedArticles } from "@/lib/blog-store"
import { siteUrl } from "@/lib/seo"
export const revalidate = 3600
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const pages: [string, number][] = [["", 1], ["/amparos-de-salud", .9], ["/accidentes-de-trabajo", .9], ["/familia", .9], ["/alcoholemias", .9], ["/sucesiones-y-derecho-inmobiliario", .9], ["/otros-servicios", .6], ["/blog", .7]]
  const articles = await publishedArticles()
  return [
    ...pages.map(([path, priority]) => ({ url: siteUrl + path, lastModified: now, changeFrequency: "monthly" as const, priority })),
    ...articles.map(article => ({ url: `${siteUrl}/blog/${article.slug}`, lastModified: article.updatedAt, changeFrequency: "yearly" as const, priority: .6 })),
  ]
}
