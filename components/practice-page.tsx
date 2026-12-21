import type { CSSProperties, ReactNode } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppLink } from "@/components/whatsapp-link"
import { Testimonials } from "@/components/testimonials"
import { ContactPanel } from "@/components/contact-panel"
import { SplitText } from "@/components/split-text"
import { Illustration, type IllustrationSource } from "@/components/illustration"
import { BlogIndex } from "@/components/blog-index"
import { breadcrumbs, faqSchema, jsonLd, serviceSchema } from "@/lib/seo"
import { legalSources } from "@/lib/legal-sources"
import { publishedArticles } from "@/lib/blog-store"
import { contact, waLink, type Testimonial } from "@/lib/content"

export type Question = { question: string; answer: string }
export type GroupItem = string | { title: string; text: string }
export type Group = { title: string; items: GroupItem[]; href?: string; id?: string; note?: string }
export type Cta = { label: string; href: string; whatsapp?: boolean; external?: boolean }

type Props = {
  path: string
  area: string
  serviceName: string
  title: string
  description: string
  art: IllustrationSource
  intro: string
  primary?: Cta
  secondary?: Cta
  selector?: { label: string; href: string; detail?: string }[]
  groups?: Group[]
  groupsTitle?: string
  children?: ReactNode
  faq?: ReactNode
  faqs?: Question[]
  testimonials?: Testimonial[]
  formArea?: string
  extraField?: { name: string; label: string; required?: boolean }
  phone?: string
  phoneLabel?: string
  phoneHref?: string
  phoneNote?: string
  contactTitle?: string
  heroLabel?: ReactNode
  heroSubtitle?: string
  heroTrust?: string
  closing?: { title: string; cta: Cta }
  serviceLocations?: string[]
}

export function CtaLink({ cta, variant }: { cta: Cta; variant: "primary" | "ghost" }) {
  const className = variant === "primary" ? "primary-link" : "ghost-link"
  const icon = <ArrowUpRight size={17} />
  if (cta.whatsapp) return <WhatsAppLink className={className} href={cta.href} target="_blank" rel="noopener noreferrer"><span>{cta.label}</span>{icon}</WhatsAppLink>
  return <a className={className} href={cta.href} {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}><span>{cta.label}</span>{icon}</a>
}

export function Questions({ items }: { items: Question[] }) {
  return <div className="faq-list">{items.map(item => <details className="faq-item" key={item.question}><summary className="faq-question">{item.question}</summary><div className="faq-answer">{item.answer}</div></details>)}</div>
}

export function SectionHead({ eyebrow, title, sub, id }: { eyebrow?: string; title: string; sub?: string; id?: string }) {
  return <header className="section-head">
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2 id={id} className="reveal-words"><SplitText text={title} /></h2>
    {sub && <p className="section-sub">{sub}</p>}
  </header>
}

export async function PracticePage(props: Props) {
  const { path, area, serviceName, title, description, art, intro, selector, groups, groupsTitle = "Casos que tratamos", children, faq, faqs, testimonials, formArea, extraField } = props
  const phone = props.phone ?? contact.whatsapp
  const primary = props.primary ?? { label: "Consultar por WhatsApp", href: waLink(intro, phone), whatsapp: true }
  const secondary = props.secondary ?? { label: "Llamar al estudio", href: props.phoneHref ?? contact.phoneHref }
  const sources = legalSources[path] ?? []
  const articles = (await publishedArticles(path)).slice(0, 3)
  const graph = [serviceSchema({ path, name: serviceName, description, locations: props.serviceLocations }), breadcrumbs([{ name: "Inicio", path: "/" }, { name: area, path }]), ...(faqs?.length ? [faqSchema(faqs)] : [])]

  return <>
    <Navbar />
    <main id="contenido">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />
      <section className="section-wrap service-hero" aria-labelledby="page-title">
        <div className="service-hero__copy">
          <nav className="breadcrumb" aria-label="Ruta de navegación"><Link href="/">Inicio</Link><span aria-hidden="true">/</span><span>{area}</span></nav>
          {props.heroLabel && <p className="eyebrow traffic-label">{props.heroLabel}</p>}
          <h1 id="page-title" className="hero-title"><SplitText text={title} /></h1>
          {props.heroSubtitle && <p className="traffic-subtitle entrance-copy">{props.heroSubtitle}</p>}
          <div className="service-description entrance-copy">{description.split("\n\n").map(paragraph => <p className="lead" key={paragraph}>{paragraph}</p>)}</div>
          <div className="cta-row entrance-copy"><CtaLink cta={primary} variant="primary" /><CtaLink cta={secondary} variant="ghost" /></div>
          {props.heroTrust && <p className="traffic-trust">{props.heroTrust}</p>}
        </div>
        <Illustration art={art} priority className="service-illus" sizes="(max-width: 700px) 92vw, 44vw" />
      </section>

      {selector && <nav className="selector section-wrap" aria-label="¿Qué necesitás resolver?">
        <p className="eyebrow">¿Qué necesitás resolver?</p>
        <div className="selector__list" data-stagger>
          {selector.map((item, index) => <a key={item.href} href={item.href} style={{ "--d": index } as CSSProperties}><span>{item.label}</span>{item.detail && <small>{item.detail}</small>}<ArrowUpRight size={16} /></a>)}
        </div>
      </nav>}

      {groups && <section className="section-wrap service-groups" aria-labelledby="casos-title">
        <SectionHead eyebrow="Servicios" title={groupsTitle} id="casos-title" />
        <div className="service-groups__list">{groups.map(group =>
          <div className="service-group" id={group.id} key={group.title}>
            <h3>{group.href ? <Link href={group.href}>{group.title} <ArrowUpRight size={18} /></Link> : group.title}</h3>
            {group.note && <p className="muted">{group.note}</p>}
            <ul className={typeof group.items[0] === "string" ? "chips" : "defs"} data-stagger>
              {group.items.map((item, index) => typeof item === "string"
                ? <li key={item} style={{ "--d": index } as CSSProperties}>{item}</li>
                : <li key={item.title} style={{ "--d": index } as CSSProperties}><strong>{item.title}</strong><p>{item.text}</p></li>)}
            </ul>
          </div>)}
        </div>
      </section>}

      {children}
      {faq}
      {faqs && <section id="preguntas" className="section-wrap split-section" aria-labelledby="faq-title"><SectionHead eyebrow="Preguntas y respuestas" title="Preguntas frecuentes" id="faq-title" /><Questions items={faqs} /></section>}
      {testimonials && <Testimonials items={testimonials} />}
      {sources.length > 0 && <div className="section-wrap legal-sources"><details><summary>Fuentes y normativa aplicable</summary><ul>{sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a></li>)}</ul></details><p className="editorial-note">Información general del estudio Mazzarini &amp; Gatti. Cada consulta requiere una evaluación particular.</p></div>}
      {articles.length > 0 && <section className="section-wrap split-section related-articles"><SectionHead eyebrow="Blog jurídico" title="Guías relacionadas" /><BlogIndex articles={articles} /></section>}
      {props.closing ? <section id="contacto" className="section-wrap traffic-closing"><h2>{props.closing.title}</h2><CtaLink cta={props.closing.cta} variant="primary" /></section> : <ContactPanel title={props.contactTitle ?? "Consultá tu caso"} subtitle="Contanos brevemente tu caso y te respondemos a la brevedad." intro={intro} area={formArea ?? serviceName} extraField={extraField} phone={phone} phoneLabel={props.phoneLabel} phoneHref={props.phoneHref} phoneNote={props.phoneNote} />}
    </main>
    <Footer />
  </>
}
