import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export function HeroSection() {
  return <section className="home-hero" aria-labelledby="home-heading">
    <div className="home-hero__inner section-wrap">
      <div className="home-hero__copy">
        <p className="eyebrow"><span className="eyebrow__line" /> Defensa del derecho a la salud</p>
        <h1 id="home-heading">Defensa del derecho a la Salud</h1>
        <p className="home-hero__lead">Abogados especializados en Amparos de Salud en <b>Bahía Blanca y toda la Provincia de Buenos Aires</b>. Protegemos tus derechos ante obras sociales y prepagas con profesionalismo, dedicación y resultados comprobados.</p>
        <Link className="primary-link" href="/amparos-de-salud"><span>Iniciá tu <b>Amparo de Salud</b></span><ArrowUpRight size={19} /></Link>
        <span className="hero-location">BAHÍA BLANCA · TORNQUIST · PROVINCIA DE BUENOS AIRES</span>
      </div>
      <div className="home-hero__visual">
        <div className="home-hero__image"><Image src="/salud.jpg" alt="Estetoscopio sobre documentación médica" fill priority sizes="(max-width: 800px) 100vw, 42vw" /></div>
      </div>
    </div>
  </section>
}
