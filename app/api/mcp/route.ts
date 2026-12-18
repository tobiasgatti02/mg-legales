import { blogAuthorized } from "@/lib/blog-auth"
import { handleMcp, methodNotAllowed } from "@/lib/mcp"

export const dynamic = "force-dynamic"

export async function POST(request: Request) {
  if (!blogAuthorized(request)) return new Response("Unauthorized", { status: 401, headers: { "WWW-Authenticate": "Bearer" } })
  return handleMcp(request)
}
export const GET = methodNotAllowed
