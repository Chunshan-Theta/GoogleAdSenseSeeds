import { TypesMatrixView } from '@/components/pages/TypesMatrixView';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';

const t = getDictionary('zh-TW');

export const metadata = buildPageMetadata({
  title: t.seo.typesTitle,
  description: t.seo.typesDesc,
  path: '/types',
  locale: 'zh-TW',
});

export default function TypesPage() {
  return <TypesMatrixView locale="zh-TW" />;
}
