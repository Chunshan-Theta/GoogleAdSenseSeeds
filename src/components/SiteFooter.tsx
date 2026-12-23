import Link from 'next/link';
import { getDictionary, localePath } from '@/lib/i18n';
import { Locale } from '@/lib/types';

interface SiteFooterProps {
  locale: Locale;
}

export function SiteFooter({ locale }: SiteFooterProps) {
  const t = getDictionary(locale);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-title">{t.brand}</div>
            <p style={{ margin: 0, fontSize: '0.9rem', color: '#b4c7d1', maxWidth: 380 }}>
              {t.footer.tagline}
            </p>
          </div>
          <div>
            <div className="footer-title">{t.footer.explore}</div>
            <Link href={localePath(locale, '/')} className="footer-link">
              {t.nav.home}
            </Link>
            <Link href={localePath(locale, '/quiz')} className="footer-link">
              {t.nav.quiz}
            </Link>
            <Link href={localePath(locale, '/types')} className="footer-link">
              {t.nav.types}
            </Link>
            <Link href={localePath(locale, '/history')} className="footer-link">
              {t.nav.history}
            </Link>
            <Link href={localePath(locale, '/admin')} className="footer-link">
              {t.nav.admin}
            </Link>
          </div>
          <div>
            <div className="footer-title">{t.footer.resources}</div>
            <a href="/llms.txt" className="footer-link">
              {t.footer.llmsLink}
            </a>
            <a href="/llms-full.txt" className="footer-link">
              llms-full.txt
            </a>
            <a href="/sitemap.xml" className="footer-link">
              {t.footer.sitemapLink}
            </a>
            <a href="/robots.txt" className="footer-link">
              robots.txt
            </a>
          </div>
        </div>
        <div className="footer-bottom">{t.footer.rights}</div>
      </div>
    </footer>
  );
}
