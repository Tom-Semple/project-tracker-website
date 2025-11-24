/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
// next.config.mjs
images: {
  unoptimized: true,  // Change this
  domains: ['localhost'],
  remotePatterns: [
    {
      protocol: 'https',
      hostname: '**',
    },
  ],
},
  output: 'standalone',
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
}

export default nextConfig

