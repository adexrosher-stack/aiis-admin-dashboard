/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true
  },
  async rewrites() {
    const laravelUrl = process.env.LARAVEL_URL || 'https://api.guadaye.org';
    return [
      {
        source: '/api/:path*',
        destination: `${laravelUrl}/api/:path*`,
      },
      {
        source: '/sanctum/:path*',
        destination: `${laravelUrl}/sanctum/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;