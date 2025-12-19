/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ber.firepole.ru',
        pathname: '/media/**',
      },
    ],
  },
};

export default nextConfig;
