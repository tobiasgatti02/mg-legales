import { ImageResponse } from "next/og"
export const alt = "MG Legales — Mazzarini & Gatti. Estudio jurídico en Bahía Blanca y Tornquist."
export const size = {width:1200,height:630}
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    <div style={{display:"flex",flexDirection:"column",justifyContent:"space-between",background:"#fafaf9",color:"#171717",width:"100%",height:"100%",padding:"64px 76px",fontSize:24}}>
      <div style={{display:"flex",justifyContent:"space-between",width:"100%",borderBottom:"1px solid #dededb",paddingBottom:24}}>
        <span style={{fontSize:44,letterSpacing:"-3px"}}>MG.</span><span>MAZZARINI & GATTI</span>
      </div>
      <div style={{display:"flex",flexDirection:"column",fontSize:78,letterSpacing:"-5px",lineHeight:1.04}}><span>Tus derechos.</span><span>Nuestra prioridad.</span></div>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:23}}><span>Estudio jurídico</span><span>Bahía Blanca · Tornquist</span></div>
    </div>,size
  )
}
