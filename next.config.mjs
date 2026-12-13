/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/tic80',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
