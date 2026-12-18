import type React from "react"
import Link from "next/link"
import { WhatsAppLink } from "@/components/whatsapp-link"
import { ArrowUpRight } from "lucide-react"
import { FooterZoom } from "@/components/footer-zoom"
import { BrandMark } from "@/components/brand-mark"

export function ContactSection({id="contacto", base}: {id?: string; base?: React.ReactNode}) {
  const contacts = <div className="footer-contacts">
        <div><WhatsAppLink className="footer-contact__action" href="https://wa.me/5492916482826" target="_blank" rel="noopener noreferrer">Escribinos por WhatsApp <ArrowUpRight size={17}/></WhatsAppLink><a href="tel:+5492916482826">+54 9 291 648-2826</a></div>
        <div><a href="mailto:estudiomglegales@gmail.com">estudiomglegales@gmail.com</a></div>
        <div><a href="https://www.google.com/maps?q=-38.7245635,-62.2670839" target="_blank" rel="noopener noreferrer">Berutti 323, Bahía Blanca <ArrowUpRight size={14}/></a><p>25 de Mayo 243, Tornquist</p></div>
      </div>
  return <section id={id} className="footer-contact section-wrap" aria-label="Contacto del estudio">
    <FooterZoom eyebrow={<p className="eyebrow">Mazzarini &amp; Gatti · Estudio jurídico</p>} after={contacts} base={base}>
      <Link className="footer-wordmark brand-draw" href="/" aria-label="MG Legales, inicio"><BrandMark dot={false}/><span>Legales.</span></Link>
    </FooterZoom>
  </section>
}
