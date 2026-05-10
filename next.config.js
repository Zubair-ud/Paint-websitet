/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/Paint-websitet',
  images: {
    unoptimized: true,
  },
  // Ensure trailing slashes for static sites on GH pages
  trailingSlash: true,
};

export default nextConfig;
