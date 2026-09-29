import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import "./globals.css"
import { Analytics } from "@vercel/analytics/next"
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/lib/gtm"
import dynamic from "next/dynamic"
import Script from "next/script"
const WhatsAppFloat = dynamic(() => import("@/components/whatsapp-float").then(m => m.WhatsAppFloat), { ssr: true })
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mglegales.com"),
  title: {
    default: "Abogados en Bahía Blanca | Mazzarini & Gatti",
    template: "%s",
  },
  description: "Estudio jurídico en Bahía Blanca. Amparos de salud, accidentes de trabajo ART, sucesiones y derecho inmobiliario.",
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Mazzarini & Gatti — Estudio Jurídico",
    title: "Abogados en Bahía Blanca | Mazzarini & Gatti",
    description: "Estudio jurídico en Bahía Blanca. Amparos de salud, accidentes de trabajo ART, sucesiones y derecho inmobiliario.",
    url: "https://www.mglegales.com/",
    images: [{ url: "/abogados.jpeg", width: 854, height: 1280, alt: "Dres. Agustín Mazzarini y Agustín Gatti" }],
  },
  robots: { index: true, follow: true },
}

const legalService = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": "https://www.mglegales.com/#estudio",
  name: "Mazzarini & Gatti - Estudio Jurídico",
  url: "https://www.mglegales.com/",
  image: "https://www.mglegales.com/abogados.jpeg",
  telephone: "+54 9 291 648-2826",
  email: "estudiomglegales@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Berutti 323",
    addressLocality: "Bahía Blanca",
    addressRegion: "Provincia de Buenos Aires",
    addressCountry: "AR",
  },
  areaServed: [
    { "@type": "City", name: "Bahía Blanca" },
    { "@type": "City", name: "Tornquist" },
    { "@type": "AdministrativeArea", name: "Provincia de Buenos Aires" },
  ],
  employee: [
    { "@type": "Person", name: "Agustín Mazzarini" },
    { "@type": "Person", name: "Agustín Gatti" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <head>
        <GoogleTagManager />
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17752138433"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-17752138433');
            `,
          }}
        />
      </head>
      <body className={`${playfairDisplay.variable} ${inter.variable} antialiased`}>
        <GoogleTagManagerNoScript />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(legalService) }} />
        {children}
        <WhatsAppFloat />
        <Analytics />
      </body>
    </html>
  )
}
