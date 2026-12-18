import { ArrowUpRight } from "lucide-react"
import { SplitText } from "@/components/split-text"
import { WhatsAppLink } from "@/components/whatsapp-link"
import { ConsultForm } from "@/components/consult-form"
import { contact, waLink } from "@/lib/content"

type Props = {
  title?: string
  subtitle?: string
  intro?: string
  area?: string
  phone?: string
  phoneLabel?: string
  phoneHref?: string
  phoneNote?: string
  extraField?: { name: string; label: string; required?: boolean }
}

export function ContactPanel({
  title = "Iniciá tu consulta con nuestro equipo",
  subtitle = "Contanos brevemente tu caso y te respondemos a la brevedad.",
  intro = "Hola, quiero hacer una consulta al estudio", area, extraField,
  phone = contact.whatsapp, phoneLabel = contact.phoneLabel, phoneHref = contact.phoneHref, phoneNote,
}: Props) {
  return <section id="contacto" className="section-wrap contact-block" aria-labelledby="contacto-title">
    <div className="contact-block__info">
      <p className="eyebrow">Contacto y sedes</p>
      <h2 id="contacto-title" className="reveal-words"><SplitText text={title} /></h2>
      <p className="section-sub">{subtitle}</p>
      <dl className="channels">
        <div><dt>WhatsApp</dt><dd><WhatsAppLink href={waLink(intro, phone)} target="_blank" rel="noopener noreferrer">{phoneLabel} <ArrowUpRight size={14} /></WhatsAppLink>{phoneNote && <small>{phoneNote}</small>}</dd></div>
        <div><dt>Teléfono</dt><dd><a href={phoneHref}>Llamar al estudio <ArrowUpRight size={14} /></a></dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
        <div><dt>Oficina Bahía Blanca</dt><dd><a href={contact.maps} target="_blank" rel="noopener noreferrer">Berutti 323, Bahía Blanca <ArrowUpRight size={14} /></a></dd></div>
        <div><dt>Oficina Tornquist</dt><dd><a href={contact.mapsTornquist} target="_blank" rel="noopener noreferrer">25 de Mayo 243, Tornquist <ArrowUpRight size={14} /></a></dd></div>
      </dl>
    </div>
    <ConsultForm intro={intro} area={area} phone={phone} extraField={extraField} />
  </section>
}
