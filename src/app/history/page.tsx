import { HistoryClient } from '@/components/HistoryClient';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';

const t = getDictionary('zh-TW');

export const metadata = buildPageMetadata({
  title: t.history.pageTitle,
  description: t.history.pageDesc,
  path: '/history',
  locale: 'zh-TW',
  noIndex: true,
});

export default function HistoryPage() {
  return (
    <>
      <SiteHeader locale="zh-TW" currentPath="/history" />
      <HistoryClient locale="zh-TW" />
      <SiteFooter locale="zh-TW" />
    </>
  );
}
