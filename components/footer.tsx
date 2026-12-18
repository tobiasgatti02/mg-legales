import Link from "next/link"
import { ContactSection } from "@/components/contact-section"
import { practiceAreas } from "@/lib/content"

export function Footer() {
  return <footer className="site-footer">
    <ContactSection id="datos-del-estudio"/>
    <nav className="footer-links section-wrap" aria-label="Mapa del sitio">
      {practiceAreas.map(area => <Link key={area.href} href={area.href}>{area.label}</Link>)}
      <Link href="/blog">Blog jurídico</Link>
    </nav>
    <div className="site-footer__bottom section-wrap">
      <span>© {new Date().getFullYear()} Mazzarini &amp; Gatti · Estudio jurídico</span>
      <span>Berutti 323, Bahía Blanca · 25 de Mayo 243, Tornquist</span>
      <Link href="/admin">Administración</Link>
    </div>
  </footer>
}
