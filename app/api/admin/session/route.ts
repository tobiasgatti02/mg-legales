import { NextResponse } from "next/server"
import { blogAuthorized, checkLogin, createSession, loginConfigured, sameOrigin, sessionCookie } from "@/lib/blog-auth"

export const dynamic = "force-dynamic"
const headers = { "Cache-Control": "no-store" }

// Best effort per instance: slows down password guessing from one address.
const failures = new Map<string, { count: number; until: number }>()
const clientKey = (request: Request) => (request.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim()

export async function GET(request: Request) {
  return NextResponse.json({ authenticated: blogAuthorized(request), configured: loginConfigured() }, { headers })
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Origen no permitido." }, { status: 403, headers })
  const key = clientKey(request)
  const record = failures.get(key)
  if (record && record.count >= 5 && record.until > Date.now())
    return NextResponse.json({ error: "Demasiados intentos. Probá de nuevo en unos minutos." }, { status: 429, headers })

  const body = await request.json().catch(() => ({})) as { user?: unknown; password?: unknown; remember?: unknown }
  const user = typeof body.user === "string" ? body.user.trim().slice(0, 120) : ""
  const password = typeof body.password === "string" ? body.password.slice(0, 200) : ""

  if (!loginConfigured()) return NextResponse.json({ error: "El acceso todavía no está configurado en el servidor." }, { status: 503, headers })
  if (!checkLogin(user, password)) {
    const count = (record && record.until > Date.now() ? record.count : 0) + 1
    failures.set(key, { count, until: Date.now() + 15 * 60_000 })
    await new Promise(resolve => setTimeout(resolve, 700))
    return NextResponse.json({ error: "Usuario o contraseña incorrectos." }, { status: 401, headers })
  }
  failures.delete(key)
  const session = createSession(body.remember === true)
  if (!session) return NextResponse.json({ error: "No se pudo iniciar la sesión." }, { status: 500, headers })
  return NextResponse.json({ authenticated: true }, { headers: { ...headers, "Set-Cookie": sessionCookie(session.value, session.maxAge) } })
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Origen no permitido." }, { status: 403, headers })
  return NextResponse.json({ authenticated: false }, { headers: { ...headers, "Set-Cookie": sessionCookie("", 0) } })
}
