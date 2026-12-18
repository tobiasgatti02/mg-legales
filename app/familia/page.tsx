import type { CSSProperties, ReactNode } from "react"
import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { PracticePage, CtaLink, SectionHead } from "@/components/practice-page"
import { WhatsAppLink } from "@/components/whatsapp-link"
import { illustrations } from "@/components/illustration"
import { contact, familyReviews, waLink } from "@/lib/content"
import { siteUrl, ogImage } from "@/lib/seo"

export const revalidate = 3600
export const metadata: Metadata = {
  title: "Abogados de Familia en Bahía Blanca y Tornquist | MG Legales",
  description: "Abogados de familia en Bahía Blanca, Tornquist y la zona. Cuota alimentaria, cuidado y comunicación con tus hijos, divorcios, separaciones y violencia familiar.",
  keywords: ["abogado de familia bahia blanca", "cuota alimentaria bahia blanca", "abogado familia tornquist", "regimen de comunicacion", "divorcio bahia blanca", "violencia familiar abogado"],
  alternates: { canonical: siteUrl + "/familia" },
  openGraph: { images: [ogImage], title: "Abogados de Familia en Bahía Blanca y Tornquist | MG Legales", description: "Abogados de Familia en Bahía Blanca, Tornquist y la zona.", url: siteUrl + "/familia", type: "website" },
}

const phone = contact.familyWhatsapp
const ask = (topic: string) => waLink(`Hola, quiero consultar por ${topic}`, phone)

function Consult({ topic, label }: { topic: string; label: string }) {
  return <WhatsAppLink className="ghost-link" href={ask(topic)} target="_blank" rel="noopener noreferrer"><span>{label}</span><ArrowUpRight size={17} /></WhatsAppLink>
}

function Topic({ id, title, question, children }: { id: string; title: string; question: string; children: ReactNode }) {
  return <section id={id} className="section-wrap topic" aria-labelledby={`${id}-title`}>
    <SectionHead title={title} id={`${id}-title`} />
    <div className="topic__body">
      <h3 className="topic__question">{question}</h3>
      {children}
    </div>
  </section>
}

const cases = [
  { title: "Retención de la licencia de conducir", text: <>La persona obligada a pagar no abonaba la cuota y trabajaba en negro, por lo que no había un sueldo registrado para embargar. Pedimos que se le retuviera la licencia de conducir que utilizaba para trabajar. <strong>Después de la retención empezó a pagar y sigue cumpliendo.</strong></> },
  { title: "Prohibición de salir del país", text: <>La persona obligada a pagar trabajaba en negro y había reservado y pagado todo un viaje al exterior con la tarjeta de su nueva pareja. Pedimos que se le prohibiera salir del país y el juzgado ordenó la medida <strong>diez días antes del viaje</strong>. Con la partida tan cerca y todo ya pago, <strong>canceló las cuotas atrasadas, pagó la del mes en curso y adelantó un mes más</strong>.</> },
  { title: "Prohibición de ingresar y permanecer en bares, pubs y boliches", text: <>Ante el incumplimiento reiterado, pedimos que se le prohibiera ingresar y permanecer, como asistente o consumidor, en boliches, discotecas, bares, pubs y otros establecimientos del partido de Tornquist que vendan bebidas alcohólicas para consumir en el lugar. El juzgado concedió la medida hasta que se regularizara la deuda y ordenó comunicarla a la Municipalidad y a la Policía para controlar su cumplimiento. <strong>Fue la primera vez que se concedió una medida de este tipo en el partido de Tornquist.</strong></> },
]

const protection = [
  { title: "Adopción", text: "Asesoramiento en procesos de adopción." },
  { title: "Cambio de nombre o apellido", text: "Asesoramiento para solicitar el cambio de nombre o apellido y revisar la documentación necesaria." },
  { title: "Guardas y tutela", text: "Orientación para familiares y otras personas que ya están al cuidado de un niño, niña o adolescente y necesitan formalizar esa situación." },
  { title: "Capacidad jurídica, apoyos y curatela", text: "Te orientamos cuando un familiar necesita asistencia para tomar decisiones o realizar determinados actos, como administrar sus bienes." },
  { title: "Filiación y paternidad", text: "Te asesoramos en reclamos de filiación y cuestiones vinculadas al reconocimiento." },
]

export default function Page() {
  const intro = "Hola, quiero consultar por un tema de derecho de familia"
  return <PracticePage path="/familia" area="Derecho de familia" serviceName="Derecho de Familia" art={illustrations.familia}
    title="Abogados de Familia en Bahía Blanca, Tornquist y la zona"
    description="Te asesoramos en reclamos de cuota alimentaria, acuerdos sobre el cuidado y la comunicación con tus hijos, separaciones, divorcios y situaciones de violencia familiar."
    intro={intro} phone={phone} phoneLabel={`${contact.familyPhoneLabel} (Dr. Mazzarini)`} phoneHref={contact.familyPhoneHref}
    formArea="Familia" contactTitle="Coordiná una consulta"
    selector={[
      { label: "Fijar o actualizar la cuota alimentaria", href: "#cuota" },
      { label: "Trabaja en negro y no cumple con los pagos", href: "#falta-de-pago" },
      { label: "Cuidado y comunicación", href: "#cuidado" },
      { label: "Divorcio y separación", href: "#divorcio" },
      { label: "Violencia familiar", href: "#violencia" },
    ]}
    testimonials={familyReviews}>

    <Topic id="cuota" title="Fijar o actualizar la cuota" question="¿Necesitás pedir una cuota alimentaria o revisar el monto actual?">
      <p>Te ayudamos a pedir una cuota por primera vez o a revisar la que ya está fijada si cambiaron las necesidades de tus hijos o la situación económica familiar.</p>
      <Consult topic="una cuota alimentaria" label="Consultar por alimentos" />
    </Topic>

    <section id="falta-de-pago" className="section-wrap topic topic--cases" aria-labelledby="falta-de-pago-title">
      <SectionHead title="¿Tu expareja trabaja en negro y pensás que no podés reclamar lo que te debe?" id="falta-de-pago-title" />
      <div className="topic__body">
        <p>Si la cuota ya está fijada y la otra persona dejó de pagar o paga de menos, revisamos cuánto se adeuda y qué medidas podemos pedir para que cumpla. Estos son tres casos en los que intervenimos:</p>
        <ol className="case-list" data-stagger>
          {cases.map((item, index) => <li key={item.title} style={{ "--d": index } as CSSProperties}><span className="serif-num">{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}
        </ol>
        <Consult topic="falta de pago de la cuota alimentaria" label="Consultar por falta de pago" />
      </div>
    </section>

    <Topic id="cuidado" title="Cuidado y comunicación con tus hijos" question="¿Necesitás organizar el cuidado de tus hijos o el acuerdo dejó de funcionar?">
      <p>Te ayudamos a definir con quién viven tus hijos, cómo se distribuyen los días de cuidado y cuándo se encuentran con cada progenitor. Si ya hay un acuerdo o una resolución, evaluamos cómo pedir que se cumpla o cómo modificarlo según las necesidades de tus hijos.</p>
      <p><strong>Viajes al exterior.</strong> Si querés viajar con tus hijos y hay un desacuerdo sobre la autorización, te asesoramos sobre cómo resolverlo.</p>
      <Consult topic="el cuidado y la comunicación con mis hijos" label="Consultar por cuidado y comunicación" />
    </Topic>

    <Topic id="divorcio" title="Divorcio y separación" question="¿Te estás separando y hay un desacuerdo por la casa o los bienes?">
      <p>Te asesoramos en el trámite de divorcio y revisamos qué opciones tenés si hay un conflicto por quién usa la vivienda familiar o cómo dividir los bienes.</p>
      <p><strong>Separación después de convivir.</strong> Si convivían sin estar casados, revisamos qué opciones tenés si hay un desacuerdo sobre quién se queda en la vivienda o qué pasa con los bienes que adquirieron durante la convivencia.</p>
    </Topic>

    <Topic id="violencia" title="Violencia familiar" question="¿Necesitás pedir protección o se está incumpliendo una medida?">
      <p>Te asesoramos para solicitar medidas de protección y evaluar qué pasos dar si ya hay una medida judicial que se está incumpliendo.</p>
    </Topic>

    <section id="proteccion" className="section-wrap topic" aria-labelledby="proteccion-title">
      <SectionHead title="Adopción, identidad y protección familiar" id="proteccion-title" />
      <ul className="defs topic__body" data-stagger>
        {protection.map((item, index) => <li key={item.title} style={{ "--d": index } as CSSProperties}><strong>{item.title}.</strong><p>{item.text}</p></li>)}
      </ul>
    </section>

    <section id="quienes" className="section-wrap topic" aria-labelledby="quienes-title">
      <SectionHead title="Quiénes te atienden" id="quienes-title" />
      <div className="topic__body">
        <p className="lead">Somos Agustín Mazzarini y Agustín Gatti. En la primera consulta escuchamos qué está pasando, revisamos los acuerdos o resoluciones que ya tengas y te explicamos qué pasos podés dar.</p>
        <p><strong>Oficinas en Bahía Blanca y Tornquist. Atendemos en ambas ciudades y la zona.</strong></p>
        <div className="cta-row">
          <CtaLink cta={{ label: "Oficina Bahía Blanca · Berutti 323", href: contact.maps, external: true }} variant="ghost" />
          <CtaLink cta={{ label: "Oficina Tornquist · 25 de Mayo 243", href: contact.mapsTornquist, external: true }} variant="ghost" />
        </div>
      </div>
    </section>
  </PracticePage>
}
