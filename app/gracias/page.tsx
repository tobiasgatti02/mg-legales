import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppLink } from "@/components/whatsapp-link"

export const metadata: Metadata = {
  title: "Gracias por tu consulta | MG Legales",
  description: "Recibimos tu consulta. Te contactaremos a la brevedad.",
  robots: {index:false,follow:false,googleBot:{index:false,follow:false}},
}
export default function GraciasPage() {
  return <><Navbar/><main id="contenido" className="section-wrap thanks-page">
    <p className="eyebrow">Contacto</p><h1>Gracias por tu consulta.</h1>
    <p className="lead">Recibimos tu mensaje. Te contactaremos para analizar tu caso.</p>
    <div className="thanks-actions"><WhatsAppLink className="primary-link" href="https://wa.me/5492916482826" target="_blank" rel="noopener noreferrer">Escribinos por WhatsApp <ArrowUpRight size={18}/></WhatsAppLink><a className="text-link" href="tel:+5492916482826">Llamar al estudio ↗</a></div>
    <Link className="text-link" href="/">← Volver al inicio</Link>
  </main><Footer/></>
}
