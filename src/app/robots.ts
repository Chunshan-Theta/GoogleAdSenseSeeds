import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/types';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/en/admin', '/api/admin', '/result/', '/en/result/', '/history', '/en/history'],
      },
      {
        userAgent: ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'],
        allow: ['/', '/en', '/types', '/en/types', '/llms.txt', '/llms-full.txt'],
        disallow: ['/admin', '/en/admin', '/api/admin', '/result/', '/en/result/', '/history', '/en/history'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
