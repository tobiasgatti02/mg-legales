import type { CSSProperties } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { SplitText } from "@/components/split-text"
import { WhatsAppLink } from "@/components/whatsapp-link"
import { illustrations } from "@/components/illustration"
import { waLink } from "@/lib/content"

const areas = [
  { title: "Amparos de Salud", href: "/amparos-de-salud", art: illustrations.salud, cta: "Ver más sobre Amparos de Salud",
    description: "Reclamos urgentes ante obras sociales y prepagas por negativa o demora en medicamentos de alto costo, cirugías, prótesis, internación y prestaciones por discapacidad." },
  { title: "Sucesiones y Derecho Inmobiliario", href: "/sucesiones-y-derecho-inmobiliario", art: illustrations.sucesiones, cta: "Ver más sobre Sucesiones",
    description: "Tramitación integral de declaratorias de herederos, partición de bienes, inscripción de inmuebles, tracto abreviado y asesoramiento en operaciones inmobiliarias." },
  { title: "Accidentes de Trabajo, Enfermedades Profesionales y Despidos", href: "/accidentes-de-trabajo", art: illustrations.laboral, cta: "Ver más sobre Accidentes de Trabajo y Derecho Laboral",
    description: "Defensa del trabajador tanto en los casos de accidentes de trabajo y enfermedades profesionales, como así también para casos de despido." },
  { title: "Derecho de Familia", href: "/familia", art: illustrations.familia, cta: "Ver más sobre Familia",
    description: "Acompañamiento legal claro y reservado en divorcios, cuota alimentaria, régimen de comunicación, responsabilidad parental y acuerdos familiares." },
]

export function ServicesSection() {
  return <section id="areas" className="section-wrap areas" aria-labelledby="areas-title">
    <header className="section-head">
      <p className="eyebrow">Áreas de práctica</p>
      <h2 id="areas-title" className="reveal-words"><SplitText text="¿En qué podemos ayudarte hoy?" /></h2>
      <p className="section-sub">Seleccioná tu consulta para conocer cómo trabajamos y qué podés reclamar en cada rama.</p>
    </header>
    <div className="area-grid" data-stagger>
      {areas.map((area, index) =>
        <Link className="area-card" href={area.href} key={area.href} style={{ "--d": index } as CSSProperties}>
          <span className="area-card__art" aria-hidden="true"><Image src={area.art.src} alt="" width={area.art.width} height={area.art.height} sizes="(max-width: 700px) 80vw, 26vw" /></span>
          <small className="area-card__num">0{index + 1}</small>
          <h3>{area.title}</h3>
          <p>{area.description}</p>
          <span className="area-card__cta">{area.cta} <ArrowUpRight size={16} /></span>
        </Link>
      )}
    </div>
    <p className="areas-strip"><strong>¿Tu consulta corresponde a Derecho Civil, Laboral o Ejecutivo?</strong> <WhatsAppLink href={waLink("Hola, quiero consultar por un caso de Derecho Civil, Laboral o Ejecutivo")} target="_blank" rel="noopener noreferrer">Escribinos y evaluamos tu caso <ArrowUpRight size={14} /></WhatsAppLink></p>
  </section>
}
