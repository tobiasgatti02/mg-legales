import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const alt = "MG Legales, Mazzarini & Gatti. Asesoramiento y defensa jurídica integral en Bahía Blanca y Tornquist."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
  const pen = await readFile(join(process.cwd(), "public", "og-pluma.png"))
  const src = `data:image/png;base64,${pen.toString("base64")}`
  return new ImageResponse(
    <div style={{ display: "flex", position: "relative", background: "#f5f3ee", color: "#1c1b19", width: "100%", height: "100%", padding: "60px 72px", fontSize: 24 }}>
      <img src={src} width={500} height={292} style={{ position: "absolute", right: 24, bottom: 36, opacity: .8 }} alt="" />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #dad6cc", paddingBottom: 22 }}>
          <span style={{ fontSize: 40, letterSpacing: "-2px" }}>MG Legales.</span>
          <span style={{ color: "#5f5b54", letterSpacing: "2px" }}>MAZZARINI & GATTI</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 58, letterSpacing: "-2.5px", lineHeight: 1.06, maxWidth: 620 }}>
          Asesoramiento y defensa jurídica integral con atención personalizada
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#5f5b54" }}>Estudio jurídico · Bahía Blanca · Tornquist</div>
      </div>
    </div>,
    size,
  )
}
