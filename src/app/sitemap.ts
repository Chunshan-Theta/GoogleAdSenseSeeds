import type { MetadataRoute } from 'next';
import { SITE_URL, TYPE_IDS } from '@/lib/types';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const basePaths = ['', '/quiz', '/types', ...TYPE_IDS.map((id) => `/types/${id}`)];

  const entries: MetadataRoute.Sitemap = [];
  for (const path of basePaths) {
    const zhUrl = `${SITE_URL}${path || '/'}`;
    const enUrl = `${SITE_URL}/en${path}`;
    entries.push({
      url: zhUrl,
      lastModified: now,
      changeFrequency: path === '' ? 'weekly' : 'monthly',
      priority: path === '' ? 1 : path === '/quiz' ? 0.9 : 0.8,
      alternates: {
        languages: {
          'zh-TW': zhUrl,
          en: enUrl,
        },
      },
    });
    entries.push({
      url: enUrl,
      lastModified: now,
      changeFrequency: path === '' ? 'weekly' : 'monthly',
      priority: path === '' ? 0.9 : 0.75,
      alternates: {
        languages: {
          'zh-TW': zhUrl,
          en: enUrl,
        },
      },
    });
  }

  return entries;
}
