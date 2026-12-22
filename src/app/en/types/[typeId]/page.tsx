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
  const c = p.content.en;
  return buildPageMetadata({
    title: `${c.name} (${typeId}) | iEA Cognitive Agency Profile`,
    description: c.introduction,
    path: `/types/${typeId}`,
    locale: 'en',
  });
}

export default async function EnglishTypeDetailPage(context: {
  params: Promise<{ typeId: string }>;
}) {
  const { typeId } = await context.params;
  if (!isValidTypeId(typeId)) notFound();
  const p = PERSONA_TYPES[typeId];
  const c = p.content.en;

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${c.name} (${typeId})`,
    description: c.introduction,
    inLanguage: 'en',
    url: `${SITE_URL}/en/types/${typeId}`,
    keywords: c.keywords.join(', '),
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <SiteHeader locale="en" currentPath={`/types/${typeId}`} />
      <ResultView
        locale="en"
        data={{ typeId, eLevel: p.eLevel, rLevel: p.rLevel }}
      />
      <SiteFooter locale="en" />
    </>
  );
}
