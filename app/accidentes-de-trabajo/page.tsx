import type { Metadata } from "next"
import { PracticePage } from "@/components/practice-page"
import { illustrations } from "@/components/illustration"
import { laborReviews, waLink } from "@/lib/content"
import { ogImage } from "@/lib/seo"

export const revalidate = 3600
export const metadata: Metadata = {
  title: "Abogados laborales en Bahía Blanca: ART y despidos | MG Legales",
  description: "Abogados laborales en Bahía Blanca. Accidentes de trabajo, reclamos a la ART, despidos, trabajo no registrado y diferencias salariales.",
  openGraph: { images: [ogImage],
    title: "Despidos, Accidentes de Trabajo y Enfermedades Profesionales | MG Legales",
    description: "Defendemos tus derechos como trabajador en Bahía Blanca y toda la zona: despidos, trabajo no registrado y reclamos a la ART.",
    type: "website",
    url: "https://www.mglegales.com/accidentes-de-trabajo",
  },
  keywords: ["abogado laboral bahia blanca", "despido sin causa", "despido indirecto", "trabajo en negro", "accidentes de trabajo", "ART bahia blanca", "enfermedades profesionales", "comision medica"],
  alternates: { canonical: "https://www.mglegales.com/accidentes-de-trabajo" },
}

const faqs = [
  {
    pregunta: "¿Qué hago si la ART me dio el alta pero sigo con dolor?",
    respuesta: "Si no estás de acuerdo con el alta médica, podés solicitar una evaluación ante la Comisión Médica. Conviene consultar pronto por los plazos y el trámite aplicable.",
  },
  {
    pregunta: "¿Puedo reclamar si mi accidente fue hace tiempo?",
    respuesta: "Sí, hay plazos legales para reclamar. Lo importante es consultar cuanto antes para evaluar tu caso y no perder derechos.",
  },
  {
    pregunta: "¿Qué es una enfermedad profesional?",
    respuesta: "Es una afección vinculada al trabajo. Si se reconoce como enfermedad profesional en el sistema de riesgos del trabajo, pueden corresponder prestaciones médicas e indemnización según el caso.",
  },
  {
    pregunta: "¿Te dijeron que no tenés incapacidad y no estás de acuerdo?",
    respuesta: "Es posible impugnar la determinación de incapacidad ante la SRT y reclamar lo que corresponde.",
  },
  {
    pregunta: "¿Necesitás volver al tratamiento y la ART se niega?",
    respuesta: "Se puede solicitar el reingreso al tratamiento cuando los síntomas persisten o se agravan.",
  },
  {
    pregunta: "¿Tenés una enfermedad relacionada con tu trabajo?",
    respuesta: "Podés consultar para evaluar el reconocimiento de la enfermedad y las prestaciones que correspondan.",
  },
  {
    pregunta: "¿La ART rechazó tu caso o demoró la atención?",
    respuesta: "Las demoras injustificadas y los rechazos pueden ser impugnados legalmente.",
  },
  {
    pregunta: "¿No sabés si tu caso es reclamable?",
    respuesta: "Una consulta inicial permite evaluar rápidamente si corresponde iniciar el trámite y cuál es el mejor camino.",
  }
]

const intro = "Hola, me interesa hacer una consulta laboral"

export default function Page() {
  return <PracticePage path="/accidentes-de-trabajo" area="Derecho laboral" serviceName="Accidentes de Trabajo, Enfermedades Profesionales y Despidos" art={illustrations.laboral}
    title="Despidos, Accidentes de Trabajo y Enfermedades Profesionales"
    description="Defendemos tus derechos como trabajador en Bahía Blanca y toda la zona. Asesoramiento claro y firme ante despidos, trabajo no registrado, diferencias salariales y reclamos por accidentes laborales o enfermedades profesionales ante Comisiones Médicas y la Justicia."
    intro={intro}
    primary={{ label: "Iniciá tu Consulta Laboral", href: "#contacto" }}
    secondary={{ label: "Escribinos por WhatsApp", href: waLink(intro), whatsapp: true }}
    selector={[
      { label: "Accidentes de Trabajo y Enfermedades Profesionales (ART)", href: "#art", detail: "Divergencia en el alta, determinación de incapacidad, reingreso al tratamiento, enfermedades laborales" },
      { label: "Despidos y Conflictos Laborales", href: "#despidos", detail: "Despido sin causa, despido con causa cuestionada, despido indirecto, trabajo en negro / mal registrado, intimaciones y liquidaciones" },
    ]}
    groups={[
      { id: "art", title: "Accidentes de Trabajo y Enfermedades Profesionales (ART)", items: [
        { title: "Divergencia en el alta", text: "Cuando la ART te da el alta pero vos no estás en condiciones de volver a trabajar." },
        { title: "Determinación de la incapacidad", text: "Reclamos por porcentaje de incapacidad mal otorgado o negado." },
        { title: "Reingreso al tratamiento", text: "Cuando necesitás continuar con el tratamiento y la ART te lo niega." },
        { title: "Enfermedades profesionales", text: "Patologías causadas por tu actividad laboral no reconocidas." },
        { title: "Rechazos de ART e indemnizaciones", text: "Revisamos los rechazos de cobertura y los reclamos indemnizatorios que correspondan a tu caso." },
      ] },
      { id: "despidos", title: "Despidos y Derecho Laboral General", items: [
        { title: "Despidos sin causa o con causa invocada", text: "Revisión de la liquidación final, antigüedad real, rubros indemnizatorios y defensa cuando te imputan una causa que no existió o no es suficiente." },
        { title: "Despido indirecto y falta de pago", text: "Cuando el empleador incumple gravemente (salarios atrasados, falta de dadores de trabajo, cambios abusivos en las condiciones laborales) y corresponde intimar y considerarse despedido." },
        { title: "Trabajo no registrado (\"en negro\") o mal registrado", text: "Reclamos cuando no estás dado de alta, figurás con menor categoría, jornada parcial o un sueldo inferior al real." },
        { title: "Diferencias salariales, horas extras y licencias", text: "Reclamación de haberes impagos, adicionales de convenio, aguinaldo, vacaciones o licencias médicas no respetadas." },
      ] },
    ]}
    faqs={faqs.map(({ pregunta, respuesta }) => ({ question: pregunta, answer: respuesta }))}
    testimonials={laborReviews} formArea="Accidentes de Trabajo / Laboral"
    extraField={{ name: "art", label: "Empleador o ART (si la conocés)" }} />
}
