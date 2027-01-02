export type AppKey = 'root' | 'ui' | 'rag' | 'agent' | 'taskflow' | 'analytics';

export const DEFAULT_APP_ORIGINS: Record<AppKey, string> = {
  root: 'https://esgantall.vercel.app',
  ui: 'https://esgantall-ui.vercel.app',
  rag: 'https://esgantall-ai-rag-studio.vercel.app',
  agent: 'https://esgantall-ai-agent-flow.vercel.app',
  taskflow: 'https://esgantall-taskflow.vercel.app',
  analytics: 'https://esgantall-pulse-analytics.vercel.app',
};

export const APP_PATHS: Record<AppKey, string> = {
  root: '/',
  ui: '/ui/',
  rag: '/demos/ai-rag-studio/',
  agent: '/demos/ai-agent-flow/',
  taskflow: '/demos/taskflow-realtime/',
  analytics: '/demos/pulse-analytics/',
};

export interface AppUrlOptions {
  useVercelUrls?: boolean;
  origins?: Partial<Record<AppKey, string>>;
}

function cleanOrigin(value?: string): string {
  return value ? value.trim().replace(/\/+$/, '') : '';
}

export function resolveAppUrl(key: AppKey, options?: AppUrlOptions): string {
  const path = APP_PATHS[key];
  if (!options?.useVercelUrls) {
    return path;
  }
  const origin = cleanOrigin(options.origins?.[key]) || DEFAULT_APP_ORIGINS[key];
  return `${origin}${path}`;
}

export function isExternalUrl(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
