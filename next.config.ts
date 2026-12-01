import type { NextConfig } from 'next';

/**
 * Две сборки:
 * - обычная — один самостоятельный сервер на Node: так проще поставить сайт на свой сервер в России;
 * - превью на GitHub Pages (GITHUB_PAGES=true) — готовые страницы без сервера, по адресу /rrechi.
 *   Без сервера не работает только приём почты листа ожидания (src/app/api).
 */
const pages = process.env.GITHUB_PAGES === 'true';

const nextConfig: NextConfig = pages
  ? {
      output: 'export',
      basePath: '/rrechi',
      trailingSlash: true,
      images: { unoptimized: true },
      poweredByHeader: false,
      reactStrictMode: true,
    }
  : {
      output: 'standalone',
      poweredByHeader: false,
      reactStrictMode: true,
    };

export default nextConfig;
