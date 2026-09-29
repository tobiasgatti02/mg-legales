import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/amparos-de-salud", "/sucesiones-y-derecho-inmobiliario", "/accidentes-de-trabajo", "/otros-servicios"]
  return paths.map((path) => ({ url: `https://www.mglegales.com${path}`, changeFrequency: "monthly", priority: path ? 0.8 : 1 }))
}
