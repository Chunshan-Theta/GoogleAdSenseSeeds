import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/types';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/en/admin', '/api/admin', '/result/', '/en/result/'],
      },
      {
        userAgent: ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'],
        allow: ['/', '/en', '/types', '/en/types', '/llms.txt', '/llms-full.txt'],
        disallow: ['/admin', '/en/admin', '/api/admin', '/result/', '/en/result/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
