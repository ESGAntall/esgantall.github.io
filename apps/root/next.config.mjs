/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';
const isVercel = process.env.VERCEL === '1';
const isStaticExport = isProd && !isVercel;

const cleanOrigin = (value) => (value ? value.trim().replace(/\/+$/, '') : '');

const VERCEL_SUB_APP_ORIGINS = [
  ['/ui', cleanOrigin(process.env.UI_SHOWCASE_URL || 'https://esgantall-ui.vercel.app')],
  [
    '/demos/ai-rag-studio',
    cleanOrigin(process.env.DEMO_RAG_URL || 'https://esgantall-ai-rag-studio.vercel.app'),
  ],
  [
    '/demos/ai-agent-flow',
    cleanOrigin(process.env.DEMO_AGENT_URL || 'https://esgantall-ai-agent-flow.vercel.app'),
  ],
  [
    '/demos/taskflow-realtime',
    cleanOrigin(process.env.DEMO_TASKFLOW_URL || 'https://esgantall-taskflow.vercel.app'),
  ],
  [
    '/demos/pulse-analytics',
    cleanOrigin(process.env.DEMO_ANALYTICS_URL || 'https://esgantall-pulse-analytics.vercel.app'),
  ],
].filter(([, origin]) => Boolean(origin));

const nextConfig = {
  ...(isStaticExport ? { output: 'export' } : {}),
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
  ...(isVercel
    ? {
        async rewrites() {
          return VERCEL_SUB_APP_ORIGINS.flatMap(([prefix, origin]) => [
            { source: prefix, destination: `${origin}${prefix}/` },
            { source: `${prefix}/`, destination: `${origin}${prefix}/` },
            { source: `${prefix}/:path*`, destination: `${origin}${prefix}/:path*` },
          ]);
        },
        async headers() {
          return [
            {
              source: '/(.*)',
              headers: [
                { key: 'X-Content-Type-Options', value: 'nosniff' },
                { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
              ],
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
