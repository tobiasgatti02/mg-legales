import { trackConversion } from "@/lib/gtm"

export const GOOGLE_ADS_ID = "AW-17752138433"

export function trackWhatsAppClick(source: "link" | "form") {
  trackConversion("whatsapp_click", {
    location: window.location.pathname,
    source,
  })

  const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_CONVERSION_LABEL?.trim()
  if (label) {
    window.gtag?.("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${label}` })
  }
}
