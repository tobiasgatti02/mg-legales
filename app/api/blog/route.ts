import { ZodError } from "zod"
import { blogAuthorized } from "@/lib/blog-auth"
import { listArticles, saveArticle, deleteArticle } from "@/lib/blog-store"
export const dynamic = "force-dynamic"
const denied = () => Response.json({error:"Se requiere acceso de administración."},{status:401})
export async function GET(request: Request) {
  if (!blogAuthorized(request)) return denied()
  try { return Response.json({articles:await listArticles()}) }
  catch { return Response.json({error:"No se pudo acceder al almacenamiento del blog."},{status:503}) }
}
export async function POST(request: Request) {
  if (!blogAuthorized(request)) return denied()
  try {
    const {article, originalSlug} = await request.json()
    return Response.json({article:await saveArticle(article,originalSlug)})
  } catch (error) {
    const message = error instanceof ZodError ? error.issues.map(issue=>issue.path.join(".") + ": " + issue.message).join(" · ") : error instanceof Error ? error.message : "No se pudo guardar."
    return Response.json({error:message},{status:400})
  }
}
export async function DELETE(request: Request) {
  if (!blogAuthorized(request)) return denied()
  try {
    const {slug} = await request.json()
    await deleteArticle(slug)
    return Response.json({ok:true})
  } catch (error) {
    return Response.json({error:error instanceof Error ? error.message : "No se pudo eliminar."},{status:400})
  }
}
