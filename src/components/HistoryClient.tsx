'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, LogOut, Mail } from 'lucide-react';
import { getDictionary, localePath } from '@/lib/i18n';
import { Facet, Locale, PERSONA_TYPES, SubDimension, TypeId } from '@/lib/types';
import { PixelAvatar } from './PixelAvatar';

const STORAGE_EMAIL_KEY = 'iea_user_email';

interface HistoryItem {
  id: string;
  createdAt: string;
  locale: Locale;
  typeId: TypeId;
  eLevel: string;
  rLevel: string;
  eScore: number;
  rScore: number;
  ePercent: number;
  rPercent: number;
  subScores: Record<SubDimension, number>;
  facetScores: Record<Facet, number>;
}

interface HistoryClientProps {
  locale: Locale;
}

function formatDelta(val: number): string {
  const sign = val > 0 ? '+' : '';
  return `${sign}${val.toFixed(2)}`;
}

export function HistoryClient({ locale }: HistoryClientProps) {
  const t = getDictionary(locale);
  const [emailInput, setEmailInput] = useState('');
  const [activeEmail, setActiveEmail] = useState('');
  const [records, setRecords] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const loadHistory = useCallback(async (email: string) => {
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(res.status === 400 ? t.history.errorEmail : t.history.errorServer);
        return;
      }
      setActiveEmail(data.email);
      setRecords(data.records || []);
      setHasSearched(true);
      try {
        window.localStorage.setItem(STORAGE_EMAIL_KEY, data.email);
      } catch {
        // ignore storage errors
      }
    } catch {
      setError(t.history.errorServer);
    } finally {
      setLoading(false);
    }
  }, [t.history.errorEmail, t.history.errorServer]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_EMAIL_KEY);
      if (saved && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(saved)) {
        setEmailInput(saved);
        loadHistory(saved);
      }
    } catch {
      // ignore
    }
  }, [loadHistory]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = emailInput.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setError(t.history.errorEmail);
      return;
    }
    loadHistory(trimmed);
  }

  function handleSwitchEmail() {
    setActiveEmail('');
    setRecords([]);
    setHasSearched(false);
    setError('');
    try {
      window.localStorage.removeItem(STORAGE_EMAIL_KEY);
    } catch {
      // ignore
    }
  }

  if (!hasSearched) {
    return (
      <main className="container" style={{ paddingTop: 56, paddingBottom: 80 }}>
        <div className="gate-card" style={{ margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 22 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 16,
                background: 'var(--primary-soft)',
                color: 'var(--primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}
            >
              <Mail size={24} />
            </div>
            <h1 style={{ margin: '0 0 8px', fontSize: '1.6rem' }}>{t.history.loginTitle}</h1>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
              {t.history.loginSubtitle}
            </p>
          </div>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="history-email">{t.history.emailLabel}</label>
              <input
                id="history-email"
                type="email"
                className="input"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder={t.history.emailPlaceholder}
                required
                autoComplete="email"
                autoFocus
              />
            </div>
            {error ? <div className="quiz-error" style={{ marginBottom: 14 }}>{error}</div> : null}
            <button
              type="submit"
              id="history-submit-btn"
              className="btn btn-primary btn-lg"
              style={{ width: '100%' }}
              disabled={loading}
            >
              {loading ? t.history.submitting : t.history.submitBtn}
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </main>
    );
  }

  const latest = records[0];
  const earliest = records[records.length - 1];
  const eDelta = records.length >= 2 ? latest.eScore - earliest.eScore : null;
  const rDelta = records.length >= 2 ? latest.rScore - earliest.rScore : null;
  const chronological = [...records].reverse();

  return (
    <main className="container" style={{ paddingTop: 36, paddingBottom: 64 }}>
      <div className="admin-toolbar" style={{ marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: '1.75rem' }}>{t.history.timelineTitle}</h1>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{activeEmail}</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link href={localePath(locale, '/quiz')} className="btn btn-primary btn-sm">
            {t.history.takeQuizBtn}
          </Link>
          <button type="button" className="btn btn-ghost btn-sm" onClick={handleSwitchEmail}>
            <LogOut size={15} />
            {t.history.switchEmail}
          </button>
        </div>
      </div>

      {records.length === 0 ? (
        <div className="admin-card" style={{ textAlign: 'center', padding: '56px 24px' }}>
          <Clock size={36} style={{ color: 'var(--text-muted)', marginBottom: 12 }} />
          <h2 style={{ margin: '0 0 8px' }}>{t.history.noHistoryTitle}</h2>
          <p style={{ margin: '0 auto 24px', maxWidth: 460, color: 'var(--text-secondary)' }}>
            {t.history.noHistoryDesc}
          </p>
          <Link href={localePath(locale, '/quiz')} className="btn btn-primary btn-lg">
            {t.history.takeQuizBtn}
            <ArrowRight size={18} />
          </Link>
        </div>
      ) : (
        <>
          <section className="kpi-grid">
            <div className="kpi-card">
              <div className="kpi-label">{t.history.totalTests}</div>
              <div className="kpi-value">{records.length}</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">{t.history.latestType}</div>
              <div className="kpi-value" style={{ fontSize: '1.25rem' }}>
                {PERSONA_TYPES[latest.typeId].content[locale].name}
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">{t.history.eTrend}</div>
              <div
                className="kpi-value"
                style={{
                  color:
                    eDelta === null
                      ? 'var(--text)'
                      : eDelta > 0
                        ? 'var(--secondary)'
                        : eDelta < 0
                          ? 'var(--accent)'
                          : 'var(--text)',
                }}
              >
                {eDelta === null ? latest.eScore.toFixed(2) : formatDelta(eDelta)}
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">{t.history.rTrend}</div>
              <div
                className="kpi-value"
                style={{
                  color:
                    rDelta === null
                      ? 'var(--text)'
                      : rDelta > 0
                        ? 'var(--secondary)'
                        : rDelta < 0
                          ? 'var(--accent)'
                          : 'var(--text)',
                }}
              >
                {rDelta === null ? latest.rScore.toFixed(2) : formatDelta(rDelta)}
              </div>
            </div>
          </section>

          {records.length >= 2 ? (
            <section className="admin-card" style={{ marginBottom: 24 }}>
              <h2 style={{ margin: '0 0 16px', fontSize: '1.08rem' }}>{t.history.trendTitle}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {chronological.map((item) => {
                  const dateLabel = new Date(item.createdAt).toLocaleDateString(
                    locale === 'zh-TW' ? 'zh-TW' : 'en-US',
                  );
                  return (
                    <div
                      key={item.id}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '110px 1fr',
                        gap: 14,
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                        {dateLabel}
                      </span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.8rem' }}>
                          <span style={{ width: 22, fontWeight: 700, color: 'var(--primary)' }}>E</span>
                          <div className="bar-track" style={{ height: 9, flex: 1 }}>
                            <div
                              className="bar-fill"
                              style={{ width: `${item.ePercent}%`, background: 'var(--primary)' }}
                            />
                          </div>
                          <span style={{ width: 38, textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                            {item.eScore.toFixed(2)}
                          </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.8rem' }}>
                          <span style={{ width: 22, fontWeight: 700, color: 'var(--accent)' }}>R</span>
                          <div className="bar-track" style={{ height: 9, flex: 1 }}>
                            <div
                              className="bar-fill"
                              style={{ width: `${item.rPercent}%`, background: 'var(--accent)' }}
                            />
                          </div>
                          <span style={{ width: 38, textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                            {item.rScore.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}

          <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {records.map((item, idx) => {
              const p = PERSONA_TYPES[item.typeId];
              const c = p.content[locale];
              return (
                <article
                  key={item.id}
                  className="admin-card"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 20,
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16, minWidth: 260, flex: 1 }}>
                    <PixelAvatar typeId={item.typeId} size={60} showFrame animated={false} />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                        <span
                          className="type-code"
                          style={{ background: `${p.palette.primary}18`, color: p.palette.primary }}
                        >
                          {item.typeId}
                        </span>
                        {idx === 0 ? (
                          <span
                            className="type-code"
                            style={{ background: 'var(--secondary-soft)', color: 'var(--secondary)' }}
                          >
                            {t.history.latestBadge}
                          </span>
                        ) : null}
                        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          {new Date(item.createdAt).toLocaleString(locale === 'zh-TW' ? 'zh-TW' : 'en-US')}
                        </span>
                      </div>
                      <h3 style={{ margin: '0 0 6px', fontSize: '1.16rem' }}>{c.name}</h3>
                      <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                        E: {item.eScore.toFixed(2)} ({item.eLevel}) · R: {item.rScore.toFixed(2)} ({item.rLevel})
                      </div>
                    </div>
                  </div>
                  <Link href={localePath(locale, `/result/${item.id}`)} className="btn btn-secondary btn-sm">
                    {t.history.viewReport}
                    <ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </section>
        </>
      )}
    </main>
  );
}
