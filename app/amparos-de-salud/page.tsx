
import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { WhatsAppForm } from "@/components/whatsapp-form"
import { TestimonialsCarousel } from "@/components/testimonials-carousel"
import { Shield, Clock, Award, Phone, MessageCircle, CheckCircle } from "lucide-react"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "Abogado de Amparos de Salud en Bahía Blanca | MG Legales",
  description: "Abogado de amparos de salud en Bahía Blanca. Reclamos a obras sociales y prepagas por medicamentos, tratamientos y otras coberturas médicas.",
  openGraph: {
    title: "Abogado de Amparos de Salud en Bahía Blanca | MG Legales",
    description: "Recursos de amparo y reclamos a obras sociales y prepagas para defender tu derecho a la salud.",
    type: "website",
    url: "https://www.mglegales.com/amparos-de-salud",
  },
  keywords: [
    "amparos de salud",
    "amparo de salud bahia blanca",
    "abogados amparos bahia blanca",
    "amparo medicamentos",
    "obras sociales negadas",
    "abogado derecho a la salud bahia blanca",
    "reclamos obras sociales y prepagas bahia blanca",
  ],
  alternates: {
    canonical: "https://www.mglegales.com/amparos-de-salud",
  },
  robots: {
    index: true,
    follow: true,
  },
}

const casos = [
  "Medicamentos de alto costo negados",
  "Tratamientos médicos rechazados",
  "Cirugías no autorizadas",
  "Estudios diagnósticos denegados",
  "Terapias y rehabilitación",
  "Prótesis y dispositivos médicos",
]

const beneficios = [
  {
    icon: Shield,
    title: "Experiencia en Bahía Blanca",
    description: "Experiencia defendiendo pacientes en Bahía Blanca y zona. Casos ganados contra IOMA, OSDE, Swiss Medical y más",
  },
  {
    icon: Clock,
    title: "Respuesta Inmediata",
    description: "Atención rápida y prioritaria",
  }
]

const opiniones = [
  {
    name: "Flor M.D",
    date: "Reseña de Google",
    text: "Excelente atención. Gracias por ayudarnos y asesorarnos en todo momento. No solo lograron que la obra social de mi hermano responda, sino que también se preocuparon por resolver cada complicación que surgió en el proceso. Muy agradecidos con el estudio.",
  },
  {
    name: "Carina Solbes",
    date: "Reseña de Google",
    text: "Excelente la atención y el compromiso de Agustín. Me contacté con él y realizó un amparo contra PAMI, resultando favorable para nosotros.",
  },
]

export default function AmparosDeSaludPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-20 bg-linear-to-br from-primary/5 via-background to-secondary/20">
      
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold text-primary">Abogado de Amparos de Salud en Bahía Blanca</span>
            </div>
            
            <h1 className="font-sans text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Recurso de Amparo de Salud en Bahía Blanca
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty leading-relaxed">
              ¿Tu obra social o prepaga te negó una prestación médica o tratamiento? Defendemos tu derecho a la salud mediante reclamos y acciones de amparo.
              <span className="block text-foreground font-semibold mt-2">Atención en Bahía Blanca y toda la Provincia de Buenos Aires.</span>
              Gestión legal rápida, presencial y online.
            </p>
   

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="text-xl px-10 py-8 min-h-16 w-full sm:min-w-72 sm:w-auto font-semibold"
                asChild
              >
                <a 
                  href="https://wa.me/5492916482826?text=Hola%2C%20necesito%20consultar%20por%20un%20amparo%20de%20salud"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <MessageCircle className="w-6 h-6" />
                  Consulta por WhatsApp
                </a>
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="text-xl px-10 py-8 min-h-16 w-full sm:min-w-72 sm:w-auto font-semibold"
                asChild
              >
                <a href="tel:+5492916482826" className="flex items-center gap-2">
                  <Phone className="w-6 h-6" />
                  Llamar Ahora
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>



       <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
              Reclamos a Obras Sociales y Prepagas
            </h2>
            <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-8">
              Intervenimos cuando una obra social o empresa de medicina prepaga vulnera el derecho a la salud al negar o demorar una cobertura indicada.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {casos.map((caso, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <CheckCircle className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <span className="text-lg text-foreground">{caso}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Opiniones */}
      <section className="py-12 md:py-20 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
              Opiniones sobre nuestros Amparos de Salud
            </h2>
            <TestimonialsCarousel items={opiniones} />
          </div>
        </div>
      </section>


      {/* Mapa y Reseñas */}
      <section className="py-8 md:py-16 bg-secondary/10">
                  <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">
              Nuestro despacho
            </h2>
        <div className="container mx-auto mt-4 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="w-full h-64 md:h-96 rounded-lg overflow-hidden border-2">
              <iframe
                title="Estudio Jurídico Mazzarini-Gatti - Map"
                src="https://www.google.com/maps?q=-38.7245635,-62.2670839&hl=es&z=17&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>

            <div className="flex flex-col justify-center gap-4">
              <div className="p-6 bg-background/60 rounded-lg border-2">
                <h3 className="font-sans text-xl font-bold text-foreground mb-2">Estudio Jurídico Mazzarini-Gatti</h3>
                <p className="text-sm text-muted-foreground">Berutti 323, Bahia Blanca, Provincia de Buenos Aires</p>
                <p className="text-sm text-muted-foreground">Tel: <a href="tel:+5492916482826" className="text-primary">+54 9 291 648-2826</a></p>
              </div>

              <div>
                <Button
                  asChild
                  className="w-full text-center px-6 py-4 text-lg font-semibold"
                >
                  <a
                    href="https://www.google.com.ar/maps/place/Estudio+Jur%C3%ADdico+Mazzarini-Gatti+y+asociados/@-38.7244721,-62.266976,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhCMRr61mqmDih31BJ2nwD2_!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAG0ilSyHCuMVaoIvC7pkKWP2jhG_wG-WSXkQdtU-Lgvyl0ccR4IKZJ3h_9edWHVjjIZ2FjEAjssPKbkwommUEapbMQ8zo0zdSbYYOLUfjpaMg-Od2FFEo81WVQJVJaRMAeUHTokg9QkMSubBQny0%3Dw86-h114-k-no!7i3024!8i4032!4m17!1m9!3m8!1s0x95edbddcdf1eb265:0x5c101d1aff154daa!2sEstudio+Jur%C3%ADdico+Mazzarini-Gatti+y+asociados!8m2!3d-38.7245635!4d-62.2670839!9m1!1b1!16s%2Fg%2F11zklwjsgc!3m6!1s0x95edbddcdf1eb265:0x5c101d1aff154daa!8m2!3d-38.7245635!4d-62.2670839!10e5!16s%2Fg%2F11zklwjsgc?hl=es&entry=ttu&g_ep=EgoyMDI1MTExNi4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ver en Google Maps"
                  >
                    Conoce nuestro despacho
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schema JSON-LD para LocalBusiness + Reviews */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LegalService",
            "name": "MG Abogados - Amparos de Salud",
            "image": "https://www.mglegales.com/logo.png",
            "@id": "https://www.mglegales.com/amparos-de-salud",
            "url": "https://www.mglegales.com/amparos-de-salud",
            "telephone": "+54 9 291 648-2826",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Berutti 323",
              "addressLocality": "Bahía Blanca",
              "addressRegion": "Buenos Aires",
              "postalCode": "8000",
              "addressCountry": "AR"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "5",
              "ratingCount": "128"
            },
            "review": [
              {
                "@type": "Review",
                "author": "María G.",
                "datePublished": "2025-09-12",
                "reviewBody": "Me ayudaron a obtener un medicamento que mi obra social me negaba. Rápidos y profesionales.",
                "reviewRating": {"@type": "Rating","ratingValue": "5"}
              },
              {
                "@type": "Review",
                "author": "Fernando R.",
                "datePublished": "2025-07-02",
                "reviewBody": "Presentaron una medida cautelar y en pocos días la cobertura fue otorgada. Excelente acompañamiento.",
                "reviewRating": {"@type": "Rating","ratingValue": "5"}
              }
            ]
          }),
        }}
      />

      {/* Casos que Resolvemos */}
     




      {/* Formulario de Contacto */}
      <section id="contacto" className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-4">
                Consultá tu Caso
              </h2>
              <p className="text-lg text-muted-foreground">
                Completá el formulario y te contactamos en menos de 24 horas
              </p>
            </div>

            <Card className="border-2">
              <CardContent className="p-8">
                <WhatsAppForm
                  className="space-y-6"
                  phoneNumber="5492916482826"
                  phoneMap={{
                    gatti: "5492916482826",
                  }}
                  intro="Hola, me interesa consultar sobre un Amparo de Salud"
                  fieldLabels={{
                    nombre: "Nombre",
                    email: "Email",
                    telefono: "Telefono",
                    obraSocial: "Obra Social/Prepaga",
                    abogado: "Abogado",
                    consulta: "Consulta",
                  }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="nombre" className="text-sm font-medium text-foreground">
                        Nombre y Apellido *
                      </label>
                      <Input
                        id="nombre"
                        name="nombre"
                        type="text"
                        placeholder="Juan Pérez"
                        required
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="telefono" className="text-sm font-medium text-foreground">
                        Teléfono *
                      </label>
                      <Input
                        id="telefono"
                        name="telefono"
                        type="tel"
                        placeholder="291 400 0000"
                        required
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="tu@email.com"
                      required
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="obraSocial" className="text-sm font-medium text-foreground">
                      Obra Social / Prepaga *
                    </label>
                    <Input
                      id="obraSocial"
                      name="obraSocial"
                      type="text"
                      placeholder="Ej: OSDE, Swiss Medical, IOMA, etc."
                      required
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="abogado" className="text-sm font-medium text-foreground">
                      Elegi con quien queres hablar *
                    </label>
                    <select
                      id="abogado"
                      name="abogado"
                      required
                      defaultValue=""
                      className="h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="" disabled>
                        Seleccionar abogado
                      </option>
                      <option value="gatti">Agustin Gatti</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="consulta" className="text-sm font-medium text-foreground">
                      Contanos tu caso *
                    </label>
                    <Textarea
                      id="consulta"
                      name="consulta"
                      placeholder="Describí brevemente qué tratamiento, medicamento o cobertura te fue negada..."
                      required
                      className="min-h-32"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full text-lg py-6"
                  >
                    Enviar por WhatsApp
                  </Button>

                  <p className="text-sm text-muted-foreground text-center">
                    Completá el formulario y te redirijiremos a WhatsApp
                  </p>
                </WhatsAppForm>
              </CardContent>
            </Card>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="flex-1 text-lg" asChild>
                <a 
                  href="https://wa.me/5492916482826?text=Hola%2C%20necesito%20consultar%20sobre%20un%20amparo%20de%20salud"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp - Agustín Gatti
                </a>
              </Button>

              <Button size="lg" variant="outline" className="flex-1 text-lg" asChild>
                <a href="tel:+5492916482826" className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Llamar ahora
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
