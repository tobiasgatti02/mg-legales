import { ArrowDown, ArrowUpRight } from "lucide-react"
import { WhatsAppLink } from "@/components/whatsapp-link"
import { SplitText } from "@/components/split-text"
import { Illustration, illustrations } from "@/components/illustration"
import { waLink } from "@/lib/content"

export function HeroSection() {
  return <section className="home-hero" aria-labelledby="home-heading">
    <div className="hero-frame section-wrap">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">Bahía Blanca · Tornquist · Provincia de Buenos Aires</p>
        <h1 id="home-heading" className="hero-title"><SplitText text="Asesoramiento y defensa jurídica integral con atención personalizada" /></h1>
        <h2 className="hero-sub">En Mazzarini &amp; Gatti acompañamos a particulares, trabajadores, familias <strong>y empresas</strong> en la resolución efectiva de conflictos legales, combinando rigor técnico, celeridad y trato directo con nuestros socios.</h2>
        <div className="cta-row hero-ctas">
          <a className="primary-link" href="#areas"><span>Elegí tu área de consulta</span><ArrowDown size={17} /></a>
          <WhatsAppLink className="ghost-link" href={waLink("Hola, quiero hacer una consulta al estudio")} target="_blank" rel="noopener noreferrer"><span>Escribinos por WhatsApp</span><ArrowUpRight size={17} /></WhatsAppLink>
        </div>
      </div>
      <Illustration art={illustrations.pluma} priority className="hero-illus" sizes="(max-width: 700px) 92vw, (max-width: 1440px) 48vw, 700px" />
    </div>
  </section>
}
