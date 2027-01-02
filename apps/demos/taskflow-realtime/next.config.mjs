/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';
const isVercel = process.env.VERCEL === '1';
const isStaticExport = isProd && !isVercel;
const cleanOrigin = (value) => (value ? value.trim().replace(/\/+$/, '') : '');

const nextConfig = {
  ...(isStaticExport ? { output: 'export' } : {}),
  basePath: '/demos/taskflow-realtime',
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_USE_VERCEL_URLS: isVercel ? '1' : '',
    NEXT_PUBLIC_ROOT_APP_URL: cleanOrigin(process.env.ROOT_APP_URL),
    NEXT_PUBLIC_UI_SHOWCASE_URL: cleanOrigin(process.env.UI_SHOWCASE_URL),
    NEXT_PUBLIC_DEMO_RAG_URL: cleanOrigin(process.env.DEMO_RAG_URL),
    NEXT_PUBLIC_DEMO_AGENT_URL: cleanOrigin(process.env.DEMO_AGENT_URL),
    NEXT_PUBLIC_DEMO_TASKFLOW_URL: cleanOrigin(process.env.DEMO_TASKFLOW_URL),
    NEXT_PUBLIC_DEMO_ANALYTICS_URL: cleanOrigin(process.env.DEMO_ANALYTICS_URL),
  },
  transpilePackages: ['@esgantall/ui', '@esgantall/i18n', '@esgantall/types'],
  experimental: {
    optimizePackageImports: ['@esgantall/ui', '@esgantall/i18n'],
  },
  onDemandEntries: {
    maxInactiveAge: 60 * 1000,
    pagesBufferLength: 3,
  },
  ...(!isStaticExport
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
