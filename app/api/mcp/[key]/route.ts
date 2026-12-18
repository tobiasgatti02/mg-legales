import { connectorKeyMatches, handleMcp, methodNotAllowed } from "@/lib/mcp"

export const dynamic = "force-dynamic"

/** Connector URL for clients that only accept a URL (ChatGPT, claude.ai). */
export async function POST(request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params
  if (!connectorKeyMatches(key)) return new Response("Not found", { status: 404 })
  return handleMcp(request)
}
export const GET = methodNotAllowed
