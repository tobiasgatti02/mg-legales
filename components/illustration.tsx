import Image from "next/image"

export type IllustrationSource = { src: string; width: number; height: number; alt: string }

export const illustrations = {
  pluma: { src: "/ilustraciones/pluma.webp", alt: "Ilustración punteada de una pluma estilográfica sobre hojas de papel", width: 1508, height: 880 },
  salud: { src: "/ilustraciones/estetoscopio.webp", alt: "Ilustración punteada de un estetoscopio sobre una receta", width: 1386, height: 939 },
  laboral: { src: "/ilustraciones/casco.webp", alt: "Ilustración punteada de un casco de obra sobre un documento", width: 1440, height: 785 },
  sucesiones: { src: "/ilustraciones/casa.webp", alt: "Ilustración punteada de una casa y una llave", width: 1296, height: 1139 },
  familia: { src: "/ilustraciones/familia.webp", alt: "Ilustración punteada de cuatro figuras de madera que forman una familia", width: 1596, height: 1025 },
  otros: { src: "/ilustraciones/martillo.webp", alt: "Ilustración punteada de un martillo de juez sobre su base", width: 1682, height: 713 },
  blog: { src: "/ilustraciones/libros.webp", alt: "Ilustración punteada de una pila de libros", width: 1279, height: 769 },
} satisfies Record<string, IllustrationSource>

export function Illustration({ art, priority = false, className = "", sizes = "(max-width: 700px) 92vw, 46vw" }: { art: IllustrationSource; priority?: boolean; className?: string; sizes?: string }) {
  // Above-the-fold art appears as soon as it loads (CSS only), not after hydration.
  return <figure className={`illus ${className}`} data-illus={priority ? undefined : ""}>
    <Image src={art.src} alt={art.alt} width={art.width} height={art.height} sizes={sizes} priority={priority} quality={80} />
  </figure>
}
