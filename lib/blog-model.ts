import { z } from "zod"

const httpUrl = z.string().url().refine(value => /^https?:\/\//i.test(value), "Usá una URL http o https")
const imageUrl = z.string().max(4_000_000).refine(value => /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(value) || httpUrl.safeParse(value).success, "Imagen inválida")
export const blockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.enum(["paragraph", "heading", "quote", "list"]), text: z.string().trim().min(1).max(30_000) }),
  z.object({ type: z.literal("image"), src: imageUrl, alt: z.string().trim().min(1).max(300), caption: z.string().max(1000) }),
  z.object({ type: z.literal("link"), text: z.string().trim().min(1).max(300), url: httpUrl }),
])
export const articleInput = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(100),
  title: z.string().trim().min(1).max(200),
  excerpt: z.string().max(500),
  author: z.string().trim().min(1).max(100),
  category: z.string().trim().min(1).max(100),
  seoTitle: z.string().max(200),
  seoDescription: z.string().max(500),
  relatedService: z.enum(["", "/amparos-de-salud", "/accidentes-de-trabajo", "/sucesiones-y-derecho-inmobiliario", "/familia", "/alcoholemias", "/otros-servicios"]),
  status: z.enum(["draft", "published"]),
  blocks: z.array(blockSchema).max(100),
}).superRefine((article, ctx) => {
  if (article.status === "published" && (!article.excerpt.trim() || !article.blocks.length)) ctx.addIssue({ code: "custom", message: "Para publicar agregá una bajada y contenido." })
})
export type ArticleInput = z.infer<typeof articleInput>
export type Block = z.infer<typeof blockSchema>
export type Article = ArticleInput & { createdAt: string; updatedAt: string; publishedAt?: string }
export const serviceNames: Record<string,string> = {
  "/amparos-de-salud": "Amparos de salud",
  "/accidentes-de-trabajo": "Accidentes de trabajo",
  "/sucesiones-y-derecho-inmobiliario": "Sucesiones y derecho inmobiliario",
  "/alcoholemias": "Alcoholemias y defensa de tránsito",
  "/familia": "Derecho de familia",
  "/otros-servicios": "Otros servicios",
}
export function slugify(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0,100).replace(/-$/, "")
}
