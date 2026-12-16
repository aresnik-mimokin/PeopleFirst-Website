/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },
  experimental: {
    serverComponentsExternalPackages: ['@keystatic/core'],
    // Fonts read by the link preview images (lib/og-image.tsx).
    outputFileTracingIncludes: { '/**/*': ['./lib/og-fonts/**/*'] },
  },
}

export default nextConfig
