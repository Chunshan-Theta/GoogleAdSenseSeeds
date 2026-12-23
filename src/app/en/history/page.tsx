import { HistoryClient } from '@/components/HistoryClient';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';

const t = getDictionary('en');

export const metadata = buildPageMetadata({
  title: t.history.pageTitle,
  description: t.history.pageDesc,
  path: '/history',
  locale: 'en',
  noIndex: true,
});

export default function EnglishHistoryPage() {
  return (
    <>
      <SiteHeader locale="en" currentPath="/history" />
      <HistoryClient locale="en" />
      <SiteFooter locale="en" />
    </>
  );
}
