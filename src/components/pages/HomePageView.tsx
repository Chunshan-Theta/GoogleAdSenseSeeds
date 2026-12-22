import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { getDictionary, localePath } from '@/lib/i18n';
import { Locale, PERSONA_TYPES, SITE_URL, TYPE_IDS } from '@/lib/types';
import { PixelAvatar } from '@/components/PixelAvatar';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { JsonLd } from '@/components/JsonLd';

interface HomePageViewProps {
  locale: Locale;
}

export function HomePageView({ locale }: HomePageViewProps) {
  const t = getDictionary(locale);

  const webSiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: t.brand,
    url: `${SITE_URL}${localePath(locale, '/')}`,
    inLanguage: locale,
    description: t.seo.homeDesc,
  };

  const quizLd = {
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: t.quiz.title,
    description: t.seo.quizDesc,
    inLanguage: locale,
    educationalLevel: 'General',
    numberOfQuestions: 36,
    about: {
      '@type': 'Thing',
      name: 'Individual Epistemic Agency (iEA)',
    },
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={webSiteLd} />
      <JsonLd data={quizLd} />
      <JsonLd data={faqLd} />
      <SiteHeader locale={locale} currentPath="/" />

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="hero-eyebrow">{t.hero.eyebrow}</span>
              <h1 className="hero-title">{t.hero.title}</h1>
              <p className="hero-subtitle">{t.hero.subtitle}</p>
              <div className="hero-actions">
                <Link href={localePath(locale, '/quiz')} className="btn btn-primary btn-lg">
                  {t.hero.ctaPrimary}
                  <ArrowRight size={19} />
                </Link>
                <Link href={localePath(locale, '/types')} className="btn btn-secondary btn-lg">
                  {t.hero.ctaSecondary}
                </Link>
              </div>
              <div className="hero-stats">
                <div>
                  <div className="stat-val">{t.hero.stat1Val}</div>
                  <div className="stat-label">{t.hero.stat1Label}</div>
                </div>
                <div>
                  <div className="stat-val">{t.hero.stat2Val}</div>
                  <div className="stat-label">{t.hero.stat2Label}</div>
                </div>
                <div>
                  <div className="stat-val">{t.hero.stat3Val}</div>
                  <div className="stat-label">{t.hero.stat3Label}</div>
                </div>
              </div>
            </div>

            <div className="pixel-stage" aria-label={t.typesSection.title}>
              <div className="pixel-stage-grid">
                {TYPE_IDS.map((tid) => {
                  const p = PERSONA_TYPES[tid];
                  return (
                    <Link
                      key={tid}
                      href={localePath(locale, `/types/${tid}`)}
                      className="stage-tile"
                      style={{ background: p.palette.surface, borderColor: `${p.palette.primary}28` }}
                    >
                      <PixelAvatar typeId={tid} size={56} />
                      <span className="stage-name">{p.content[locale].name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">{t.howItWorks.title}</h2>
              <p className="section-subtitle">{t.howItWorks.subtitle}</p>
            </div>
            <div className="steps-grid">
              {t.howItWorks.steps.map((step, i) => (
                <article key={step.title} className="step-card">
                  <div className="step-num">0{i + 1}</div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">{t.dimensions.title}</h2>
              <p className="section-subtitle">{t.dimensions.subtitle}</p>
            </div>

            <div className="dim-grid">
              <article className="dim-card">
                <h3>{t.dimensions.eTitle}</h3>
                <div className="dim-code">{t.dimensions.eCode}</div>
                <p>{t.dimensions.eDesc}</p>
                <div className="dim-spectrum">
                  <span style={{ color: 'var(--accent)' }}>{t.dimensions.eLow}</span>
                  <div className="spectrum-track" />
                  <span style={{ color: 'var(--primary)' }}>{t.dimensions.eHigh}</span>
                </div>
              </article>

              <article className="dim-card">
                <h3>{t.dimensions.rTitle}</h3>
                <div className="dim-code">{t.dimensions.rCode}</div>
                <p>{t.dimensions.rDesc}</p>
                <div className="dim-spectrum">
                  <span style={{ color: 'var(--accent)' }}>{t.dimensions.rLow}</span>
                  <div className="spectrum-track" />
                  <span style={{ color: 'var(--primary)' }}>{t.dimensions.rHigh}</span>
                </div>
              </article>
            </div>

            <h3 style={{ textAlign: 'center', margin: '30px 0 16px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
              {t.dimensions.facetsTitle}
            </h3>
            <div className="facets-grid">
              {t.dimensions.facets.map((f) => (
                <div key={f.code} className="facet-card">
                  <h4>
                    <span className="type-code" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>
                      {f.code}
                    </span>
                    <span>{f.name}</span>
                  </h4>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">{t.typesSection.title}</h2>
              <p className="section-subtitle">{t.typesSection.subtitle}</p>
            </div>

            <div className="types-grid">
              {TYPE_IDS.map((tid) => {
                const p = PERSONA_TYPES[tid];
                const c = p.content[locale];
                return (
                  <Link key={tid} href={localePath(locale, `/types/${tid}`)} className="type-card">
                    <div className="type-card-top">
                      <PixelAvatar typeId={tid} size={64} showFrame animated={false} />
                      <div>
                        <span
                          className="type-code"
                          style={{ background: `${p.palette.primary}16`, color: p.palette.primary }}
                        >
                          {tid}
                        </span>
                        <h3>{c.name}</h3>
                        <div className="type-card-tag">{c.shortTag}</div>
                      </div>
                    </div>
                    <p className="type-card-desc">{c.introduction}</p>
                    <span className="type-card-cta">
                      {t.typesSection.viewProfile} <ArrowRight size={15} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">{t.faq.title}</h2>
            </div>
            <div className="faq-list">
              {t.faq.items.map((item) => (
                <details key={item.q} className="faq-item">
                  <summary>
                    <span>{item.q}</span>
                    <ChevronDown size={18} style={{ flexShrink: 0, color: 'var(--text-muted)' }} />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
