import { resolveAppUrl, isExternalUrl, type AppKey } from '@esgantall/ui';

const APP_URL_OPTIONS = {
  useVercelUrls: process.env.NEXT_PUBLIC_USE_VERCEL_URLS === '1',
  origins: {
    root: process.env.NEXT_PUBLIC_ROOT_APP_URL,
    ui: process.env.NEXT_PUBLIC_UI_SHOWCASE_URL,
    rag: process.env.NEXT_PUBLIC_DEMO_RAG_URL,
    agent: process.env.NEXT_PUBLIC_DEMO_AGENT_URL,
    taskflow: process.env.NEXT_PUBLIC_DEMO_TASKFLOW_URL,
    analytics: process.env.NEXT_PUBLIC_DEMO_ANALYTICS_URL,
  },
};

export function getAppUrl(key: AppKey): string {
  return resolveAppUrl(key, APP_URL_OPTIONS);
}

export { isExternalUrl };
