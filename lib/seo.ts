export const siteUrl = "https://www.mglegales.com"
/** Where this build is served. Production is the canonical site; a preview
 *  (test.mglegales.com) serves its own share images and URLs, so a link to it
 *  previews with the new image instead of pointing at production. SITE_URL
 *  overrides it; otherwise previews use their Vercel branch URL. */
const previewDomains: Record<string, string> = { "rebranding-2026": "https://test.mglegales.com" }
const branch = process.env.VERCEL_GIT_COMMIT_REF ?? ""
export const deploymentUrl = process.env.SITE_URL
  || (process.env.VERCEL_ENV === "preview" ? previewDomains[branch] ?? (process.env.VERCEL_BRANCH_URL ? `https://${process.env.VERCEL_BRANCH_URL}` : siteUrl) : siteUrl)
export const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "MG Legales, Mazzarini & Gatti. Estudio jurídico en Bahía Blanca y Tornquist." }
export const firmId = siteUrl + "/#estudio"
export const firmName = "Mazzarini & Gatti — Estudio Jurídico"
export const mapsCid = "https://www.google.com/maps?cid=6633834252902682026"

const practice = [
  { path: "/amparos-de-salud", name: "Amparos de salud", knows: ["Amparo de salud", "Ley 16.986", "Obras sociales", "Medicina prepaga", "Ley 24.901 de discapacidad", "Medidas cautelares"] },
  { path: "/sucesiones-y-derecho-inmobiliario", name: "Sucesiones y derecho inmobiliario", knows: ["Declaratoria de herederos", "Partición de bienes", "Tracto abreviado", "Usucapión", "Inscripción de inmuebles"] },
  { path: "/accidentes-de-trabajo", name: "Accidentes de trabajo, enfermedades profesionales y despidos", knows: ["Ley 24.557 de riesgos del trabajo", "Comisiones Médicas", "Despidos", "Trabajo no registrado", "Diferencias salariales"] },
  { path: "/alcoholemias", name: "Alcoholemias y defensa de tránsito", knows: ["Multas de alcoholemia", "Retención de licencia", "Descargos", "Inhabilitación", "Ley 13.927"] },
  { path: "/familia", name: "Derecho de familia", knows: ["Cuota alimentaria", "Cuidado personal y régimen de comunicación", "Divorcio", "Violencia familiar", "Adopción", "Filiación"] },
]

export const lawyers = [
  { "@type": "Person", "@id": siteUrl + "/#agustin-mazzarini", name: "Agustín Mazzarini", honorificPrefix: "Dr.", jobTitle: "Abogado, socio", worksFor: { "@id": firmId }, knowsLanguage: "es", knowsAbout: practice.flatMap(area => area.knows) },
  { "@type": "Person", "@id": siteUrl + "/#agustin-gatti", name: "Agustín Gatti", honorificPrefix: "Dr.", jobTitle: "Abogado, socio", worksFor: { "@id": firmId }, knowsLanguage: "es", knowsAbout: practice.flatMap(area => area.knows) },
]

export const offices = [
  { streetAddress: "Berutti 323", addressLocality: "Bahía Blanca", postalCode: "8000", addressRegion: "Provincia de Buenos Aires", addressCountry: "AR" },
  { streetAddress: "25 de Mayo 243", addressLocality: "Tornquist", postalCode: "8160", addressRegion: "Provincia de Buenos Aires", addressCountry: "AR" },
]

const areaServed = [
  { "@type": "City", name: "Bahía Blanca" }, { "@type": "City", name: "Tornquist" },
  { "@type": "AdministrativeArea", name: "Provincia de Buenos Aires" },
]

export const websiteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": siteUrl + "/#sitio", url: siteUrl + "/", name: "MG Legales", alternateName: ["Mazzarini & Gatti", "Estudio Jurídico Mazzarini-Gatti"], inLanguage: "es-AR", publisher: { "@id": firmId } },
    {
      "@type": ["LegalService", "LocalBusiness"], "@id": firmId, name: firmName, alternateName: ["MG Legales", "Estudio Jurídico Mazzarini-Gatti y asociados"], url: siteUrl + "/",
      description: "Estudio jurídico en Bahía Blanca y Tornquist. Amparos de salud, sucesiones y derecho inmobiliario, accidentes de trabajo y despidos, derecho de familia y defensa de tránsito, con atención directa de los socios.",
      logo: siteUrl + "/icon.svg", image: siteUrl + "/opengraph-image",
      telephone: "+54 9 291 648-2826", email: "estudiomglegales@gmail.com",
      address: { "@type": "PostalAddress", ...offices[0] },
      geo: { "@type": "GeoCoordinates", latitude: -38.7245635, longitude: -62.2670839 },
      hasMap: mapsCid, sameAs: [mapsCid],
      location: offices.map(office => ({ "@type": "Place", name: "Oficina " + office.addressLocality, address: { "@type": "PostalAddress", ...office } })),
      areaServed,
      founder: lawyers.map(lawyer => ({ "@id": lawyer["@id"] })),
      employee: lawyers.map(lawyer => ({ "@id": lawyer["@id"] })),
      knowsAbout: practice.flatMap(area => area.knows),
      knowsLanguage: "es",
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Áreas de práctica", itemListElement: practice.map(area => ({ "@type": "Offer", itemOffered: { "@id": siteUrl + area.path + "#servicio" } })) },
    },
    ...lawyers,
  ],
}

export function serviceSchema({ path, name, description, locations }: { path: string; name: string; description: string; locations?: string[] }) {
  const serviceArea = locations ? locations.map(name => ({ "@type": "Place", name })) : areaServed
  return { "@context": "https://schema.org", "@type": "Service", "@id": siteUrl + path + "#servicio", name, serviceType: name, description, url: siteUrl + path, inLanguage: "es-AR", provider: { "@id": firmId }, areaServed: serviceArea, audience: { "@type": "Audience", geographicArea: { "@type": "AdministrativeArea", name: "Provincia de Buenos Aires" } } }
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }
}

export function breadcrumbs(links: { name: string; path: string }[]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: links.map(({ name, path }, index) => ({ "@type": "ListItem", position: index + 1, name, item: siteUrl + path })) }
}

export function jsonLd(value: object) {
  const data = Array.isArray(value) ? { "@context": "https://schema.org", "@graph": value } : value
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
