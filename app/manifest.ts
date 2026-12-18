import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MG Legales · Mazzarini & Gatti",
    short_name: "MG Legales",
    description: "Estudio jurídico en Bahía Blanca y Tornquist. Amparos de salud, accidentes de trabajo, familia, sucesiones y derecho inmobiliario.",
    start_url: "/",
    display: "browser",
    lang: "es-AR",
    background_color: "#f5f3ee",
    theme_color: "#f5f3ee",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { src: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
  }
}
