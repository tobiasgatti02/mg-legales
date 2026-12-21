import type { Metadata } from "next"
import { PracticePage } from "@/components/practice-page"
import { FAQSection } from "@/components/faq-section"
import { Resolutions } from "@/components/resolutions"
import { illustrations } from "@/components/illustration"
import { healthReviews, waLink } from "@/lib/content"
import { ogImage } from "@/lib/seo"

export const revalidate = 3600
export const metadata: Metadata = {
  title: "Abogado de Amparos de Salud en Bahía Blanca | MG Legales",
  description: "Abogado de amparos de salud en Bahía Blanca. Reclamos a obras sociales y prepagas por medicamentos, tratamientos y otras coberturas médicas.",
  openGraph: { images: [ogImage],
    title: "Abogado de Amparos de Salud en Bahía Blanca | MG Legales",
    description: "Recursos de amparo y reclamos a obras sociales y prepagas para defender tu derecho a la salud.",
    type: "website",
    url: "https://www.mglegales.com/amparos-de-salud",
  },
  keywords: [
    "amparos de salud",
    "amparo de salud bahia blanca",
    "abogados amparos bahia blanca",
    "amparo medicamentos",
    "obras sociales negadas",
    "abogado derecho a la salud bahia blanca",
    "reclamos obras sociales y prepagas bahia blanca",
    "amparo IOSFA PAMI bahia blanca",
    "medida cautelar cobertura medica",
  ],
  alternates: {
    canonical: "https://www.mglegales.com/amparos-de-salud",
  },
  robots: {
    index: true,
    follow: true,
  },
}

const casos = [
  "Medicamentos de alto costo negados",
  "Tratamientos médicos rechazados",
  "Cirugías no autorizadas",
  "Estudios diagnósticos denegados",
  "Terapias y rehabilitación",
  "Prótesis y dispositivos médicos",
  "Aumento ilegal de prepagas",
  "Prestaciones para adultos mayores y discapacidad",
  "Prestaciones fuera del PMO",
  "Tratamientos de fertilización",
]

export default function Page() {
  return <PracticePage path="/amparos-de-salud" area="Amparos de salud" serviceName="Amparos de Salud" art={illustrations.salud}
    title="Amparos de salud"
    description="¿Tu obra social o prepaga te negó una cobertura médica? Realizamos Amparos de Salud en Bahía Blanca y toda la Provincia de Buenos Aires. Contamos con matrícula provincial y federal. Atención presencial y online 100% personalizada."
    intro="Hola, me interesa consultar sobre un Amparo de Salud"
    primary={{ label: "Consulta urgente por WhatsApp", href: waLink("Hola, necesito una consulta urgente por un Amparo de Salud"), whatsapp: true }}
    groups={[{ title: "Reclamos a obras sociales y prepagas", items: casos }]}
    faq={<FAQSection includeGuide />} testimonials={healthReviews}
    extraField={{ name: "obraSocial", label: "Obra social / prepaga", required: true }}>
    <Resolutions />
  </PracticePage>
}
