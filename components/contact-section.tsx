import { ArrowUpRight, MapPin } from "lucide-react"

export function ContactSection() {
  return <section id="contacto" className="contact-panel section-wrap">
    <div><p className="eyebrow">CONTACTO</p><h2>Contactanos</h2><p>Estamos aquí para ayudarte.</p></div>
    <div className="contact-panel__main"><h3>Escribínos por WhatsApp</h3><p>Obtén una respuesta rápida a tu consulta. Estamos disponibles para ayudarte.</p><a className="primary-link" href="https://wa.me/5492916482826?text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20m%C3%A1s%20informaci%C3%B3n%20sobre%20sus%20servicios" target="_blank" rel="noopener noreferrer">Iniciá tu <b>Amparo de Salud</b><ArrowUpRight size={19} /></a><a className="contact-panel__phone" href="tel:+5492916482826">+54 9 291 648-2826</a></div>
    <div className="contact-panel__details"><div><span>Email</span><a href="mailto:estudiomglegales@gmail.com">estudiomglegales@gmail.com</a></div><div><span>Dirección</span><p><MapPin size={16} /> Berutti 323, Bahia Blanca</p><p><MapPin size={16} /> 25 de mayo 243, Tornquist</p></div></div>
  </section>
}
