/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    domains: ['127.0.0.1', 'localhost'], // Add localhost and 127.0.0.1 to allowed domains
    remotePatterns: [
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/storage/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/storage/**",
      },
    ],
  },
};
