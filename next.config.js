/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'baltimoremetalcrafters.com'],
    unoptimized: false,
  },
  experimental: {
    optimizeCss: true,
  },
}

module.exports = nextConfig
