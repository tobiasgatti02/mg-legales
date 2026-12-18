import Image from "next/image"

export function TeamPortrait() {
  return <figure className="team-portrait" data-portrait>
    <div className="team-portrait__frame">
      <Image src="/equipo.webp" alt="Los abogados Agustín Mazzarini y Agustín Gatti, socios del estudio Mazzarini & Gatti" width={1281} height={1600} quality={86} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 560px" />
    </div>
    <figcaption><span>Dres. Agustín Mazzarini y Agustín Gatti</span><span>Socios · Bahía Blanca y Tornquist</span></figcaption>
  </figure>
}
