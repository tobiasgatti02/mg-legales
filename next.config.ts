import type { NextConfig } from "next"

const brandHost = [{ type: "host" as const, value: "marca\\..+" }]

const nextConfig: NextConfig = {
  devIndicators: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 80, 86], minimumCacheTTL: 60 * 60 * 24 * 30 },
  async headers() {
    // Anything that is not the production deployment stays out of search engines.
    const preview = Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production"
    return [
      ...(preview ? [{source:"/:path*",headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]}] : []),
      // The brand manual lives at marca.mglegales.com; it is for sharing, not for search.
      {source:"/:path*",has:brandHost,headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]},
      {source:"/marca/:path*",headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]},
      {source:"/admin/:path*",headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]},
      {source:"/api/:path*",headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"},{key:"Cache-Control",value:"private, no-store"}]},
    ]
  },
  async rewrites() {
    // marca.<domain> serves the brand manual, a static page in public/marca.
    return {
      beforeFiles: [
        { source: "/", has: brandHost, destination: "/marca/index.html" },
        { source: "/:path((?!marca/).*)", has: brandHost, destination: "/marca/:path" },
      ],
    }
  },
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
