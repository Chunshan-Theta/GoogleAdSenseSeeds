import { HomePageView } from '@/components/pages/HomePageView';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';

const t = getDictionary('zh-TW');

export const metadata = buildPageMetadata({
  title: t.seo.homeTitle,
  description: t.seo.homeDesc,
  path: '/',
  locale: 'zh-TW',
});

export default function HomePage() {
  return <HomePageView locale="zh-TW" />;
}
