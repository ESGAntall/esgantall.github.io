/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  ...(isProd ? { output: 'export' } : {}),
  trailingSlash: true,
  images: { unoptimized: true },
  transpilePackages: ['@esgantall/ui', '@esgantall/i18n', '@esgantall/types'],
  experimental: {
    optimizePackageImports: ['@esgantall/ui', '@esgantall/i18n'],
  },
  onDemandEntries: {
    maxInactiveAge: 60 * 1000,
    pagesBufferLength: 3,
  },
  ...(!isProd
    ? {
        async rewrites() {
          return [
            { source: '/ui', destination: 'http://127.0.0.1:3099/ui/' },
            { source: '/ui/:path*', destination: 'http://127.0.0.1:3099/ui/:path*' },
            { source: '/demos/:path*', destination: 'http://127.0.0.1:3099/demos/:path*' },
            { source: '/api/:path*', destination: 'http://127.0.0.1:4000/api/:path*' },
          ];
        },
      }
    : {}),
};

export default nextConfig;
