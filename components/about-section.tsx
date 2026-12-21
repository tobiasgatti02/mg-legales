import type { CSSProperties } from "react"
import { SplitText } from "@/components/split-text"
import { TeamPortrait } from "@/components/team-portrait"

const commitments = [
  { title: "Atención directa por los socios", text: "Tu caso es analizado y llevado adelante personalmente por los Dres. Agustín Mazzarini y Agustín Gatti, sin intermediarios." },
  { title: "Estrategia clara desde la primera consulta", text: "Evaluamos la viabilidad real de cada reclamo, la documentación necesaria y los pasos a seguir antes de iniciar cualquier trámite." },
  { title: "Presencia regional y gestión digital", text: "Atención presencial en nuestras oficinas de Bahía Blanca y Tornquist, con seguimiento ágil para toda la Provincia de Buenos Aires." },
]

const steps = [
  { title: "Consulta y diagnóstico", text: "Escuchamos tu situación, revisamos la documentación disponible y te indicamos las alternativas legales concretas." },
  { title: "Estrategia y gestión extrajudicial", text: "Redactamos intimaciones, cartas documento o presentaciones administrativas para buscar una solución rápida." },
  { title: "Representación judicial", text: "Si no hay respuesta favorable, iniciamos y seguimos la acción judicial hasta obtener una resolución efectiva." },
]

export function CommitmentSection() {
  return <section className="section-wrap commitment" aria-labelledby="compromiso-title">
    <header className="section-head">
      <p className="eyebrow">Nuestro compromiso</p>
      <h2 id="compromiso-title" className="reveal-words"><SplitText text="Un estudio jurídico cercano, ágil y orientado a resultados" /></h2>
    </header>
    <ol className="commitment-grid" data-stagger>
      {commitments.map((item, index) => <li key={item.title} style={{ "--d": index } as CSSProperties}><span className="serif-num">{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}
    </ol>
  </section>
}

export function AboutSection() {
  return <section id="estudio" className="section-wrap team-section" aria-labelledby="estudio-title">
    <div id="nosotros" className="team-copy">
      <p className="eyebrow">El estudio</p>
      <h2 id="estudio-title" className="reveal-words"><SplitText text="Dres. Agustín Mazzarini y Agustín Gatti" /></h2>
      <p className="lead">Somos un estudio jurídico con sede en Bahía Blanca y Tornquist dedicado a brindar soluciones legales concretas en el fuero federal y provincial. Trabajamos con un enfoque práctico y humano, priorizando respuestas rápidas en situaciones urgentes y transparencia en cada etapa del proceso.</p>
      <ul className="badges">
        <li>Matrícula Provincial y Federal</li>
        <li>Atención en Bahía Blanca, Tornquist y zona</li>
        <li>Consultas presenciales y virtuales</li>
      </ul>
    </div>
    <TeamPortrait />
  </section>
}

export function ProcessSection() {
  return <section id="como-trabajamos" className="section-wrap process" aria-labelledby="proceso-title">
    <header className="section-head">
      <p className="eyebrow">Proceso general en 3 pasos</p>
      <h2 id="proceso-title" className="reveal-words"><SplitText text="Cómo trabajamos" /></h2>
    </header>
    <ol className="process-steps" data-stagger data-line>
      {steps.map((step, index) => <li key={step.title} style={{ "--d": index } as CSSProperties}><span className="serif-num">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}
    </ol>
  </section>
}
