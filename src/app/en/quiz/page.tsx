import { QuizClient } from '@/components/QuizClient';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';

const t = getDictionary('en');

export const metadata = buildPageMetadata({
  title: t.seo.quizTitle,
  description: t.seo.quizDesc,
  path: '/quiz',
  locale: 'en',
});

export default function EnglishQuizPage() {
  return (
    <>
      <SiteHeader locale="en" currentPath="/quiz" />
      <QuizClient locale="en" />
      <SiteFooter locale="en" />
    </>
  );
}
