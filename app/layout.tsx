import type React from "react"
import type { Metadata, Viewport } from "next"
import "lenis/dist/lenis.css"
import "./globals.css"
import { SiteMotion } from "@/components/site-motion"
import { deploymentUrl, websiteSchema, jsonLd } from "@/lib/seo"
import { Analytics } from "@vercel/analytics/next"
import { SiteAnalytics } from "@/components/site-analytics"
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/lib/gtm"
import { IntroLoader } from "@/components/intro-loader"
import { GOOGLE_ADS_ID } from "@/lib/whatsapp-tracking"
import dynamic from "next/dynamic"
import Script from "next/script"
import { Instrument_Serif } from "next/font/google"
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" })
const WhatsAppFloat = dynamic(() => import("@/components/whatsapp-float").then(m => m.WhatsAppFloat), { ssr: true })
export const viewport: Viewport = { themeColor: "#f5f3ee", colorScheme: "light" }
const preview = Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production"

export const metadata: Metadata = {
  metadataBase: new URL(deploymentUrl),
  title: {
    default: "Estudio Jurídico en Bahía Blanca y Tornquist | Mazzarini & Gatti",
    template: "%s",
  },
  description: "Estudio jurídico en Bahía Blanca y Tornquist. Amparos de salud, accidentes de trabajo, despidos, familia, sucesiones, inmuebles y defensa de tránsito.",
  applicationName: "MG Legales",
  authors: [{ name: "Mazzarini & Gatti — Estudio Jurídico" }],
  formatDetection: { telephone: true, email: true, address: true },
  other: { "geo.region": "AR-B", "geo.placename": "Bahía Blanca", "geo.position": "-38.7245635;-62.2670839", ICBM: "-38.7245635, -62.2670839" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Mazzarini & Gatti — Estudio Jurídico",
    title: "Estudio Jurídico en Bahía Blanca y Tornquist | Mazzarini & Gatti",
    description: "Asesoramiento y defensa jurídica integral con atención personalizada. Amparos de salud, laboral, familia y sucesiones.",
    url: "https://www.mglegales.com/",
    images: [{url: "/opengraph-image", width: 1200, height: 630, alt: "MG Legales — Mazzarini & Gatti"}],
  },
  twitter: {card:"summary_large_image", images:["/opengraph-image"]},
  robots: preview ? { index: false, follow: false, googleBot: { index: false, follow: false } } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" } },
}

// Previews and test domains never load ads or tag tracking.
const tracking = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-AR" className={serif.variable} suppressHydrationWarning>
      <head>
        {tracking && <GoogleTagManager />}
        {tracking && <Script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        />}
        {tracking && <Script
          id="gtag-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.gtag = function(){window.dataLayer.push(arguments);};
              window.gtag('js', new Date());
              window.gtag('config', '${GOOGLE_ADS_ID}');
            `,
          }}
        />}
      </head>
      <body className="antialiased">
        <IntroLoader />
        {tracking && <GoogleTagManagerNoScript />}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(websiteSchema) }} />
        {children}
        <SiteMotion />
        <WhatsAppFloat />
        <Analytics />
        <SiteAnalytics />
      </body>
    </html>
  )
}
