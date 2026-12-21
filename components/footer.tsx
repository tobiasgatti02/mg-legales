import Link from "next/link"
import { ContactSection } from "@/components/contact-section"
import { practiceAreas } from "@/lib/content"

export function Footer() {
  // The site map and legal line live inside the closing screen, so the page
  // ends with the whole closing centered and nothing pushes it out of view.
  return <footer className="site-footer">
    <ContactSection id="datos-del-estudio" base={<>
      <nav className="footer-links" aria-label="Mapa del sitio">
        {practiceAreas.map(area => <Link key={area.href} href={area.href}>{area.label}</Link>)}
        <Link href="/blog">Blog jurídico</Link>
      </nav>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Mazzarini &amp; Gatti · Estudio jurídico</span>
        <span>Berutti 323, Bahía Blanca · 25 de Mayo 243, Tornquist</span>
        <Link href="/admin" rel="nofollow">Administración</Link>
      </div>
    </>}/>
  </footer>
}
