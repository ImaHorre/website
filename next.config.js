/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // The old nav linked to /markets, which never existed.
    return [{ source: "/markets", destination: "/applications", permanent: true }]
  },
}

module.exports = nextConfig
