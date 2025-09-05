/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
    domains: ['localhost'],
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
  // Remove problematic headers that cause 403 errors on Hostinger
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
  // Enable compression
  compress: true,
  // Optimize bundle size
  swcMinify: true,
  // Disable source maps in production
  productionBrowserSourceMaps: false,
  // Ensure static export works properly
  distDir: 'out',
}

module.exports = nextConfig
