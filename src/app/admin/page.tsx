import { AdminDashboard } from '@/components/AdminDashboard';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { isAdminAuthenticated } from '@/lib/auth';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: '後台管理｜iEA 人格圖鑑',
  description: 'iEA 認知能動性測驗紀錄後台管理系統。',
  path: '/admin',
  locale: 'zh-TW',
  noIndex: true,
});

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  return (
    <>
      <SiteHeader locale="zh-TW" currentPath="/admin" />
      <AdminDashboard locale="zh-TW" initialAuthenticated={authed} />
      <SiteFooter locale="zh-TW" />
    </>
  );
}
