import { CheckCircle2 } from "lucide-react"
import Image from "next/image"
import { AmparoGuideQuestions } from "@/components/amparo-guide-questions"

const features = ["Atención personalizada por los Dres. Mazzarini y Gatti"]

export function AboutSection() {
  return <section id="nosotros" className="about-section">
    <div className="section-wrap">
      <div className="about-section__top">
        <div className="about-section__photo"><Image src="/abogados.jpeg" alt="Dres. Agustín Mazzarini y Agustín Gatti" fill sizes="(max-width: 800px) 100vw, 42vw" /></div>
        <div className="about-section__copy">
          <p className="eyebrow">ESTUDIO JURÍDICO</p>
          <h2>Comprometidos con tu salud y bienestar</h2>
          <p className="about-section__lead">Los Dres. Agustín Mazzarini y Agustín Gatti lideran un estudio jurídico especializado en la defensa del derecho a la salud.</p>
          <div className="about-section__feature">{features.map(feature => <p key={feature}><CheckCircle2 size={20} />{feature}</p>)}</div>
          <p>Nuestro equipo está preparado para brindarte el mejor asesoramiento legal y acompañarte en cada paso del proceso hasta lograr el resultado que buscas.</p>
        </div>
      </div>
      <AmparoGuideQuestions />
    </div>
  </section>
}
