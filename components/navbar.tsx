"use client"
import { practiceAreas } from "@/lib/content"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react"
import { WhatsAppLink } from "@/components/whatsapp-link"
import { BrandMark } from "@/components/brand-mark"
import { waLink } from "@/lib/content"


const links = [
  { href: "/#estudio", label: "El estudio" },
  { href: "/#como-trabajamos", label: "Cómo trabajamos" },
  { href: "/blog", label: "Blog" },
  { href: "/#contacto", label: "Contacto" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [areasOpen, setAreasOpen] = useState(false)
  const areasRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const inArea = practiceAreas.some(area => area.href === pathname)

  useEffect(() => { setOpen(false); setAreasOpen(false) }, [pathname])
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); setAreasOpen(false) } }
    const outside = (event: PointerEvent) => { if (!areasRef.current?.contains(event.target as Node)) setAreasOpen(false) }
    window.addEventListener("keydown", close)
    window.addEventListener("pointerdown", outside)
    return () => { window.removeEventListener("keydown", close); window.removeEventListener("pointerdown", outside) }
  }, [])

  return (
    <header className="site-header">
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <div className="site-header__inner">
        <Link href="/" className="brand brand-draw" aria-label="Mazzarini & Gatti, inicio">
          <span className="brand__mark"><BrandMark /></span>
          <span className="brand__name">Mazzarini & Gatti<small>ESTUDIO JURÍDICO</small></span>
        </Link>
        <nav className="site-nav" aria-label="Navegación principal">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined}><span className="nav-label">Inicio</span></Link>
          <div className="nav-areas" ref={areasRef} data-open={areasOpen || undefined} onMouseEnter={() => setAreasOpen(true)} onMouseLeave={() => setAreasOpen(false)}>
            <button type="button" aria-expanded={areasOpen} aria-controls="areas-menu" onClick={() => setAreasOpen(value => !value)} data-current={inArea || undefined}>
              <span className="nav-label">Áreas de práctica</span><ChevronDown size={14} strokeWidth={1.5} />
            </button>
            <div id="areas-menu" className="nav-areas__menu" role="list">
              {practiceAreas.map((area, index) =>
                <Link role="listitem" key={area.href} href={area.href} aria-current={pathname === area.href ? "page" : undefined} tabIndex={areasOpen ? undefined : -1}>
                  <small>0{index + 1}</small><span>{area.label}</span><ArrowUpRight size={15} strokeWidth={1.4} />
                </Link>
              )}
            </div>
          </div>
          {links.map(link => <Link key={link.href} href={link.href} aria-current={(link.href === "/blog" && pathname.startsWith("/blog")) ? "page" : undefined}><span className="nav-label">{link.label}</span></Link>)}
        </nav>
        <WhatsAppLink className="header-cta" href={waLink("Hola, quiero hacer una consulta al estudio")} target="_blank" rel="noopener noreferrer"><span>Consultanos</span><ArrowUpRight size={15} /></WhatsAppLink>
        <button className="menu-toggle" type="button" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X size={23} /> : <Menu size={23} />}</button>
      </div>
      {open && <nav id="mobile-nav" className="mobile-nav" aria-label="Navegación móvil">
        <Link href="/"><span className="nav-label">Inicio</span><ArrowUpRight size={17} /></Link>
        <p className="mobile-nav__group">Áreas de práctica</p>
        {practiceAreas.map(area => <Link key={area.href} href={area.href} className="mobile-nav__sub"><span className="nav-label">{area.label}</span><ArrowUpRight size={17} /></Link>)}
        {links.map(link => <Link key={link.href} href={link.href}><span className="nav-label">{link.label}</span><ArrowUpRight size={17} /></Link>)}
        <WhatsAppLink className="primary-link" href={waLink("Hola, quiero hacer una consulta al estudio")} target="_blank" rel="noopener noreferrer"><span>Consultanos</span><ArrowUpRight size={17} /></WhatsAppLink>
      </nav>}
    </header>
  )
}
