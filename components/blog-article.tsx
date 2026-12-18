/* eslint-disable @next/next/no-img-element */
import type { ArticleInput } from "@/lib/blog-model"
export function BlogBody({article, preview = false}: {article: ArticleInput; preview?: boolean}) {
  return <div className="article-body">{article.blocks.map((block,i) => {
    switch(block.type) {
      case "heading": return <h2 key={i}>{block.text}</h2>
      case "paragraph": return <p key={i}>{block.text}</p>
      case "quote": return <blockquote key={i}>{block.text}</blockquote>
      case "list": return <ul key={i}>{block.text.split("\n").filter(Boolean).map((line,j) => <li key={j}>{line}</li>)}</ul>
      case "link": return <p key={i}><a href={block.url} target="_blank" rel="noopener noreferrer">{block.text} ↗</a></p>
      case "image": return <figure key={i}><img src={!preview && block.src.startsWith("data:") ? `/blog/media/${article.slug}/${i}` : block.src} alt={block.alt} loading="lazy"/>{block.caption && <figcaption>{block.caption}</figcaption>}</figure>
    }
  })}</div>
}
