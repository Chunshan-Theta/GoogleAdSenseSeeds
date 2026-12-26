import React from 'react';
import Head from 'next/head';
import { LOCALE_MAP, SUPPORTED_LOCALES, type SupportedLocale } from '../lib/i18n';

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  locale?: SupportedLocale;
  includeAlternates?: boolean;
  keywords?: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function getSiteBaseUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (envUrl) return envUrl.replace(/\/+$/, '');
  return 'https://dokploy.dev.lazyinwork.com';
}

export function SeoHead({
  title,
  description,
  path = '/',
  locale = 'zh-hant',
  includeAlternates = false,
  keywords = '磨圓石頭滾出去, 丸めて転がして, Three.js 3D game, browser game, 免費網頁小遊戲, stone polishing game, HTML5 games',
  jsonLd,
}: SeoHeadProps) {
  const baseUrl = getSiteBaseUrl();
  const canonicalUrl = `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
  const localeInfo = LOCALE_MAP[locale];
  const schemas = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
      <meta name="googlebot" content="index, follow" />
      <meta name="author" content="CAEN Games" />
      <meta name="theme-color" content="#d96b43" />

      <link rel="canonical" href={canonicalUrl} />

      {includeAlternates && (
        <>
          {SUPPORTED_LOCALES.map((loc) => (
            <link
              key={loc.code}
              rel="alternate"
              hrefLang={loc.htmlLang}
              href={`${baseUrl}${loc.routePath}`}
            />
          ))}
          <link
            rel="alternate"
            hrefLang="x-default"
            href={`${baseUrl}/zh-hant/marumete-korogashite`}
          />
        </>
      )}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="CAEN Games" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content={localeInfo.ogLocale} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {/* AI Engine & Structured Data (JSON-LD) */}
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Head>
  );
}
