import { blogAuthorized } from "@/lib/blog-auth"
import { getStats } from "@/lib/analytics"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  if (!blogAuthorized(request)) return Response.json({ error: "Se requiere acceso de administración." }, { status: 401 })
  const days = Number(new URL(request.url).searchParams.get("days") ?? 30)
  try { return Response.json(await getStats(days)) }
  catch { return Response.json({ error: "No se pudieron leer las estadísticas." }, { status: 503 }) }
}
