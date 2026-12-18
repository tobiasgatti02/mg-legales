import { blogAuthorized } from "@/lib/blog-auth"
import { connectorKey } from "@/lib/mcp"

export const dynamic = "force-dynamic"

export function GET(request: Request) {
  if (!blogAuthorized(request)) return Response.json({ error: "Se requiere acceso de administración." }, { status: 401 })
  const key = connectorKey()
  if (!key) return Response.json({ error: "Configurá BLOG_ADMIN_TOKEN para conectar asistentes." }, { status: 503 })
  const origin = new URL(request.url).origin
  return Response.json({ url: `${origin}/api/mcp/${key}`, bearerUrl: `${origin}/api/mcp` }, { headers: { "Cache-Control": "no-store" } })
}
