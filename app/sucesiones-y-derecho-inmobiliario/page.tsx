import type { Metadata } from "next"
import { PracticePage } from "@/components/practice-page"
import { illustrations } from "@/components/illustration"
import { estateReviews } from "@/lib/content"
import { ogImage } from "@/lib/seo"

export const revalidate = 3600
export const metadata: Metadata = {
  title: "Abogado de Sucesiones y Herencias en Bahía Blanca | MG Legales",
  description:
    "Abogado de derecho sucesorio en Bahía Blanca. Asesoramiento en herencias, declaratoria de herederos, división de bienes e inscripción de inmuebles.",
  openGraph: { images: [ogImage],
    title: "Abogado de Sucesiones y Herencias en Bahía Blanca | MG Legales",
    description:
      "Asesoramiento en derecho sucesorio, herencias e inmuebles en Bahía Blanca y toda la provincia de Buenos Aires.",
    type: "website",
    url: "https://www.mglegales.com/sucesiones-y-derecho-inmobiliario",
  },
  alternates: {
    canonical: "https://www.mglegales.com/sucesiones-y-derecho-inmobiliario",
  },
}

const serviciosSucesiones = [
  "Sucesiones simples y complejas",
  "Declaratoria de herederos",
  "Inscripción de inmuebles",
  "Ventas por tracto abreviado",
  "División de bienes",
  "Acuerdos entre herederos",
  "Administración de bienes",
  "Regularización de propiedades heredadas",
]

const serviciosInmobiliarios = [
  "Usucapión (prescripción adquisitiva)",
  "Conflictos por posesión",
  "Problemas en compraventa de inmuebles",
  "Negociación y renegociación de contratos",
  "Boletos de compraventa y estudio de título",
  "Desalojos y usurpaciones",
  "Cobros de alquileres adeudados",
  "Asistencia legal en mediaciones",
]

const preguntasFrecuentes = [
  {
    question: "¿Qué documentación básica se necesita?",
    answer:
      "Se requiere la partida de defunción original, el DNI de los herederos, actas que acrediten el vínculo (libreta o certificado de matrimonio, actas de nacimiento) y los títulos de propiedad o escrituras de los bienes.",
  },
  {
    question: "¿Qué pasa si un heredero no quiere iniciar el trámite o no está de acuerdo?",
    answer:
      "No es necesario que todos los herederos firmen para iniciar el proceso. Cualquier heredero puede presentarse por su cuenta y el juez notificará a los demás para que se presenten a ejercer sus derechos.",
  },
  {
    question: "¿Quiénes pueden iniciar el juicio sucesorio?",
    answer:
      "El cónyuge, los herederos y legatarios; el albacea; los acreedores de la persona fallecida y los acreedores de quienes heredan; y todos los que tengan en la sucesión algún derecho declarado por ley.",
  },
  {
    question: "¿Dónde se realiza el trámite?",
    answer:
      "En general, es competente el juez del último domicilio de la persona fallecida (art. 2336 del Código Civil y Comercial). Si hay bienes en el extranjero o situaciones especiales, corresponde evaluar la jurisdicción.",
  },
  {
    question: "¿Qué es el tracto abreviado?",
    answer:
      "Permite transferir un inmueble hereditario directamente al comprador sin inscribirlo primero a nombre de los herederos, cuando se reúnen los requisitos del artículo 16 de la Ley 17.801.",
  },
  {
    question: "¿Qué es la Declaratoria de Herederos?",
    answer:
      "Es la resolución judicial que reconoce a quienes acreditan su derecho hereditario en una sucesión intestada.",
  },
  {
    question: "¿Qué ocurre si hay bienes en distintas jurisdicciones?",
    answer:
      'El proceso suele tramitar en el último domicilio del causante. Si hay inmuebles en otra provincia, puede ser necesario gestionar comunicaciones judiciales y cumplir los requisitos registrales de esa jurisdicción.',
  },
]

export default function Page() {
  return <PracticePage path="/sucesiones-y-derecho-inmobiliario" area="Sucesiones e inmuebles" serviceName="Sucesiones y Derecho Inmobiliario" art={illustrations.sucesiones}
    title="Sucesiones y derecho inmobiliario"
    description={"Abogados de sucesiones y derecho inmobiliario en Bahía Blanca, Tornquist y la zona. Asesoramiento integral en sucesiones, planificación patrimonial, herencias, división de bienes.\n\nAsimismo, asesoramos e intervenimos de inicio a fin en negociaciones, reclamos judiciales y extrajudiciales de carácter inmobiliario."}
    intro="Hola, me interesa consultar sobre Sucesiones y Derecho Inmobiliario" formArea="Sucesiones"
    groupsTitle="Cómo podemos ayudarte"
    groups={[{ title: "Sucesiones y herencias", items: serviciosSucesiones }, { title: "Derecho inmobiliario", items: serviciosInmobiliarios }]}
    faqs={preguntasFrecuentes} testimonials={estateReviews} />
}
