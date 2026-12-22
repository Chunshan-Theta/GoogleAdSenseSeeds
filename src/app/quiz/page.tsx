import { QuizClient } from '@/components/QuizClient';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';

const t = getDictionary('zh-TW');

export const metadata = buildPageMetadata({
  title: t.seo.quizTitle,
  description: t.seo.quizDesc,
  path: '/quiz',
  locale: 'zh-TW',
});

export default function QuizPage() {
  return (
    <>
      <SiteHeader locale="zh-TW" currentPath="/quiz" />
      <QuizClient locale="zh-TW" />
      <SiteFooter locale="zh-TW" />
    </>
  );
}
