import Link from 'next/link';
import { Globe } from 'lucide-react';
import { getDictionary, localePath } from '@/lib/i18n';
import { Locale } from '@/lib/types';
import { PixelAvatar } from './PixelAvatar';

interface SiteHeaderProps {
  locale: Locale;
  currentPath: string;
}

export function SiteHeader({ locale, currentPath }: SiteHeaderProps) {
  const t = getDictionary(locale);
  const otherLocale: Locale = locale === 'zh-TW' ? 'en' : 'zh-TW';
  const switchHref = localePath(otherLocale, currentPath);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={localePath(locale, '/')} className="brand-link">
          <PixelAvatar typeId="E-H_R-H" size={34} animated={false} />
          <div>
            <div className="brand-title">{t.brand}</div>
            <div className="brand-sub">{t.brandSubtitle}</div>
          </div>
        </Link>

        <nav className="header-nav" aria-label="Primary navigation">
          <Link href={localePath(locale, '/')} className="nav-link nav-hide-sm">
            {t.nav.home}
          </Link>
          <Link href={localePath(locale, '/types')} className="nav-link nav-hide-sm">
            {t.nav.types}
          </Link>
          <Link href={localePath(locale, '/history')} className="nav-link nav-hide-sm">
            {t.nav.history}
          </Link>
          <Link href={switchHref} className="lang-btn" hrefLang={otherLocale}>
            <Globe size={14} />
            <span>{t.nav.switchLang}</span>
          </Link>
          <Link href={localePath(locale, '/quiz')} className="btn btn-primary btn-sm">
            {t.nav.startTest}
          </Link>
        </nav>
      </div>
    </header>
  );
}
