import Link from 'next/link';
import { ResultView } from '@/components/ResultView';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { getSubmissionById } from '@/lib/db';
import { getDictionary, localePath } from '@/lib/i18n';
import { normalizePercent } from '@/lib/questions';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const t = getDictionary('zh-TW');

export const metadata = buildPageMetadata({
  title: t.seo.resultTitle,
  description: t.seo.resultDesc,
  path: '/result',
  locale: 'zh-TW',
  noIndex: true,
});

export default async function ResultDetailPage(context: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await context.params;
  const record = getSubmissionById(id);

  if (!record) {
    return (
      <>
        <SiteHeader locale="zh-TW" currentPath="/result" />
        <main className="container-narrow" style={{ padding: '80px 24px', textAlign: 'center' }}>
          <h1>{t.result.noResultTitle}</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>{t.result.noResultDesc}</p>
          <Link href={localePath('zh-TW', '/quiz')} className="btn btn-primary btn-lg">
            {t.hero.ctaPrimary}
          </Link>
        </main>
        <SiteFooter locale="zh-TW" />
      </>
    );
  }

  return (
    <>
      <SiteHeader locale="zh-TW" currentPath={`/result/${id}`} />
      <ResultView
        locale="zh-TW"
        isPersonalResult
        data={{
          id: record.id,
          createdAt: record.createdAt,
          typeId: record.typeId,
          eLevel: record.eLevel,
          rLevel: record.rLevel,
          eScore: record.eScore,
          rScore: record.rScore,
          ePercent: normalizePercent(record.eScore),
          rPercent: normalizePercent(record.rScore),
          subScores: record.subScores,
          facetScores: record.facetScores,
        }}
      />
      <SiteFooter locale="zh-TW" />
    </>
  );
}
