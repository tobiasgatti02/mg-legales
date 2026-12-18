"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Plus, X, ArrowUp, ArrowDown } from "lucide-react"
import { BrandMark } from "./brand-mark"
import { BlogBody } from "./blog-article"
import { type Article, type ArticleInput, type Block, serviceNames, slugify } from "@/lib/blog-model"

const empty = (): ArticleInput => ({slug:"",title:"",excerpt:"",author:"",category:"",seoTitle:"",seoDescription:"",relatedService:"",status:"draft",blocks:[]})
const blockLabels = {paragraph:"Párrafo",heading:"Subtítulo",quote:"Cita",list:"Lista",image:"Imagen con epígrafe",link:"Enlace"}
function newBlock(type: Block["type"]): Block {
  if (type === "image") return {type,src:"",alt:"",caption:""}
  if (type === "link") return {type,text:"",url:""}
  return {type,text:""}
}
export function BlogAdmin() {
  const [articles,setArticles] = useState<Article[]>([])
  const [article,setArticle] = useState<ArticleInput>(empty)
  const [originalSlug,setOriginalSlug] = useState("")
  const [token,setToken] = useState("")
  const [locked,setLocked] = useState(false)
  const [loading,setLoading] = useState(true)
  const [notice,setNotice] = useState("")
  const [preview,setPreview] = useState(false)
  const [busy,setBusy] = useState(false)
  const [slugEdited,setSlugEdited] = useState(false)
  async function request(method: string, body?: unknown, credential = token) {
    const response = await fetch("/api/blog",{method,headers:{"Content-Type":"application/json",...(credential ? {Authorization:`Bearer ${credential}`}:{})},...(body ? {body:JSON.stringify(body)} : {})})
    if (response.status === 413) throw new Error("El artículo es demasiado grande. Reducí el peso de las imágenes o usá un enlace de imagen.")
    const result = await response.json()
    if (response.status===401) setLocked(true)
    if (!response.ok) throw new Error(result.error || "No se pudo completar la operación.")
    return result
  }
  async function load(credential: string) {
    try {const result = await request("GET",undefined,credential);setArticles(result.articles);setLocked(false);setNotice("");sessionStorage.setItem("mg-blog-token",credential)}
    catch(error) {setNotice(String((error as Error).message))}
    finally {setLoading(false)}
  }
  useEffect(()=>{const saved = sessionStorage.getItem("mg-blog-token") || "";setToken(saved);void load(saved)},[])
  function logout() {
    sessionStorage.removeItem("mg-blog-token")
    setToken("");setArticles([]);setArticle(empty());setOriginalSlug("");setLocked(true);setNotice("")
  }
  function choose(item?: Article) {
    setArticle(item || empty());setOriginalSlug(item?.slug || "");setSlugEdited(!!item);setNotice("");setPreview(false)
  }
  function change<K extends keyof ArticleInput>(key:K,value:ArticleInput[K]) {setArticle(current=>({...current,[key]:value}))}
  function updateBlock(index:number,value:Block) {setArticle(current=>({...current,blocks:current.blocks.map((block,i)=>i===index?value:block)}))}
  function move(index:number,direction:number) {
    const blocks = [...article.blocks];const next=index+direction
    if(next<0 || next>=blocks.length) return
    ;[blocks[index],blocks[next]]=[blocks[next],blocks[index]]
    change("blocks",blocks)
  }
  async function upload(index:number,file?:File) {
    if(!file) return
    if(!["image/png","image/jpeg","image/webp","image/gif"].includes(file.type) || file.size>2_800_000) {setNotice("Elegí una imagen PNG, JPG, WebP o GIF de hasta 2,8 MB.");return}
    const reader=new FileReader()
    reader.onload=()=>setArticle(current=>({...current,blocks:current.blocks.map((block,i)=>i===index && block.type==="image"?{...block,src:String(reader.result)}:block)}))
    reader.readAsDataURL(file)
  }
  async function save(status: ArticleInput["status"]) {
    setBusy(true);setNotice("")
    try {
      const payload = {article:{...article,status},originalSlug:originalSlug || undefined}
      if (new Blob([JSON.stringify(payload)]).size > 4_000_000) throw new Error("El artículo supera los 4 MB. Reducí el peso de las imágenes o utilizá enlaces de imagen.")
      const result = await request("POST",payload)
      setArticle(result.article);setOriginalSlug(result.article.slug);setSlugEdited(true)
      const data = await request("GET")
      setArticles(data.articles);setNotice(status==="published"?"Artículo publicado.":"Borrador guardado.")
    } catch(error){setNotice((error as Error).message)}
    finally{setBusy(false)}
  }
  async function remove() {
    if(!originalSlug || !window.confirm("¿Eliminar este artículo?")) return
    setBusy(true)
    try {await request("DELETE",{slug:originalSlug});setArticles(current=>current.filter(item=>item.slug!==originalSlug));choose();setNotice("Artículo eliminado.")}
    catch(error){setNotice((error as Error).message)}finally{setBusy(false)}
  }
  if(loading) return <main className="admin-login"><p>Cargando…</p></main>
  if(locked) return <main className="admin-login"><Link href="/" className="brand__mark brand-draw" aria-label="MG Legales, inicio"><BrandMark/></Link><h1>Acceso al estudio.</h1><p>Ingresá la clave de administración.</p><form onSubmit={event=>{event.preventDefault();void load(token)}}><input type="password" value={token} onChange={event=>setToken(event.target.value)} required aria-label="Clave de administración"/><button className="primary-link">Ingresar <ArrowUpRight size={18}/></button></form><p role="status">{notice}</p></main>
  return <main className="admin-shell"><header className="admin-bar"><Link href="/" className="brand brand-draw" aria-label="MG Legales, inicio"><span className="brand__mark"><BrandMark/></span><span className="brand__name">Administración<small>BLOG JURÍDICO</small></span></Link><div className="admin-bar-actions"><Link href="/blog" className="text-link">Ver blog <ArrowUpRight size={15}/></Link>{token && <button className="secondary-button" onClick={logout}>Cerrar sesión</button>}</div></header>
    <div className="admin-layout"><aside className="admin-sidebar"><div className="admin-sidebar__title"><h2>Artículos</h2></div><button className="primary-link" onClick={()=>choose()}>Nuevo artículo <Plus size={17}/></button><div className="admin-list">{articles.map(item=><button key={item.slug} className={originalSlug===item.slug?"selected":""} onClick={()=>choose(item)}><span>{item.title}</span><small>{item.status==="published"?"Publicado":"Borrador"}</small></button>)}</div></aside>
    <div className="editor"><div className="editor-top"><div><p className="eyebrow">{originalSlug ? article.status==="published"?"Publicado":"Borrador" : "Nuevo artículo"}</p><h1>{preview?"Vista previa":"Editor de artículos"}</h1></div><button className="secondary-button" onClick={()=>setPreview(!preview)}>{preview?"Editar":"Vista previa"}</button></div>
    {preview ? <div className="editor-preview"><p className="eyebrow">{article.category}</p><h2>{article.title || "Título del artículo"}</h2><p className="lead">{article.excerpt}</p><p className="article-meta">{article.author}</p><BlogBody article={article} preview/></div> : <>
      <label>Título<input className="editor-title" value={article.title} onChange={event=>setArticle(current=>({...current,title:event.target.value,slug:slugEdited?current.slug:slugify(event.target.value)}))} placeholder="Título del artículo"/></label>
      <label>Bajada / resumen<textarea rows={2} value={article.excerpt} onChange={event=>change("excerpt",event.target.value)} placeholder="Una breve introducción al tema."/></label>
      <div className="editor-grid"><label>Autor<input value={article.author} onChange={event=>change("author",event.target.value)} placeholder="Nombre del autor"/></label><label>Categoría<input value={article.category} onChange={event=>change("category",event.target.value)} placeholder="Ej. Salud"/></label></div>
      <label>Servicio relacionado<select value={article.relatedService} onChange={event=>change("relatedService",event.target.value as ArticleInput["relatedService"])}><option value="">Elegir servicio</option>{Object.entries(serviceNames).map(([key,value])=><option key={key} value={key}>{value}</option>)}</select></label>
      <div className="editor-section"><h2>Contenido</h2>{article.blocks.map((block,index)=><div className="editor-block" key={index}><div className="block-head"><span>{blockLabels[block.type]}</span><div><button aria-label="Subir bloque" onClick={()=>move(index,-1)}><ArrowUp size={16}/></button><button aria-label="Bajar bloque" onClick={()=>move(index,1)}><ArrowDown size={16}/></button><button aria-label="Eliminar bloque" onClick={()=>change("blocks",article.blocks.filter((_,i)=>i!==index))}><X size={17}/></button></div></div>
      {block.type==="image"?<><label>Subir imagen<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={event=>void upload(index,event.target.files?.[0])}/></label><label>URL de imagen<input value={block.src.startsWith("data:")?"":block.src} placeholder={block.src.startsWith("data:")?"Imagen cargada":"https://…"} onChange={event=>updateBlock(index,{...block,src:event.target.value})}/></label><label>Texto alternativo<input value={block.alt} onChange={event=>updateBlock(index,{...block,alt:event.target.value})}/></label><label>Epígrafe<input value={block.caption} onChange={event=>updateBlock(index,{...block,caption:event.target.value})}/></label></>:block.type==="link"?<><label>Texto del enlace<input value={block.text} onChange={event=>updateBlock(index,{...block,text:event.target.value})}/></label><label>URL<input type="url" value={block.url} onChange={event=>updateBlock(index,{...block,url:event.target.value})}/></label></>:<textarea aria-label={blockLabels[block.type]} value={block.text} rows={block.type==="heading"?1:4} placeholder={block.type==="list"?"Un elemento por línea":"Escribí aquí…"} onChange={event=>updateBlock(index,{...block,text:event.target.value})}/>}</div>)}
      <div className="block-options">{Object.entries(blockLabels).map(([key,label])=><button key={key} className="secondary-button" onClick={()=>change("blocks",[...article.blocks,newBlock(key as Block["type"])])}><Plus size={15}/>{label}</button>)}</div></div>
      <div className="editor-section"><h2>SEO y búsqueda</h2><label>URL del artículo<input value={article.slug} disabled={!!originalSlug} onChange={event=>{setSlugEdited(true);change("slug",slugify(event.target.value))}}/></label><label>Título SEO<input value={article.seoTitle} onChange={event=>change("seoTitle",event.target.value)} placeholder={article.title || "Título para buscadores"}/><small>{article.seoTitle.length} caracteres</small></label><label>Descripción SEO<textarea rows={2} value={article.seoDescription} onChange={event=>change("seoDescription",event.target.value)} placeholder={article.excerpt || "Descripción para buscadores"}/><small>{article.seoDescription.length} caracteres</small></label><div className="seo-preview"><p className="eyebrow">Vista de búsqueda</p><small>mglegales.com / blog / {article.slug || "articulo"}</small><h3>{article.seoTitle || article.title || "Título del artículo"}{!article.seoTitle && article.title ? " | MG Legales" : ""}</h3><p>{article.seoDescription || article.excerpt || "Descripción del artículo."}</p></div></div></>}
      <div className="editor-actions"><button className="secondary-button" disabled={busy} onClick={()=>void save("draft")}>{article.status==="published"?"Volver a borrador":"Guardar borrador"}</button><button className="primary-link" disabled={busy} onClick={()=>void save("published")}>{article.status==="published"?"Actualizar":"Publicar"} <ArrowUpRight size={18}/></button>{originalSlug && <button className="delete-button" disabled={busy} onClick={()=>void remove()}>Eliminar</button>}</div><p className="admin-notice" role="status">{notice}</p>{article.status==="published" && originalSlug && <Link className="text-link" href={`/blog/${originalSlug}`}>Ver artículo publicado ↗</Link>}
    </div></div></main>
}
