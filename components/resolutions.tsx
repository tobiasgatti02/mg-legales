import type { CSSProperties } from "react"
import { ArrowUpRight } from "lucide-react"
import { SectionHead } from "@/components/practice-page"
import { WhatsAppLink } from "@/components/whatsapp-link"
import { resolutions } from "@/lib/amparo-resolutions"
import { waLink } from "@/lib/content"

export function Resolutions() {
  const consult = <WhatsAppLink className="ghost-link" href={waLink("Hola, quiero consultar por un caso similar a una de sus resoluciones de amparo de salud")} target="_blank" rel="noopener noreferrer"><span>Consultar por un caso similar</span><ArrowUpRight size={17} /></WhatsAppLink>
  return <section id="resoluciones" className="section-wrap resolutions" aria-labelledby="resoluciones-title">
    <div className="resolutions__head">
      <SectionHead eyebrow="Resoluciones judiciales" title="Casos reales que llevamos adelante" id="resoluciones-title" />
      {consult}
    </div>
    <ol className="resolution-list" data-stagger>
      {resolutions.map((item, index) =>
        <li key={item.reference} style={{ "--d": index % 4 } as CSSProperties}>
          <details className="resolution" open={index < 2}>
            <summary>
              <span className="resolution__num">{String(index + 1).padStart(2, "0")}</span>
              <span className="resolution__area">{item.area}</span>
              <span className="resolution__title">{item.title}</span>
              <span className="resolution__toggle" aria-hidden="true" />
            </summary>
            <dl>
              <div><dt>Qué planteó el estudio</dt><dd>{item.raised}</dd></div>
              <div><dt>Qué resolvió el tribunal</dt><dd>{item.resolved}</dd></div>
              <div className="resolution__ref"><dt>Referencia</dt><dd><cite>{item.reference}</cite></dd></div>
            </dl>
          </details>
        </li>
      )}
    </ol>
    <div className="resolutions__foot">{consult}</div>
  </section>
}
