export type Testimonial = { name: string; text: string; topic?: string }

export const contact = {
  whatsapp: "5492916482826",
  phoneLabel: "+54 9 291 648-2826",
  phoneHref: "tel:+5492916482826",
  familyWhatsapp: "5492915041220",
  familyPhoneLabel: "291 504-1220",
  familyPhoneHref: "tel:+5492915041220",
  email: "estudiomglegales@gmail.com",
  // Google Business Profile: «Estudio Jurídico Mazzarini-Gatti y asociados».
  maps: "https://www.google.com/maps/place/Estudio+Jur%C3%ADdico+Mazzarini-Gatti+y+asociados/@-38.7245635,-62.2670839,17z/data=!4m6!3m5!1s0x95edbddcdf1eb265:0x5c101d1aff154daa!8m2!3d-38.7245635!4d-62.2670839!16s%2Fg%2F11zklwjsgc",
  mapsTornquist: "https://www.google.com/maps/search/?api=1&query=25+de+Mayo+243,+Tornquist,+Buenos+Aires",
  googleReviews: "https://www.google.com/maps/place/Estudio+Jur%C3%ADdico+Mazzarini-Gatti+y+asociados/@-38.7245635,-62.2670839,17z/data=!4m6!3m5!1s0x95edbddcdf1eb265:0x5c101d1aff154daa!8m2!3d-38.7245635!4d-62.2670839!16s%2Fg%2F11zklwjsgc",
}

export const waLink = (text: string, phone = contact.whatsapp) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`

/* Reseñas públicas de Google Maps del estudio, transcriptas sin cambios de sentido. */
export const homeReviews: Testimonial[] = [
  { name: "Hernán P.", text: "Excelente profesional Agustín! Me ayudó a recuperar mi carnet de conducir luego de irregularidades dentro de los procedimientos que me realizaron. Se ocupó personalmente de insistir de forma presencial en los juzgados para que todo pueda avanzar." },
  { name: "Juliana G.", text: "Un genio Agustín y su socio... Me resolvieron algo que ningún otro abogado pudo. Lo resolvieron rápido, de forma inteligente y resolutiva. Los recomiendo, saben mucho y trabajan de forma comprometida." },
  { name: "Emanuel T.", text: "Excelente servicio y disposición para ayudar siempre!" },
  { name: "Pablo S.", text: "Muy buena la atención, la verdad salió todo muy rápido gracias a los grandes profesionales que desde el primer momento estuvieron para ayudarme." },
]

export const healthReviews: Testimonial[] = [
  { name: "Micaela A.", topic: "Amparo de salud", text: "Quiero agradecer a Agustín por el acompañamiento en el recurso de amparo que salió a favor de mi hijo, gracias a su excelente trabajo. Recomendadísimo, no se van a arrepentir de lo profesional y responsable, siempre comunicándonos todo en todo momento, calmando las angustias y dándonos apoyo para que estemos tranquilos y confiemos." },
  { name: "Gabriela V.", topic: "Amparo de salud", text: "Quiero expresar mi enorme agradecimiento y recomendar de corazón a los abogados Agustín Gatti y Agustín Mazzarini, quienes fueron fundamentales para ayudarme a conseguir algo tan importante y significativo para mí. Desde el primer momento demostraron una gran predisposición, compromiso, profesionalismo y, sobre todo, una calidad humana que valoro muchísimo." },
  { name: "Daniel", topic: "Amparo de salud", text: "Excelente equipo de abogados, ellos pueden donde otros no. Agustín es un joven profesional muy comprometido que trabaja muy seriamente, resolviendo cada situación. 100% recomendables. ¡Sin dudas!" },
  { name: "Dylan T.", topic: "Amparo de salud", text: "Excelente equipo de abogados, te hacen sentir en confianza, se mueven rápido y tienen un compromiso que es sorprendente. 10/10." },
  { name: "Flor M. D.", topic: "Amparo de salud", text: "Excelente atención. Gracias por ayudarnos y asesorarnos en todo momento. No solo lograron que la obra social de mi hermano responda, sino que también se preocuparon por resolver cada complicación que surgió en el proceso. Muy agradecidos con el estudio." },
  { name: "Carina S.", topic: "Amparo contra PAMI", text: "Excelente la atención y el compromiso de Agustín. Me contacté con él y realizó un amparo contra PAMI, resultando favorable para nosotros." },
]

export const laborReviews: Testimonial[] = [
  { name: "Pablo S.", text: "Muy buena la atención, la verdad salió todo muy rápido gracias a los grandes profesionales que desde el primer momento estuvieron para ayudarme." },
  { name: "Pablo E.", topic: "Indemnización ART", text: "Muy buena atención, me ayudó con reclamo de indemnización de ART! Agustín Gatti. Muchas gracias!" },
  { name: "Daniela B.", topic: "Caso laboral", text: "El mejor, me solucionaron laboralmente algo que casi era imposible. Los recomiendo siempre." },
  { name: "Jaqueline M.", text: "Verdaderamente me sentí bien representada y estoy más que conforme tanto con la atención como también con el compromiso que han tenido hacia mi caso y cada una de las situaciones planteadas que fueron surgiendo sobre la marcha. Recomiendo a este estudio si buscás seriedad y buena atención." },
  { name: "Gabriela R.", topic: "Acuerdo laboral", text: "Excelentes profesionales, comprometidos con la gente, manejan buena comunicación y tienen mucha predisposición para trabajar y para resolver; son honestos sobre todo. En mi caso tuve un problema laboral y ellos hicieron posible el acuerdo para que mi exempleador cumpliera con el pago correspondiente." },
]

export const familyReviews: Testimonial[] = [
  { name: "Jennifer C.", text: "Me sentí muy cuidada y acompañada. Siempre atentos y con una calidez hermosa. Los recomiendo desde mi experiencia." },
  { name: "Uma P.", text: "Muy buen servicio, recomendable! Confiable y muy responsables!" },
  { name: "Emanuel T.", text: "Excelente servicio y disposición para ayudar siempre!" },
  { name: "Daniel", text: "Excelente equipo de abogados, ellos pueden donde otros no. Agustín es un joven profesional muy comprometido que trabaja muy seriamente, resolviendo cada situación. 100% recomendables. ¡Sin dudas!" },
  { name: "Juliana G.", text: "Un genio Agustín y su socio... Me resolvieron algo que ningún otro abogado pudo. Lo resolvieron rápido, de forma inteligente y resolutiva. Los recomiendo, saben mucho y trabajan de forma comprometida." },
]

export const estateReviews: Testimonial[] = [
  { name: "Marisa R.", topic: "Venta de inmueble", text: "Muy satisfecha con el acompañamiento profesional y humano de este estudio. Me brindaron total apoyo en la venta de mi casa. Gracias Agustín Gatti en especial. Tu asesoramiento con paciencia y eficacia fue excelente." },
  { name: "Julieta N.", topic: "Compra de vivienda", text: "Queremos agradecer enormemente a Agustín por acompañarnos en la búsqueda de nuestra primera casa propia. Siempre estuvo presente, resolviendo cada una de nuestras dudas con claridad, paciencia y mucha profesionalidad. Nos sentimos contenidos y seguros durante todo el proceso." },
]

export const practiceAreas = [
  { href: "/amparos-de-salud", label: "Amparos de salud" },
  { href: "/sucesiones-y-derecho-inmobiliario", label: "Sucesiones y derecho inmobiliario" },
  { href: "/accidentes-de-trabajo", label: "Accidentes de trabajo y despidos" },
  { href: "/familia", label: "Derecho de familia" },
  { href: "/alcoholemias", label: "Alcoholemias y defensa de tránsito" },
  { href: "/otros-servicios", label: "Otros servicios" },
]
