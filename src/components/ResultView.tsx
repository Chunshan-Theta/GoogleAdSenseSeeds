'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Compass, RefreshCw } from 'lucide-react';
import { getDictionary, localePath } from '@/lib/i18n';
import { FACET_LABELS, SUB_DIMENSIONS, normalizePercent } from '@/lib/questions';
import { Facet, Locale, PERSONA_TYPES, SubDimension, TypeId } from '@/lib/types';
import { PixelAvatar } from './PixelAvatar';

export interface PublicResultData {
  id?: string;
  createdAt?: string;
  typeId: TypeId;
  eLevel: string;
  rLevel: string;
  eScore?: number;
  rScore?: number;
  ePercent?: number;
  rPercent?: number;
  subScores?: Record<SubDimension, number>;
  facetScores?: Record<Facet, number>;
}

interface ResultViewProps {
  locale: Locale;
  data: PublicResultData;
  isPersonalResult?: boolean;
}

export function ResultView({ locale, data, isPersonalResult = false }: ResultViewProps) {
  const t = getDictionary(locale);
  const persona = PERSONA_TYPES[data.typeId];
  const content = persona.content[locale];
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  }

  const sectionOrder: Array<{ key: keyof typeof t.result.sections; full?: boolean }> = [
    { key: 'introduction', full: true },
    { key: 'strengths_and_growth_edges' },
    { key: 'information_and_advice_style' },
    { key: 'peer_collaboration' },
    { key: 'knowledge_guidance' },
    { key: 'inquiry_roles' },
    { key: 'inquiry_habits' },
    { key: 'conclusion_and_growth', full: true },
  ];

  return (
    <div>
      <section
        className="profile-hero"
        style={{
          background: `radial-gradient(circle at 85% 20%, ${persona.palette.secondary}26, transparent 48%), ${persona.palette.surface}`,
        }}
      >
        <div className="container">
          <div className="profile-hero-inner">
            <PixelAvatar typeId={data.typeId} size={146} showFrame />
            <div className="profile-hero-text">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span
                  className="type-code"
                  style={{ background: `${persona.palette.primary}18`, color: persona.palette.primary }}
                >
                  {data.typeId}
                </span>
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                  {isPersonalResult ? t.result.yourType : content.shortTag}
                </span>
              </div>
              <h1 style={{ color: persona.palette.primaryDark }}>{content.name}</h1>
              <p style={{ margin: '0 0 8px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                {content.englishCode} · {content.shortTag}
              </p>
              <div className="profile-keywords">
                {content.keywords.map((kw) => (
                  <span key={kw} className="keyword-tag">
                    #{kw}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopy}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? t.result.copied : t.result.copyLink}
                </button>
                <Link href={localePath(locale, '/quiz')} className="btn btn-primary btn-sm">
                  <RefreshCw size={15} />
                  {t.result.retake}
                </Link>
                <Link href={localePath(locale, '/types')} className="btn btn-ghost btn-sm">
                  <Compass size={15} />
                  {t.result.exploreAll}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="container" style={{ paddingTop: 36, paddingBottom: 40 }}>
        {typeof data.eScore === 'number' && typeof data.rScore === 'number' ? (
          <section className="score-panel">
            <h2 style={{ margin: '0 0 20px', fontSize: '1.3rem' }}>{t.result.scoreBreakdown}</h2>

            <div className="axis-bar-block">
              <div className="axis-bar-head">
                <span>
                  {t.result.eDimension} — {data.eLevel}
                </span>
                <span>
                  {data.eScore.toFixed(2)} / 5.00 ({data.ePercent ?? normalizePercent(data.eScore)}%)
                </span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${data.ePercent ?? normalizePercent(data.eScore)}%`,
                    background: `linear-gradient(90deg, ${persona.palette.secondary}, ${persona.palette.primary})`,
                  }}
                />
              </div>
            </div>

            <div className="axis-bar-block">
              <div className="axis-bar-head">
                <span>
                  {t.result.rDimension} — {data.rLevel}
                </span>
                <span>
                  {data.rScore.toFixed(2)} / 5.00 ({data.rPercent ?? normalizePercent(data.rScore)}%)
                </span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${data.rPercent ?? normalizePercent(data.rScore)}%`,
                    background: `linear-gradient(90deg, #E9B949, ${persona.palette.accent})`,
                  }}
                />
              </div>
            </div>

            {data.subScores ? (
              <div style={{ marginTop: 26 }}>
                <h3 style={{ margin: '0 0 12px', fontSize: '1rem', color: 'var(--text-secondary)' }}>
                  {t.result.subDimensions}
                </h3>
                <div className="sub-bars-grid">
                  {SUB_DIMENSIONS.map((meta) => {
                    const val = data.subScores![meta.id];
                    const pct = normalizePercent(val);
                    return (
                      <div key={meta.id}>
                        <div className="axis-bar-head" style={{ fontSize: '0.86rem' }}>
                          <span>
                            {meta.id} · {meta.label[locale]}
                          </span>
                          <span>{val.toFixed(2)}</span>
                        </div>
                        <div className="bar-track" style={{ height: 10 }}>
                          <div
                            className="bar-fill"
                            style={{
                              width: `${pct}%`,
                              background: meta.dimension === 'E' ? '#2d6a7e' : '#e07a5f',
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {data.facetScores ? (
              <div style={{ marginTop: 26 }}>
                <h3 style={{ margin: '0 0 12px', fontSize: '1rem', color: 'var(--text-secondary)' }}>
                  {t.result.facets}
                </h3>
                <div className="facets-grid">
                  {(['d', 'c', 'p'] as Facet[]).map((facet) => {
                    const val = data.facetScores![facet];
                    return (
                      <div key={facet} className="facet-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                          <strong>{FACET_LABELS[facet][locale]}</strong>
                          <span className="type-code" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>
                            {val.toFixed(2)}
                          </span>
                        </div>
                        <div className="bar-track" style={{ height: 8 }}>
                          <div
                            className="bar-fill"
                            style={{ width: `${normalizePercent(val)}%`, background: 'var(--secondary)' }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </section>
        ) : null}

        <section className="narrative-grid">
          {sectionOrder.map(({ key, full }) => (
            <article key={key} className={`narrative-card ${full ? 'full' : ''}`}>
              <h2>{t.result.sections[key]}</h2>
              <p>{content[key]}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
