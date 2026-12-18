"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { IllustrationSource } from "@/components/illustration"

export type Area = { title: string; href: string; art: IllustrationSource; cta: string; description: string }

/** Practice areas as an editorial index. A pinned stage on the left shows the
 *  area being read; it follows the row nearest the middle of the screen while
 *  scrolling, and the row under the pointer or keyboard focus. */
export function AreaIndex({ areas }: { areas: Area[] }) {
  const [active, setActive] = useState(0)
  const rows = useRef<(HTMLLIElement | null)[]>([])
  const pointer = useRef(false)

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(entries => {
      if (pointer.current) return
      const visible = entries.filter(entry => entry.isIntersecting)
      if (visible.length) setActive(Number((visible[0].target as HTMLElement).dataset.index))
    }, { rootMargin: "-45% 0px -45% 0px" })
    rows.current.forEach(row => row && observer.observe(row))
    return () => observer.disconnect()
  }, [])

  const total = String(areas.length).padStart(2, "0")
  return <div className="area-index" onPointerLeave={() => { pointer.current = false }}>
    <div className="area-index__stage" aria-hidden="true">
      <div className="area-index__art">
        {areas.map((area, index) => <Image key={area.href} src={area.art.src} alt="" width={area.art.width} height={area.art.height}
          sizes="(max-width: 900px) 0px, 38vw" data-active={index === active || undefined} />)}
      </div>
      <p className="area-index__count"><span key={active}>{String(active + 1).padStart(2, "0")}</span> / {total}</p>
    </div>
    <ol className="area-index__list">
      {areas.map((area, index) => <li key={area.href} ref={element => { rows.current[index] = element }} data-index={index}
        data-active={index === active || undefined}
        onPointerEnter={() => { pointer.current = true; setActive(index) }}>
        <Link href={area.href} className="area-index__row" onFocus={() => setActive(index)}>
          <span className="area-index__num">{String(index + 1).padStart(2, "0")}</span>
          <span className="area-index__body">
            <span className="area-index__title">{area.title}</span>
            <span className="area-index__text">{area.description}</span>
            <span className="area-index__cta">{area.cta} <ArrowUpRight size={16} /></span>
          </span>
          <span className="area-index__thumb" aria-hidden="true"><Image src={area.art.src} alt="" width={area.art.width} height={area.art.height} sizes="(max-width: 900px) 34vw, 0px" /></span>
        </Link>
      </li>)}
    </ol>
  </div>
}
