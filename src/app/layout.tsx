import type { Metadata } from 'next';
import { Noto_Sans_TC, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/types';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const notoTc = Noto_Sans_TC({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-noto-tc',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'iEA 人格圖鑑｜個人認知能動性測驗',
    template: '%s',
  },
  description:
    '透過 36 題 iEA 認知能動性心理測驗（知識建構 E × 探究調控 R），解鎖你的專屬像素人格與深度分析報告。',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant-TW" className={`${jakarta.variable} ${notoTc.variable}`}>
      <body>{children}</body>
    </html>
  );
}
