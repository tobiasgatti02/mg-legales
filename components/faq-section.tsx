import { SectionHead } from "@/components/practice-page"
import { faqSchema, jsonLd } from "@/lib/seo"
import { AmparoGuideQuestions } from "@/components/amparo-guide-questions"
const faqs = [
  {
    question: "¿Qué es un amparo de salud?",
    answer:
      "Es una vía judicial para proteger el derecho a la salud cuando una obra social, prepaga o el Estado niega o demora una prestación esencial. El artículo 43 de la Constitución Nacional establece la acción de amparo cuando no existe otra vía judicial más idónea.",
  },
  {
    question: "¿Quién puede iniciar un amparo?",
    answer:
      "Quien sufre la negativa o demora puede consultar por esta vía. En ciertos casos puede actuar un representante legal. La procedencia depende de las circunstancias.",
  },
  {
    question: "¿Qué documentación necesitás para empezar?",
    answer:
      "DNI, credencial de la cobertura, prescripción médica, historia clínica y certificado de discapacidad si corresponde. También conviene conservar la negativa o constancia del reclamo.",
  },
  {
    question: "¿Qué prestaciones pueden lograrse con un amparo de salud?",
    answer:
      "Según el caso, puede reclamarse por cirugías, estudios, medicamentos oncológicos, prótesis, acompañantes terapéuticos, atención domiciliaria, rehabilitación, traslados e internaciones.",
  },
  {
    question: "¿Qué pasa si la obra social ya me negó por escrito la cobertura?",
    answer:
      "La negativa y la prescripción médica son elementos importantes para evaluar la presentación del amparo.",
  },
]

export function FAQSection({ includeGuide = false }: { includeGuide?: boolean }) {
  return <section id="preguntas" className="section-wrap split-section" aria-labelledby="faq-title">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(faqs)) }} />
    <SectionHead eyebrow="Preguntas y respuestas" title="Preguntas frecuentes" id="faq-title" />
    <div className="faq-list">{faqs.map(faq => <details key={faq.question} className="faq-item"><summary className="faq-question">{faq.question}</summary><div className="faq-answer">{faq.answer}{faq.question === "¿Qué es un amparo de salud?" && <a className="source-inline" href="https://www.argentina.gob.ar/normativa/nacional/ley-24467-804/texto" target="_blank" rel="noopener noreferrer">Constitución Nacional · art. 43 ↗</a>}</div></details>)}{includeGuide && <AmparoGuideQuestions className="practice-guide" />}</div>
  </section>
}
