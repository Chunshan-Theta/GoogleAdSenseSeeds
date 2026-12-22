import { HomePageView } from '@/components/pages/HomePageView';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';

const t = getDictionary('en');

export const metadata = buildPageMetadata({
  title: t.seo.homeTitle,
  description: t.seo.homeDesc,
  path: '/',
  locale: 'en',
});

export default function EnglishHomePage() {
  return <HomePageView locale="en" />;
}
