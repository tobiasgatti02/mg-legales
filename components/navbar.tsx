"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ArrowUpRight } from "lucide-react"

const links = [
  { href: "/amparos-de-salud", label: "Amparos de Salud" },
  { href: "/sucesiones-y-derecho-inmobiliario", label: "Sucesiones y Derecho Inmobiliario" },
  { href: "/accidentes-de-trabajo", label: "Accidentes de Trabajo" },
  { href: "/otros-servicios", label: "Otros Servicios" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="Mazzarini & Gatti, inicio">
          <span className="brand__mark">MG<span className="brand__dot">.</span></span>
          <span className="brand__name">Mazzarini & Gatti<small>ESTUDIO JURÍDICO</small></span>
        </Link>
        <nav className="site-nav" aria-label="Navegación principal">
          {links.map(link => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>)}
        </nav>
        <a className="header-cta" href="https://wa.me/5492916482826" target="_blank" rel="noopener noreferrer">Contactanos <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" type="button" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X size={23} /> : <Menu size={23} />}</button>
      </div>
      {open && <nav id="mobile-nav" className="mobile-nav" aria-label="Navegación móvil">
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={17} /></Link>)}
        <a href="https://wa.me/5492916482826" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Contactanos <ArrowUpRight size={17} /></a>
      </nav>}
    </header>
  )
}
