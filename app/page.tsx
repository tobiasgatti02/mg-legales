import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { AboutSection, CommitmentSection, ProcessSection } from "@/components/about-section"
import { Testimonials } from "@/components/testimonials"
import { ContactPanel } from "@/components/contact-panel"
import { Footer } from "@/components/footer"
import { homeReviews } from "@/lib/content"
import { siteUrl, ogImage } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Abogados en Bahía Blanca y Tornquist | Mazzarini & Gatti",
  description: "Estudio jurídico en Bahía Blanca y Tornquist. Amparos de salud, accidentes de trabajo, despidos, familia, sucesiones, inmuebles y defensa de tránsito.",
  alternates: { canonical: siteUrl + "/" },
  openGraph: { images: [ogImage], title: "Abogados en Bahía Blanca y Tornquist | Mazzarini & Gatti", description: "Atención jurídica personalizada en amparos de salud, trabajo, familia, sucesiones, inmuebles y defensa de tránsito.", url: "/" },
}

export default function Home() {
  return <>
    <Navbar />
    <main id="contenido" className="home-page">
      <HeroSection />
      <ServicesSection />
      <CommitmentSection />
      <AboutSection />
      <ProcessSection />
      <Testimonials items={homeReviews} />
      <ContactPanel />
    </main>
    <Footer />
  </>
}
