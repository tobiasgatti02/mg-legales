"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { MessageCircle } from "lucide-react"
import { WhatsAppLink } from "@/components/whatsapp-link"

export function WhatsAppFloat() {
  const pathname = usePathname()
  const [closing, setClosing] = useState(false)
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("#contacto, .footer-contacts, main .cta-row"))
    if (!targets.length || !("IntersectionObserver" in window)) return
    const visible = new Set<Element>()
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target))
      setClosing(visible.size > 0)
    }, {rootMargin:"0px 0px -15% 0px",threshold:0.05})
    targets.forEach(target => observer.observe(target))
    return () => observer.disconnect()
  }, [pathname])
  
  const isFamily = pathname === "/familia"
  const phoneNumber = isFamily ? "5492915041220" : "5492916482826"
  const messages: Record<string, string> = {
    "/accidentes-de-trabajo": "Hola, me interesa hacer una consulta laboral",
    "/amparos-de-salud": "Hola, necesito consultar por un amparo de salud",
    "/alcoholemias": "Hola, necesito asesoramiento por una multa de alcoholemia o retención de licencia",
    "/familia": "Hola, quiero consultar por un tema de derecho de familia",
    "/sucesiones-y-derecho-inmobiliario": "Hola, quiero consultar por sucesiones y derecho inmobiliario",
    "/sucesiones": "Hola, quiero consultar por sucesiones y derecho inmobiliario",
  }
  const message = encodeURIComponent(messages[pathname] ?? "Hola, me gustaría obtener más información sobre sus servicios")
  if (pathname.startsWith("/admin")) return null
  const url = `https://wa.me/${phoneNumber}?text=${message}`

  return (
    <aside aria-label="Contacto rápido por WhatsApp" className={`floating-contact${closing ? " floating-contact--hidden" : ""}`} inert={closing}>
      <WhatsAppLink
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribinos por WhatsApp"
        tabIndex={closing ? -1 : undefined}
        className="floating-contact__link"
      >
        <MessageCircle size={19} strokeWidth={1.6} />
        <span>Escribinos</span>
      </WhatsAppLink>
    </aside>
  )
}
