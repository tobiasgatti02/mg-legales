import type { CSSProperties } from "react"
import type { Metadata } from "next"
import { PracticePage, SectionHead } from "@/components/practice-page"
import { illustrations } from "@/components/illustration"
import { waLink } from "@/lib/content"
import { ogImage, siteUrl } from "@/lib/seo"

const path = "/alcoholemias"
const intro = "Hola, necesito asesoramiento por una multa de alcoholemia o retención de licencia"
const consultation = { label: "Consultar por WhatsApp ahora", href: waLink(intro), whatsapp: true }

export const revalidate = 3600
export const metadata: Metadata = {
  title: "Abogados de Alcoholemias y Multas de Tránsito en Bahía Blanca | MG Legales",
  description: "Defensa por multas de alcoholemia y retención de licencia en Bahía Blanca, Tornquist, Punta Alta y Villarino. Revisamos el acta y presentamos tu descargo.",
  alternates: { canonical: siteUrl + path },
  openGraph: { title: "Defensa por alcoholemias en Bahía Blanca | MG Legales", description: "Asesoramiento ante multas de alcoholemia, retención de licencia e inhabilitación en Bahía Blanca y la zona.", url: siteUrl + path, type: "website", images: [ogImage] },
}

const steps = [
  { title: "Nos mandás el acta", text: "Sacale una foto clara a la boleta o acta de infracción y al ticket del alcoholímetro o drug test (si te lo dieron) por WhatsApp." },
  { title: "Revisamos tu caso", text: "Tomamos vista del expediente, evaluamos la viabilidad, los vicios formales del procedimiento y los plazos legales antes de que venza tu derecho a descargo." },
  { title: "Presentamos la defensa", text: "Redactamos e ingresamos el descargo o impugnación ante el Juzgado de Faltas correspondiente (municipal o provincial de la región), y las apelaciones posteriores si correspondieren." },
]

const faqs = [
  { question: "¿Qué hago si me hicieron una multa por alcoholemia en Bahía Blanca?", answer: "Conservá el acta de infracción y el ticket del alcoholímetro, si te lo entregaron. Consultanos cuanto antes para revisar el expediente, el procedimiento y el plazo para presentar tu descargo." },
  { question: "¿Puedo recuperar la licencia si me la retuvieron por alcoholemia?", answer: "Depende de la infracción y del estado del expediente. Evaluamos las alternativas de defensa y los pasos necesarios para recuperar el registro ante la autoridad competente." },
  { question: "¿Dónde atienden consultas por alcoholemia?", answer: "Atendemos estos casos exclusivamente en Bahía Blanca y la zona, incluyendo Tornquist, Coronel Rosales, Punta Alta y Villarino." },
]

export default function Page() {
  return <PracticePage
    path={path}
    area="Alcoholemias y defensa de tránsito"
    serviceName="Defensa de tránsito y alcoholemias"
    serviceLocations={["Bahía Blanca", "Tornquist", "Coronel Rosales / Punta Alta", "Villarino"]}
    art={illustrations.alcoholemia}
    heroLabel={<>Defensa de tránsito · <strong>Exclusivo Bahía Blanca y la zona</strong><br/>Tornquist, Coronel Rosales / Punta Alta, Villarino y localidades cercanas.</>}
    title="¿Te hicieron una multa por alcoholemia o te retuvieron el registro?"
    heroSubtitle="No dejes vencer los plazos ni pagues de más sin antes asesorarte sobre tu derecho de defensa."
    description="Revisamos el acta de infracción y todo el expediente administrativo, preparamos el descargo y te defendemos ante el Juzgado de Faltas y alzadas que correspondan, para poder conseguir la nulidad de la multa o bien reducir la sanción e inhabilitación."
    heroTrust="Atención directa por abogados locales · Respuesta en el día · Consultas urgentes · Bahía Blanca y alrededores."
    intro={intro}
    primary={consultation}
    groupsTitle="Cómo podemos ayudarte"
    groups={[{ title: "Defensa ante infracciones de tránsito", items: [
      { title: "¿Retención de licencia?", text: "Gestionamos la defensa y los pasos para que puedas recuperar tu carnet en el menor tiempo posible." },
      { title: "Análisis técnico del acta", text: "Verificamos si el alcoholímetro tenía la homologación y calibración vigente, y si el procedimiento cumplió con la ley." },
      { title: "Reducción de multa e inhabilitación", text: "Si no corresponde la nulidad total, buscamos atenuar el monto económico (UF) y el plazo de suspensión." },
    ] }]}
    faqs={faqs}
    closing={{ title: "No dejes vencer los plazos ni pagues de más sin revisar antes tu multa.", cta: consultation }}
  >
    <section className="section-wrap" aria-labelledby="transito-proceso">
      <SectionHead title="¿Cómo trabajamos?" id="transito-proceso" />
      <ol className="process-steps" data-stagger data-line>
        {steps.map((step, index) => <li key={step.title} style={{ "--d": index } as CSSProperties}>
          <span className="serif-num">{String(index + 1).padStart(2, "0")}</span>
          <h3>{step.title}</h3><p>{step.text}</p>
        </li>)}
      </ol>
    </section>
  </PracticePage>
}
