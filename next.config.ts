import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/sucesiones", destination: "/sucesiones-y-derecho-inmobiliario", permanent: true },
      { source: "/inmobiliario", destination: "/sucesiones-y-derecho-inmobiliario", permanent: true },
      { source: "/derechos-posesorios", destination: "/sucesiones-y-derecho-inmobiliario", permanent: true },
      { source: "/usucapion", destination: "/sucesiones-y-derecho-inmobiliario", permanent: true },
    ]
  },
}

export default nextConfig
