import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { ResultView } from '@/components/ResultView';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { buildPageMetadata } from '@/lib/seo';
import { PERSONA_TYPES, SITE_URL, TYPE_IDS, isValidTypeId } from '@/lib/types';

export function generateStaticParams() {
  return TYPE_IDS.map((typeId) => ({ typeId }));
}

export async function generateMetadata(context: {
  params: Promise<{ typeId: string }>;
}): Promise<Metadata> {
  const { typeId } = await context.params;
  if (!isValidTypeId(typeId)) return {};
  const p = PERSONA_TYPES[typeId];
  const c = p.content['zh-TW'];
  return buildPageMetadata({
    title: `${c.name}（${typeId}）｜iEA 認知能動性人格解析`,
    description: c.introduction,
    path: `/types/${typeId}`,
    locale: 'zh-TW',
  });
}

export default async function TypeDetailPage(context: {
  params: Promise<{ typeId: string }>;
}) {
  const { typeId } = await context.params;
  if (!isValidTypeId(typeId)) notFound();
  const p = PERSONA_TYPES[typeId];
  const c = p.content['zh-TW'];

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${c.name} (${typeId}) — ${c.englishCode}`,
    description: c.introduction,
    inLanguage: 'zh-TW',
    url: `${SITE_URL}/types/${typeId}`,
    keywords: c.keywords.join(', '),
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <SiteHeader locale="zh-TW" currentPath={`/types/${typeId}`} />
      <ResultView
        locale="zh-TW"
        data={{ typeId, eLevel: p.eLevel, rLevel: p.rLevel }}
      />
      <SiteFooter locale="zh-TW" />
    </>
  );
}
