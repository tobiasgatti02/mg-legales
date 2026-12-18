import { timingSafeEqual } from "node:crypto"

export function blogAuthorized(request: Request) {
  const origin = request.headers.get("origin")
  const url = new URL(request.url)
  if (origin && origin !== url.origin) return false
  const expected = process.env.BLOG_ADMIN_TOKEN
  if (!expected) return process.env.NODE_ENV === "development" && ["localhost","127.0.0.1","[::1]"].includes(url.hostname)
  const provided = request.headers.get("authorization")?.replace(/^Bearer /i,"") || ""
  const a = Buffer.from(expected), b = Buffer.from(provided)
  return a.length === b.length && timingSafeEqual(a,b)
}
