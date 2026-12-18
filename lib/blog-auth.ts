import { createHmac, timingSafeEqual } from "node:crypto"

export const SESSION_COOKIE = "mg_admin"
const SESSION_HOURS = 12
/** "Recordarme": the session survives closing the browser, for 30 days. */
const REMEMBER_HOURS = 24 * 30

/** True when the request has no Origin or comes from the host it was sent to. */
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin")
  if (!origin) return true
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? new URL(request.url).host
  try { return new URL(origin).host === host } catch { return false }
}

function equal(expected: string, provided: string) {
  const a = Buffer.from(expected), b = Buffer.from(provided)
  return a.length === b.length && timingSafeEqual(a, b)
}

function localDev(request: Request) {
  return process.env.NODE_ENV === "development" && ["localhost", "127.0.0.1", "[::1]"].includes(new URL(request.url).hostname)
}

/** Admin login is enabled once ADMIN_USER and ADMIN_PASSWORD are set. */
export function loginConfigured() { return Boolean(process.env.ADMIN_USER && process.env.ADMIN_PASSWORD) }

/** Sessions are signed with a secret only the server knows. Changing the
 *  password or the token signs everyone out. */
function sessionSecret() {
  const parts = [process.env.BLOG_ADMIN_TOKEN, process.env.ADMIN_PASSWORD].filter(Boolean)
  return parts.length ? parts.join("|") : null
}

function sign(payload: string, secret: string) { return createHmac("sha256", secret).update(payload).digest("base64url") }

export function checkLogin(user: string, password: string) {
  const expectedUser = process.env.ADMIN_USER, expectedPassword = process.env.ADMIN_PASSWORD
  if (!expectedUser || !expectedPassword) return false
  // Both comparisons always run, so timing does not reveal which one failed.
  const userOk = equal(expectedUser, user), passwordOk = equal(expectedPassword, password)
  return userOk && passwordOk
}

/** A remembered session is a persistent cookie valid for 30 days. Otherwise the
 *  cookie lasts until the browser closes, and the signature expires in 12 hours. */
export function createSession(remember = false) {
  const secret = sessionSecret()
  if (!secret) return null
  const hours = remember ? REMEMBER_HOURS : SESSION_HOURS
  const payload = `${process.env.ADMIN_USER}.${Date.now() + hours * 3_600_000}`
  return { value: `${Buffer.from(payload).toString("base64url")}.${sign(payload, secret)}`, maxAge: remember ? hours * 3600 : undefined }
}

function readCookie(request: Request, name: string) {
  const header = request.headers.get("cookie") ?? ""
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=")
    if (key === name) return rest.join("=")
  }
  return ""
}

export function validSession(request: Request) {
  const secret = sessionSecret()
  const cookie = readCookie(request, SESSION_COOKIE)
  if (!secret || !cookie) return false
  const [encoded, signature] = cookie.split(".")
  if (!encoded || !signature) return false
  const payload = Buffer.from(encoded, "base64url").toString()
  if (!equal(sign(payload, secret), signature)) return false
  const expires = Number(payload.slice(payload.lastIndexOf(".") + 1))
  return payload.startsWith(`${process.env.ADMIN_USER}.`) && Number.isFinite(expires) && expires > Date.now()
}

/** Admin pages use the session cookie; MCP and scripts use the Bearer token. */
export function blogAuthorized(request: Request) {
  if (!sameOrigin(request)) return false
  if (validSession(request)) return true
  const expected = process.env.BLOG_ADMIN_TOKEN
  if (!expected) return !loginConfigured() && localDev(request)
  const provided = request.headers.get("authorization")?.replace(/^Bearer /i, "") || ""
  return provided.length > 0 && equal(expected, provided)
}

export function sessionCookie(value: string, maxAge?: number) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : ""
  const lifetime = maxAge === undefined ? "" : `; Max-Age=${maxAge}`
  return `${SESSION_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Strict${lifetime}${secure}`
}
