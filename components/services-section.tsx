import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

const areas = [
  { number: "01", title: "Amparos de Salud", description: "Defendemos tu derecho a recibir tratamientos, medicamentos y coberturas médicas negadas por obras sociales y prepagas.", href: "/amparos-de-salud" },
  { number: "02", title: "Sucesiones y Derecho Inmobiliario", description: "Asesoramiento de un abogado de sucesiones en cada etapa de la herencia, con claridad, profesionalismo y humanidad.", href: "/sucesiones-y-derecho-inmobiliario" },
  { number: "03", title: "Accidentes de Trabajo", description: "Reclamamos por tus derechos como trabajador ante la ART, tanto en sede administrativa (Comisión Médica) como judicial.", href: "/accidentes-de-trabajo" },
  { number: "04", title: "Otros Servicios", description: "Asesoramiento Integral", href: "/otros-servicios" },
]
const services = [
  { title: "Asesoramiento Integral", description: "Te guiamos en cada paso del proceso legal, explicándote tus derechos como paciente de forma clara y accesible." },
  { title: "Representación Legal", description: "Actuamos en tu nombre ante obras sociales, prepagas y en instancias judiciales para garantizar tu acceso a la salud." },
  { title: "Respuesta Inmediata", description: "Entendemos la urgencia de los casos de salud. Brindamos consultas personalizadas; acompañamiento y seguimiento constante" },
]
export function ServicesSection() {
  return <section id="servicios" className="practice-index section-wrap">
    <div className="section-intro">
      <div><p className="eyebrow">ÁREAS DE PRÁCTICA</p><h2>Nuestros Servicios</h2></div>
      <p>Soluciones legales especializadas para proteger tu derecho fundamental a la salud</p>
    </div>
    <div className="practice-index__list">{areas.map(area =>
      <Link className="practice-card" href={area.href} key={area.number}>
        <span className="practice-card__top"><span>{area.number}</span><ArrowUpRight size={22} /></span>
        <span className="practice-card__body"><strong>{area.title}</strong><span>{area.description}</span></span>
      </Link>
    )}</div>
    <details className="service-details">
      <summary>¿Cómo trabajamos?<span aria-hidden="true">+</span></summary>
      <div className="service-notes">{services.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.description}</p></div>)}</div>
    </details>
  </section>
}
