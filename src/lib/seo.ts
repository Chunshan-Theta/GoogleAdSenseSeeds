import type { Metadata } from 'next';
import { Locale, SITE_URL } from './types';
import { localePath } from './i18n';

export function buildAlternates(path: string, currentLocale: Locale) {
  const zhUrl = `${SITE_URL}${localePath('zh-TW', path)}`;
  const enUrl = `${SITE_URL}${localePath('en', path)}`;
  return {
    canonical: currentLocale === 'zh-TW' ? zhUrl : enUrl,
    languages: {
      'zh-TW': zhUrl,
      en: enUrl,
      'x-default': zhUrl,
    },
  };
}

export function buildPageMetadata(options: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  noIndex?: boolean;
}): Metadata {
  const { title, description, path, locale, noIndex } = options;
  const canonicalUrl = `${SITE_URL}${localePath(locale, path)}`;

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: buildAlternates(path, locale),
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-snippet': -1,
            'max-image-preview': 'large',
            'max-video-preview': -1,
          },
        },
    openGraph: {
      type: 'website',
      locale: locale === 'zh-TW' ? 'zh_TW' : 'en_US',
      alternateLocale: locale === 'zh-TW' ? ['en_US'] : ['zh_TW'],
      url: canonicalUrl,
      siteName: locale === 'zh-TW' ? 'iEA 人格圖鑑' : 'iEA Persona',
      title,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
