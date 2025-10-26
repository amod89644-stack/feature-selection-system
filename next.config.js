/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedForwardedHosts: ['localhost'],
    },
  },
  images: {
    domains: [],
  },
}
module.exports = nextConfig
