import type { GetServerSideProps } from 'next';
import { getSiteBaseUrl } from '../components/SeoHead';
import { SUPPORTED_LOCALES } from '../lib/i18n';
import { readStore } from '../lib/storage';

export default function Sitemap() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ res, req }) => {
  const proto = (req.headers['x-forwarded-proto'] as string) || 'https';
  const host = req.headers.host;
  const baseUrl = host ? `${proto}://${host}` : getSiteBaseUrl();
  const store = readStore();
  const now = new Date().toISOString();

  const staticPaths = [
    '/',
    '/zh-hant/marumete-korogashite',
    '/ja/marumete-korogashite',
    '/en/marumete-korogashite',
    '/zh-hans/marumete-korogashite',
    '/games',
    '/publish',
    '/leaderboard',
    '/achievements',
  ];

  const gamePaths = store.games
    .filter((g) => g.status === 'published' && g.slug !== 'marumete-korogashite')
    .map((g) => `/games/${g.slug}`);

  const allUrls = [...staticPaths, ...gamePaths];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allUrls
  .map((path) => {
    const isMainGame = path === '/' || path.endsWith('/marumete-korogashite');
    const alternates = isMainGame
      ? SUPPORTED_LOCALES.map(
          (l) =>
            `    <xhtml:link rel="alternate" hreflang="${l.htmlLang}" href="${baseUrl}${l.routePath}" />`,
        ).join('\n')
      : '';
    return `  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${isMainGame ? 'daily' : 'weekly'}</changefreq>
    <priority>${path === '/' ? '1.0' : isMainGame ? '0.9' : '0.7'}</priority>
${alternates}
  </url>`;
  })
  .join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.write(xml);
  res.end();

  return { props: {} };
};
