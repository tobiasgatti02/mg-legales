import type { Metadata } from "next"
import { PracticePage } from "@/components/practice-page"
import { illustrations } from "@/components/illustration"

export const revalidate = 3600
export const metadata: Metadata = {
  title: "Otros Servicios Legales — MG Abogados Bahía Blanca",
  description: "Accidentes de trabajo, despidos, sucesiones y familia: asesoramiento legal integral en MG Legales, Bahía Blanca y Tornquist.",
  openGraph: {
    title: "Otros Servicios Legales — MG Abogados",
    description: "Accidentes de Trabajo, Sucesiones, Derecho Laboral y Familia. Abogados en Bahía Blanca.",
    url: "https://www.mglegales.com/otros-servicios",
  },
  alternates: { canonical: "https://www.mglegales.com/otros-servicios" },
}
export default function Page() {
  return <PracticePage path="/otros-servicios" area="Otros servicios" serviceName="Otros servicios legales" art={illustrations.otros}
    title="Otros servicios legales"
    description="Asesoramiento y representación legal en Bahía Blanca y Tornquist."
    intro="Hola, me gustaría consultar por sus servicios legales" formArea="Otro"
    groupsTitle="Cómo podemos ayudarte"
    groups={[
      { title: "Accidentes de trabajo y despidos", href: "/accidentes-de-trabajo", items: ["Rechazos de ART y determinación de incapacidad", "Despidos y diferencias salariales", "Trabajo no registrado"] },
      { title: "Sucesiones", href: "/sucesiones-y-derecho-inmobiliario", items: ["Declaratoria de herederos", "Administración de la herencia", "Acuerdos familiares y partición de bienes"] },
      { title: "Familia", href: "/familia", items: ["Cuotas alimentarias y régimen de comunicación", "Divorcios y responsabilidad parental", "Violencia familiar y homologaciones"] },
    ]} />
}
