import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE_CONFIG.dateModified);

  return [
    { url: `${SITE_CONFIG.url}/`, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_CONFIG.url}/chat/`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_CONFIG.url}/ui/`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_CONFIG.url}/demos/ai-rag-studio/`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_CONFIG.url}/demos/ai-agent-flow/`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_CONFIG.url}/demos/taskflow-realtime/`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_CONFIG.url}/demos/pulse-analytics/`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
  ];
}
