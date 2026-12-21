import { blogAuthorized } from "@/lib/blog-auth"
import { outcomeInput, saveOutcome } from "@/lib/admin-insights"
import { periodDates } from "@/lib/analytics"

export const dynamic = "force-dynamic"

export async function POST(request: Request) {
  if (!blogAuthorized(request)) return Response.json({ error: "Se requiere acceso de administración." }, { status: 401 })
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? new URL(request.url).host
  if (process.env.VERCEL_ENV !== "production" || !/^(www\.)?mglegales\.com$/i.test(host)) return Response.json({ error: "El seguimiento se registra desde el admin de producción." }, { status: 403 })
  const parsed = outcomeInput.safeParse(await request.json().catch(() => null))
  if (!parsed.success || parsed.data.day > periodDates(1).end) return Response.json({ error: "Revisá la fecha y los valores ingresados." }, { status: 400 })
  try { await saveOutcome(parsed.data); return Response.json({ ok: true }) }
  catch { return Response.json({ error: "No se pudo guardar el seguimiento." }, { status: 503 }) }
}
