import { eventTypes, recordEvent, type EventType } from "@/lib/analytics"
import { sameOrigin } from "@/lib/blog-auth"

export const dynamic = "force-dynamic"
const bots = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|vercel-screenshot/i

/** Public beacon for page views and contact clicks. It accepts only a known
 *  event type, a site path and a short label, and ignores everything else. */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return new Response(null, { status: 403 })
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? new URL(request.url).host
  if (process.env.VERCEL_ENV !== "production" || !/^(www\.)?mglegales\.com$/i.test(host)) return new Response(null, { status: 204 })
  if (bots.test(request.headers.get("user-agent") ?? "")) return new Response(null, { status: 204 })
  let body: { type?: unknown; path?: unknown; target?: unknown; sid?: unknown; source?: unknown; medium?: unknown; campaign?: unknown; landing?: unknown }
  try { body = JSON.parse(await request.text()) } catch { return new Response(null, { status: 400 }) }
  if (!body || typeof body !== "object") return new Response(null, { status: 400 })
  const type = body.type as EventType
  const path = typeof body.path === "string" ? body.path.split(/[?#]/)[0].slice(0, 200) : ""
  if (!eventTypes.includes(type) || !path.startsWith("/") || path.startsWith("/admin") || path.startsWith("/api")) return new Response(null, { status: 400 })
  const target = typeof body.target === "string" ? body.target.slice(0, 80) : ""
  const sid = typeof body.sid === "string" && /^[a-z0-9]{8,32}$/.test(body.sid) ? body.sid : ""
  const attribution = (value: unknown) => typeof value === "string" && /^[\p{L}\p{N} ._+~-]{1,100}$/u.test(value) ? value : ""
  const landing = typeof body.landing === "string" && body.landing.startsWith("/") ? body.landing.split(/[?#]/)[0].slice(0, 200) : ""
  try { await recordEvent({ type, path, target, sid, source: attribution(body.source), medium: attribution(body.medium), campaign: attribution(body.campaign), landing }) } catch { return new Response(null, { status: 503 }) }
  return new Response(null, { status: 204 })
}
