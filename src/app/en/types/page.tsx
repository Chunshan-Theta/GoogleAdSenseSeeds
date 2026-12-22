import { TypesMatrixView } from '@/components/pages/TypesMatrixView';
import { getDictionary } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';

const t = getDictionary('en');

export const metadata = buildPageMetadata({
  title: t.seo.typesTitle,
  description: t.seo.typesDesc,
  path: '/types',
  locale: 'en',
});

export default function EnglishTypesPage() {
  return <TypesMatrixView locale="en" />;
}
