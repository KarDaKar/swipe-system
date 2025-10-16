/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: {
    styledComponents: true,
  },
  images: {
    domains: [
      'paydatingsoul.ru',
      'storage.yandexcloud.net',
      'soul-dating.ru',
      'cdn.soul-dating.ru',
      'www.gstatic.com',
    ],
    minimumCacheTTL: 60,
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
