import { getArticle } from "@/lib/blog-store"
export const dynamic = "force-dynamic"
export async function GET(_: Request, {params}: {params: Promise<{slug: string; index:string}>}) {
  const {slug,index} = await params
  const article = await getArticle(slug)
  const block = article?.blocks[Number(index)]
  if (article?.status !== "published" || block?.type !== "image") return new Response(null,{status:404})
  const match = /^data:(image\/(?:png|jpeg|webp|gif));base64,(.+)$/.exec(block.src)
  if (!match) return new Response(null,{status:404})
  return new Response(Buffer.from(match[2],"base64"),{headers:{"Content-Type":match[1],"Cache-Control":"no-cache","X-Content-Type-Options":"nosniff"}})
}
