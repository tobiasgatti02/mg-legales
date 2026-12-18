import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { AboutSection, CommitmentSection, ProcessSection } from "@/components/about-section"
import { Testimonials } from "@/components/testimonials"
import { ContactPanel } from "@/components/contact-panel"
import { Footer } from "@/components/footer"
import { homeReviews } from "@/lib/content"
import { siteUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Estudio Jurídico en Bahía Blanca y Tornquist | Mazzarini & Gatti",
  description: "Abogados en Bahía Blanca y Tornquist. Amparos de salud, sucesiones y derecho inmobiliario, accidentes de trabajo y despidos, y derecho de familia. Atención directa con los socios.",
  alternates: { canonical: siteUrl + "/" },
  openGraph: { title: "Estudio Jurídico en Bahía Blanca y Tornquist | Mazzarini & Gatti", url: siteUrl + "/" },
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
