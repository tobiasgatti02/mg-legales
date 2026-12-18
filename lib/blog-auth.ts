import { timingSafeEqual } from "node:crypto"

/** True when the request has no Origin or comes from the host it was sent to. */
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin")
  if (!origin) return true
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? new URL(request.url).host
  try { return new URL(origin).host === host } catch { return false }
}

export function blogAuthorized(request: Request) {
  if (!sameOrigin(request)) return false
  const url = new URL(request.url)
  const expected = process.env.BLOG_ADMIN_TOKEN
  if (!expected) return process.env.NODE_ENV === "development" && ["localhost","127.0.0.1","[::1]"].includes(url.hostname)
  const provided = request.headers.get("authorization")?.replace(/^Bearer /i,"") || ""
  const a = Buffer.from(expected), b = Buffer.from(provided)
  return a.length === b.length && timingSafeEqual(a,b)
}
