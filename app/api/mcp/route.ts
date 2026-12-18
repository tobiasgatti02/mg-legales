import { blogAuthorized } from "@/lib/blog-auth"
import { listArticles,getArticle,saveArticle,deleteArticle } from "@/lib/blog-store"
export const dynamic = "force-dynamic"
const string = {type:"string"}
const slug = {type:"object",properties:{slug:string},required:["slug"]}
const article = {type:"object",properties:{
  slug:string,title:string,excerpt:string,author:string,category:string,seoTitle:string,seoDescription:string,
  relatedService:{type:"string",enum:["","/amparos-de-salud","/accidentes-de-trabajo","/sucesiones-y-derecho-inmobiliario","/otros-servicios"]},
  status:{type:"string",enum:["draft","published"]},
  blocks:{type:"array",items:{oneOf:[
    {type:"object",properties:{type:{enum:["paragraph","heading","quote","list"]},text:string},required:["type","text"]},
    {type:"object",properties:{type:{const:"image"},src:string,alt:string,caption:string},required:["type","src","alt","caption"]},
    {type:"object",properties:{type:{const:"link"},text:string,url:string},required:["type","text","url"]}
  ]}}
},required:["slug","title","excerpt","author","category","seoTitle","seoDescription","relatedService","status","blocks"]}
const tools = [
  {name:"list_articles",description:"Listar artículos y borradores.",inputSchema:{type:"object",properties:{}}},
  {name:"get_article",description:"Leer un artículo por su slug.",inputSchema:slug},
  {name:"save_article",description:"Crear o actualizar un artículo completo. Usar draft para guardar borradores y originalSlug para actualizar.",inputSchema:{type:"object",properties:{article,originalSlug:string},required:["article"]}},
  {name:"publish_article",description:"Publicar un borrador existente.",inputSchema:slug},
  {name:"unpublish_article",description:"Retirar un artículo publicado y dejarlo como borrador.",inputSchema:slug},
  {name:"delete_article",description:"Eliminar un artículo.",inputSchema:slug},
]
export async function POST(request:Request) {
  if (!blogAuthorized(request)) return new Response("Unauthorized",{status:401,headers:{"WWW-Authenticate":"Bearer"}})
  let body
  try {body=await request.json()} catch {return Response.json({jsonrpc:"2.0",id:null,error:{code:-32700,message:"Parse error"}})}
  if (!body || typeof body !== "object" || Array.isArray(body)) return Response.json({jsonrpc:"2.0",id:null,error:{code:-32600,message:"Invalid request"}})
  const {id,method,params} = body
  const result=(data:unknown)=>Response.json({jsonrpc:"2.0",id,result:data})
  const fail=(code:number,message:string)=>Response.json({jsonrpc:"2.0",id:id??null,error:{code,message}})
  if (body.jsonrpc!=="2.0" || typeof method!=="string") return fail(-32600,"Invalid request")
  if (method==="initialize") return result({protocolVersion:["2025-03-26","2025-06-18","2025-11-25"].includes(params?.protocolVersion)?params.protocolVersion:"2025-11-25",capabilities:{tools:{}},serverInfo:{name:"mg-legales-blog",version:"0.1.0"}})
  if (method.startsWith("notifications/")) return new Response(null,{status:202})
  if (method==="ping") return result({})
  if (method==="tools/list") return result({tools})
  if (method!=="tools/call") return fail(-32601,"Method not found")
  const args=params?.arguments || {}
  try {
    let data:unknown
    switch(params?.name){
      case "list_articles": data=(await listArticles()).map(({slug,title,status,category,updatedAt})=>({slug,title,status,category,updatedAt}));break
      case "get_article": {data=await getArticle(args.slug);if(!data) throw new Error("Artículo no encontrado.");break}
      case "save_article": data=await saveArticle(args.article,args.originalSlug);break
      case "publish_article":
      case "unpublish_article": {const existing=await getArticle(args.slug);if(!existing) throw new Error("Artículo no encontrado.");data=await saveArticle({...existing,status:params.name==="publish_article"?"published":"draft"},args.slug);break}
      case "delete_article": await deleteArticle(args.slug);data={deleted:true};break
      default:return fail(-32602,"Unknown tool")
    }
    return result({content:[{type:"text",text:JSON.stringify(data)}]})
  } catch(error){return result({isError:true,content:[{type:"text",text:(error as Error).message}]})}
}
export function GET(){return new Response(null,{status:405,headers:{Allow:"POST"}})}
