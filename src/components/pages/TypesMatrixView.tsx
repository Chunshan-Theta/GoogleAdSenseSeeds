import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getDictionary, localePath } from '@/lib/i18n';
import { DimensionLevel, Locale, MATRIX_COLS, MATRIX_ROWS, PERSONA_TYPES, TYPE_IDS, getTypeId } from '@/lib/types';
import { PixelAvatar } from '@/components/PixelAvatar';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

interface TypesMatrixViewProps {
  locale: Locale;
}

export function TypesMatrixView({ locale }: TypesMatrixViewProps) {
  const t = getDictionary(locale);

  const levelLabel = (lvl: DimensionLevel) =>
    lvl === 'H' ? t.typesSection.levelH : lvl === 'M' ? t.typesSection.levelM : t.typesSection.levelL;

  return (
    <>
      <SiteHeader locale={locale} currentPath="/types" />
      <main>
        <section className="quiz-hero">
          <div className="container" style={{ textAlign: 'center' }}>
            <h1>{t.typesSection.matrixTitle}</h1>
            <p style={{ maxWidth: 680, margin: '0 auto 20px' }}>{t.typesSection.matrixSubtitle}</p>
            <Link href={localePath(locale, '/quiz')} className="btn btn-primary">
              {t.hero.ctaPrimary} <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="matrix-wrap">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th className="matrix-row-head">
                      {t.typesSection.axisE} ↓ / {t.typesSection.axisR} →
                    </th>
                    {MATRIX_COLS.map((rLvl) => (
                      <th key={rLvl} className="matrix-th">
                        {t.typesSection.axisR} {levelLabel(rLvl)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MATRIX_ROWS.map((eLvl) => (
                    <tr key={eLvl}>
                      <th className="matrix-row-head">
                        {t.typesSection.axisE}
                        <br />
                        {levelLabel(eLvl)}
                      </th>
                      {MATRIX_COLS.map((rLvl) => {
                        const tid = getTypeId(eLvl, rLvl);
                        const p = PERSONA_TYPES[tid];
                        const c = p.content[locale];
                        return (
                          <td key={tid} style={{ width: '28%' }}>
                            <Link
                              href={localePath(locale, `/types/${tid}`)}
                              className="type-card"
                              style={{ background: p.palette.surface, borderColor: `${p.palette.primary}30`, alignItems: 'center', textAlign: 'center' }}
                            >
                              <PixelAvatar typeId={tid} size={74} />
                              <span
                                className="type-code"
                                style={{ background: `${p.palette.primary}18`, color: p.palette.primary }}
                              >
                                {tid}
                              </span>
                              <h3 style={{ margin: 0 }}>{c.name}</h3>
                              <span className="type-card-tag">{c.englishCode}</span>
                            </Link>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="types-grid" style={{ marginTop: 48 }}>
              {TYPE_IDS.map((tid) => {
                const p = PERSONA_TYPES[tid];
                const c = p.content[locale];
                return (
                  <Link key={tid} href={localePath(locale, `/types/${tid}`)} className="type-card">
                    <div className="type-card-top">
                      <PixelAvatar typeId={tid} size={60} showFrame animated={false} />
                      <div>
                        <span className="type-code" style={{ background: `${p.palette.primary}16`, color: p.palette.primary }}>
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
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
