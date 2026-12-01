import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Один самостоятельный сервер на Node: так проще поставить сайт на свой сервер в России.
  output: 'standalone',
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
