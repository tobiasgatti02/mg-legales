import type { Metadata } from "next"
import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DryPen } from "@/components/dry-pen"

export const metadata: Metadata = { title: "Página no encontrada | MG Legales", robots: { index: false, follow: true } }

export default function NotFound() {
  return <><Navbar /><main id="contenido" className="section-wrap not-found">
    <DryPen />
    <div className="not-found__copy">
      <p className="eyebrow">Error 404</p>
      <h1 className="hero-title">Esta página se quedó sin tinta.</h1>
      <p className="lead">La dirección no existe o cambió. Podés volver al inicio o elegir directamente tu área de consulta.</p>
      <div className="cta-row">
        <Link className="primary-link" href="/"><span>Volver al inicio</span><ArrowUpRight size={17} /></Link>
        <Link className="ghost-link" href="/#areas"><span>Ver áreas de práctica</span><ArrowDown size={17} /></Link>
      </div>
    </div>
  </main><Footer /></>
}
