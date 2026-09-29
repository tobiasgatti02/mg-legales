"use client"

import { usePathname } from "next/navigation"
import { MessageCircle } from "lucide-react"
import { trackConversion } from "@/lib/gtm"

export function WhatsAppFloat() {
  const pathname = usePathname()
  
  // Configuración según la página actual
  const isAccidentesPage = pathname === "/accidentes-de-trabajo"
  const isSucesionesPage = ["/sucesiones-y-derecho-inmobiliario", "/sucesiones", "/inmobiliario", "/derechos-posesorios", "/usucapion"].includes(pathname)
  const phoneNumber = "5492916482826"
  const message = encodeURIComponent(
    isAccidentesPage 
      ? "Hola, necesito consultar por un accidente de trabajo" 
      : isSucesionesPage
        ? "Hola, quiero consultar por sucesiones y derecho inmobiliario"
        : pathname === "/" || pathname === "/otros-servicios"
          ? "Hola, me gustaría obtener más información sobre sus servicios"
          : "Hola, necesito consultar por un amparo de salud"
  )
  const url = `https://wa.me/${phoneNumber}?text=${message}`

  const handleClick = () => {
    try {
      trackConversion('whatsapp_click', { location: window.location.pathname })
    } catch {
      // noop
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label="WhatsApp"
        className="flex items-center gap-3 px-4 py-3 bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline-block font-medium">Escribínos</span>
      </a>
    </div>
  )
}
