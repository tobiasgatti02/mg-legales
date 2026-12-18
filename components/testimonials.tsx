import type { CSSProperties } from "react"
import { ArrowUpRight } from "lucide-react"
import { SplitText } from "@/components/split-text"
import { contact, type Testimonial } from "@/lib/content"

function Stars() {
  return <span className="stars" role="img" aria-label="5 de 5 estrellas">
    {Array.from({ length: 5 }).map((_, index) => <svg key={index} viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.47 5.3 5.8.68-4.29 3.97 1.14 5.73L10 14.4l-5.12 2.88 1.14-5.73L1.73 7.58l5.8-.68z"/></svg>)}
  </span>
}

export function Testimonials({ items, title = "Lo que dicen nuestros clientes.", id = "opiniones" }: { items: Testimonial[]; title?: string; id?: string }) {
  return <section id={id} className="section-wrap reviews" aria-labelledby={`${id}-title`}>
    <div className="reviews__head">
      <p className="eyebrow">Opiniones · Google</p>
      <h2 id={`${id}-title`} className="reveal-words"><SplitText text={title} /></h2>
      <a className="text-link" href={contact.googleReviews} target="_blank" rel="noopener noreferrer">Ver reseñas en Google Maps <ArrowUpRight size={15} /></a>
    </div>
    <ul className="reviews__grid" data-stagger>
      {items.map((item, index) =>
        <li className="review" key={item.name + index} style={{ "--d": index } as CSSProperties}>
          <Stars />
          <blockquote><p>{item.text}</p></blockquote>
          <p className="review__by"><span>{item.name}</span>{item.topic && <small>{item.topic}</small>}<small>Reseña de Google</small></p>
        </li>
      )}
    </ul>
  </section>
}
