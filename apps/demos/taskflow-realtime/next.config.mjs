/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  ...(isProd ? { output: 'export' } : {}),
  basePath: '/demos/taskflow-realtime',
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
        async redirects() {
          return [
            {
              source: '/',
              destination: '/demos/taskflow-realtime/',
              basePath: false,
              permanent: false,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
