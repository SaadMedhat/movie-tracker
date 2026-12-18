import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // TMDB serve già le immagini nelle misure giuste (w342, w780, original): l'ottimizzazione di
    // Vercel non serve e sul piano gratuito finisce la quota (risposte 402, locandine vuote)
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        pathname: "/t/p/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [96, 128, 176, 256, 384],
  },
}

export default nextConfig
