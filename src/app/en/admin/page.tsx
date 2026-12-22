import { AdminDashboard } from '@/components/AdminDashboard';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { isAdminAuthenticated } from '@/lib/auth';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Admin Dashboard | iEA Persona',
  description: 'iEA Cognitive Agency quiz records management dashboard.',
  path: '/admin',
  locale: 'en',
  noIndex: true,
});

export default async function EnglishAdminPage() {
  const authed = await isAdminAuthenticated();
  return (
    <>
      <SiteHeader locale="en" currentPath="/admin" />
      <AdminDashboard locale="en" initialAuthenticated={authed} />
      <SiteFooter locale="en" />
    </>
  );
}
