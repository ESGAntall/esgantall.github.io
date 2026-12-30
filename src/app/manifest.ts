import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/seo';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.defaultTitle,
    short_name: SITE_CONFIG.name,
    description: SITE_CONFIG.defaultDescription,
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0E17',
    theme_color: '#0A0E17',
    lang: 'vi',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
