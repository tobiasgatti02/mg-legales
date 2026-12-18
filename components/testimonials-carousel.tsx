"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

type Testimonial = {name:string;date:string;text:string}

export function TestimonialsCarousel({items}: {items:Testimonial[]}) {
  const [current,setCurrent] = useState(0)
  if (!items.length) return null
  const item = items[current]
  return <div className="testimonial-panel">
    <blockquote aria-live="polite" key={current}><p>“{item.text}”</p><footer><span>{item.name}</span><small>{item.date}</small></footer></blockquote>
    {items.length>1 && <div className="testimonial-controls"><span>{current+1} / {items.length}</span><div><button type="button" aria-label="Ver opinión anterior" onClick={()=>setCurrent(index=>(index-1+items.length)%items.length)}><ArrowLeft size={19} strokeWidth={1.4}/></button><button type="button" aria-label="Ver siguiente opinión" onClick={()=>setCurrent(index=>(index+1)%items.length)}><ArrowRight size={19} strokeWidth={1.4}/></button></div></div>}
  </div>
}
