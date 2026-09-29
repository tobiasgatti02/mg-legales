import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { AboutSection } from "@/components/about-section"
import { FAQSection } from "@/components/faq-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export const metadata: Metadata = { alternates: { canonical: "https://www.mglegales.com/" } }

export default function Home() {
  return <main className="home-page"><Navbar /><HeroSection /><ServicesSection /><AboutSection /><FAQSection /><ContactSection /><Footer /></main>
}
