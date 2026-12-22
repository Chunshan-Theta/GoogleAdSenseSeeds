'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Download, Eye, Lock, LogOut, Search, Trash2, X } from 'lucide-react';
import { getDictionary } from '@/lib/i18n';
import { QUESTIONS } from '@/lib/questions';
import { Locale, PERSONA_TYPES, TYPE_IDS, TypeId } from '@/lib/types';

interface SubmissionItem {
  id: string;
  createdAt: string;
  email: string;
  age: number;
  gender: string;
  locale: Locale;
  typeId: TypeId;
  eLevel: string;
  rLevel: string;
  eScore: number;
  rScore: number;
  subScores: Record<string, number>;
  facetScores: Record<string, number>;
  answers: Record<string, number>;
}

interface StatsData {
  total: number;
  avgE: number;
  avgR: number;
  byType: { typeId: TypeId; count: number }[];
  byGender: { gender: string; count: number }[];
  byAge: { band: string; count: number }[];
}

interface AdminDashboardProps {
  locale: Locale;
  initialAuthenticated: boolean;
}

export function AdminDashboard({ locale, initialAuthenticated }: AdminDashboardProps) {
  const t = getDictionary(locale);
  const [authed, setAuthed] = useState(initialAuthenticated);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [submissions, setSubmissions] = useState<SubmissionItem[]>([]);
  const [stats, setStats] = useState<StatsData | null>(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<SubmissionItem | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (typeFilter !== 'ALL') params.set('typeId', typeFilter);
      const res = await fetch(`/api/admin/submissions?${params.toString()}`, {
        cache: 'no-store',
      });
      if (res.status === 401) {
        setAuthed(false);
        return;
      }
      const data = await res.json();
      setSubmissions(data.submissions || []);
      setStats(data.stats || null);
    } finally {
      setLoading(false);
    }
  }, [search, typeFilter]);

  useEffect(() => {
    if (authed) {
      fetchData();
    }
  }, [authed, fetchData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setLoginError(t.admin.wrongPassword);
        return;
      }
      setPassword('');
      setAuthed(true);
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAuthed(false);
    setSubmissions([]);
    setStats(null);
  }

  async function handleDelete(id: string) {
    if (!window.confirm(t.admin.deleteConfirm)) return;
    const res = await fetch(`/api/admin/submissions/${id}`, { method: 'DELETE' });
    if (res.ok) {
      if (selected?.id === id) setSelected(null);
      fetchData();
    }
  }

  if (!authed) {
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
              <Lock size={24} />
            </div>
            <h1 style={{ margin: '0 0 6px', fontSize: '1.6rem' }}>{t.admin.loginTitle}</h1>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
              {t.admin.loginSubtitle}
            </p>
          </div>
          <form onSubmit={handleLogin}>
            <div className="form-field">
              <label htmlFor="admin-password">{t.admin.passwordLabel}</label>
              <input
                id="admin-password"
                type="password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.admin.passwordPlaceholder}
                required
                autoFocus
              />
            </div>
            {loginError ? <div className="quiz-error" style={{ marginBottom: 14 }}>{loginError}</div> : null}
            <button
              type="submit"
              id="admin-login-btn"
              className="btn btn-primary btn-lg"
              style={{ width: '100%' }}
              disabled={loggingIn}
            >
              {t.admin.loginBtn}
            </button>
          </form>
        </div>
      </main>
    );
  }

  const maxTypeCount = Math.max(1, ...(stats?.byType.map((x) => x.count) || [1]));
  const topTypeId = stats?.byType[0]?.typeId;
  const genderLabelMap = Object.fromEntries(t.gate.genderOptions.map((g) => [g.value, g.label]));

  return (
    <main className="container" style={{ paddingTop: 36, paddingBottom: 64 }}>
      <div className="admin-toolbar" style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: '1.75rem' }}>{t.admin.title}</h1>
        <div style={{ display: 'flex', gap: 10 }}>
          <a href="/api/admin/export" className="btn btn-secondary btn-sm">
            <Download size={15} />
            {t.admin.exportCsv}
          </a>
          <button type="button" className="btn btn-ghost btn-sm" onClick={handleLogout}>
            <LogOut size={15} />
            {t.admin.logout}
          </button>
        </div>
      </div>

      <section className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">{t.admin.totalRecords}</div>
          <div className="kpi-value">{stats?.total ?? 0}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">{t.admin.avgE}</div>
          <div className="kpi-value">{stats ? stats.avgE.toFixed(2) : '0.00'}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">{t.admin.avgR}</div>
          <div className="kpi-value">{stats ? stats.avgR.toFixed(2) : '0.00'}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">{t.admin.topType}</div>
          <div className="kpi-value" style={{ fontSize: '1.25rem' }}>
            {topTypeId ? PERSONA_TYPES[topTypeId].content[locale].name : '-'}
          </div>
        </div>
      </section>

      <section className="admin-charts">
        <div className="admin-card">
          <h2 style={{ margin: '0 0 14px', fontSize: '1.05rem' }}>{t.admin.distribution}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {TYPE_IDS.map((tid) => {
              const count = stats?.byType.find((x) => x.typeId === tid)?.count ?? 0;
              const pct = Math.round((count / maxTypeCount) * 100);
              return (
                <div key={tid} style={{ display: 'grid', gridTemplateColumns: '150px 1fr 38px', gap: 10, alignItems: 'center', fontSize: '0.84rem' }}>
                  <span style={{ fontWeight: 600 }}>
                    {PERSONA_TYPES[tid].content[locale].name}
                  </span>
                  <div className="bar-track" style={{ height: 10 }}>
                    <div
                      className="bar-fill"
                      style={{ width: `${pct}%`, background: PERSONA_TYPES[tid].palette.primary }}
                    />
                  </div>
                  <span style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="admin-card">
          <h2 style={{ margin: '0 0 14px', fontSize: '1.05rem' }}>{t.admin.demographics}</h2>
          <div style={{ marginBottom: 16 }}>
            {(stats?.byGender || []).map((g) => (
              <div key={g.gender} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid var(--border)', fontSize: '0.88rem' }}>
                <span>{genderLabelMap[g.gender] || g.gender}</span>
                <strong>{g.count}</strong>
              </div>
            ))}
          </div>
          <div>
            {(stats?.byAge || []).map((a) => (
              <div key={a.band} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid var(--border)', fontSize: '0.88rem' }}>
                <span>{a.band}</span>
                <strong>{a.count}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="admin-card">
        <div className="admin-toolbar">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flex: 1 }}>
            <div style={{ position: 'relative', minWidth: 240, flex: '1 1 260px' }}>
              <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                className="input"
                style={{ paddingLeft: 36 }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.admin.searchPlaceholder}
              />
            </div>
            <select
              className="select"
              style={{ width: 'auto', minWidth: 180 }}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="ALL">{t.admin.allTypes}</option>
              {TYPE_IDS.map((tid) => (
                <option key={tid} value={tid}>
                  {tid} — {PERSONA_TYPES[tid].content[locale].name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>{t.admin.cols.time}</th>
                <th>{t.admin.cols.email}</th>
                <th>{t.admin.cols.age}</th>
                <th>{t.admin.cols.gender}</th>
                <th>{t.admin.cols.type}</th>
                <th>{t.admin.cols.scores}</th>
                <th>{t.admin.cols.lang}</th>
                <th>{t.admin.cols.actions}</th>
              </tr>
            </thead>
            <tbody>
              {loading && submissions.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 28, color: 'var(--text-muted)' }}>
                    Loading...
                  </td>
                </tr>
              ) : submissions.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 28, color: 'var(--text-muted)' }}>
                    {t.admin.noData}
                  </td>
                </tr>
              ) : (
                submissions.map((row) => (
                  <tr key={row.id}>
                    <td style={{ whiteSpace: 'nowrap', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {new Date(row.createdAt).toLocaleString(locale === 'zh-TW' ? 'zh-TW' : 'en-US')}
                    </td>
                    <td style={{ fontWeight: 600 }}>{row.email}</td>
                    <td>{row.age}</td>
                    <td>{genderLabelMap[row.gender] || row.gender}</td>
                    <td>
                      <span
                        className="type-code"
                        style={{
                          background: `${PERSONA_TYPES[row.typeId].palette.primary}18`,
                          color: PERSONA_TYPES[row.typeId].palette.primary,
                        }}
                      >
                        {row.typeId}
                      </span>{' '}
                      <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                        {PERSONA_TYPES[row.typeId].content[locale].name}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.83rem' }}>
                      E:{row.eScore.toFixed(2)} / R:{row.rScore.toFixed(2)}
                    </td>
                    <td>{row.locale}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSelected(row)}>
                          <Eye size={14} />
                        </button>
                        <button type="button" className="btn btn-danger" onClick={() => handleDelete(row.id)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selected ? (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                {t.admin.detailsTitle} — {selected.email}
              </h2>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSelected(null)}>
                <X size={18} />
              </button>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {selected.typeId} · {PERSONA_TYPES[selected.typeId].content[locale].name} · E: {selected.eScore} / R: {selected.rScore}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 16 }}>
              {Object.entries(selected.subScores).map(([k, v]) => (
                <div key={k} style={{ padding: '8px 10px', background: 'var(--surface-muted)', borderRadius: 8, fontSize: '0.84rem' }}>
                  <strong>{k}:</strong> {Number(v).toFixed(2)}
                </div>
              ))}
            </div>
            <div style={{ maxHeight: 320, overflowY: 'auto', border: '1px solid var(--border)', borderRadius: 10, padding: 12 }}>
              {QUESTIONS.map((q, idx) => (
                <div key={q.id} style={{ padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: '0.84rem', display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                  <span>
                    <strong>{idx + 1}. [{q.id}]</strong> {q.text[locale]}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, whiteSpace: 'nowrap' }}>
                    {selected.answers[q.id] ?? '-'} / 5
                  </span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16, textAlign: 'right' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setSelected(null)}>
                {t.admin.close}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
