import { blogAuthorized } from "@/lib/blog-auth"
import { getDayDetails } from "@/lib/analytics"
import { getDashboardStats } from "@/lib/admin-insights"

export const dynamic = "force-dynamic"
export const maxDuration = 60

export async function GET(request: Request) {
  if (!blogAuthorized(request)) return Response.json({ error: "Se requiere acceso de administración." }, { status: 401 })
  const params = new URL(request.url).searchParams
  const day = params.get("day")
  const days = Number(params.get("days") ?? 30)
  if (day && (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(Date.parse(day)) || new Date(day).toISOString().slice(0, 10) !== day)) {
    return Response.json({ error: "Fecha inválida." }, { status: 400 })
  }
  const page = Math.max(1, Math.min(10000, Math.floor(Number(params.get("page"))) || 1))
  try { return Response.json(day ? await getDayDetails(day, page, params.get("contacts") === "true") : await getDashboardStats(days), { headers: { "Cache-Control": "no-store" } }) }
  catch { return Response.json({ error: "No se pudieron leer las estadísticas." }, { status: 503 }) }
}
