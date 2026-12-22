'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Lock, RotateCcw } from 'lucide-react';
import { getDictionary, localePath } from '@/lib/i18n';
import { QUESTIONS } from '@/lib/questions';
import { Locale, TYPE_IDS } from '@/lib/types';
import { PixelAvatar } from './PixelAvatar';

const PAGE_SIZE = 6;
const TOTAL_PAGES = Math.ceil(QUESTIONS.length / PAGE_SIZE);
const DRAFT_KEY = 'iea_quiz_draft_v1';

interface QuizClientProps {
  locale: Locale;
}

export function QuizClient({ locale }: QuizClientProps) {
  const router = useRouter();
  const t = getDictionary(locale);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [page, setPage] = useState(0);
  const [showGate, setShowGate] = useState(false);
  const [pageError, setPageError] = useState('');

  // Gate form state
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [gateError, setGateError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Restore saved draft from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setAnswers(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Persist draft whenever answers change
  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(answers));
    } catch {
      // ignore storage errors
    }
  }, [answers]);

  const pageQuestions = useMemo(
    () => QUESTIONS.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE),
    [page],
  );

  const answeredCount = Object.keys(answers).filter((k) => answers[k] >= 1 && answers[k] <= 5).length;
  const progressPct = Math.round((answeredCount / QUESTIONS.length) * 100);
  const unansweredOnPage = pageQuestions.filter((q) => !answers[q.id]).length;

  function handleSelect(questionId: string, value: number) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setPageError('');
  }

  function handleNext() {
    if (unansweredOnPage > 0) {
      setPageError(t.quiz.unansweredHint.replace('{count}', String(unansweredOnPage)));
      return;
    }
    setPageError('');
    if (page < TOTAL_PAGES - 1) {
      setPage((p) => p + 1);
      window.scrollTo({ top: 180, behavior: 'smooth' });
    } else {
      setShowGate(true);
      window.scrollTo({ top: 80, behavior: 'smooth' });
    }
  }

  function handlePrev() {
    setPageError('');
    if (showGate) {
      setShowGate(false);
      return;
    }
    if (page > 0) {
      setPage((p) => p - 1);
      window.scrollTo({ top: 180, behavior: 'smooth' });
    }
  }

  function handleReset() {
    setAnswers({});
    setPage(0);
    setShowGate(false);
    setPageError('');
    try {
      window.localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
  }

  async function handleGateSubmit(e: React.FormEvent) {
    e.preventDefault();
    setGateError('');

    const trimmedEmail = email.trim();
    const numericAge = Number(age);

    if (!trimmedEmail || !age || !gender) {
      setGateError(t.gate.errorRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setGateError(t.gate.errorEmail);
      return;
    }
    if (!Number.isInteger(numericAge) || numericAge < 10 || numericAge > 100) {
      setGateError(t.gate.errorAge);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmedEmail,
          age: numericAge,
          gender,
          locale,
          answers,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setGateError(data?.error || t.gate.errorServer);
        setSubmitting(false);
        return;
      }
      try {
        window.localStorage.removeItem(DRAFT_KEY);
        window.localStorage.setItem('iea_last_result_id', data.id);
      } catch {
        // ignore
      }
      router.push(localePath(locale, `/result/${data.id}`));
    } catch {
      setGateError(t.gate.errorServer);
      setSubmitting(false);
    }
  }

  const teaserType = TYPE_IDS[answeredCount % TYPE_IDS.length];

  return (
    <div>
      <section className="quiz-hero">
        <div className="container-narrow">
          <h1>{t.quiz.title}</h1>
          <p>{t.quiz.subtitle}</p>
          <div className="quiz-tips">
            {t.quiz.tips.map((tip, i) => (
              <div key={i} className="quiz-tip">
                {tip}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="progress-sticky">
        <div className="container-narrow">
          <div className="progress-row">
            <span>
              {showGate
                ? t.gate.badge
                : t.quiz.pageLabel
                    .replace('{page}', String(page + 1))
                    .replace('{total}', String(TOTAL_PAGES))}
            </span>
            <span>
              {t.quiz.progressLabel
                .replace('{done}', String(answeredCount))
                .replace('{total}', String(QUESTIONS.length))}{' '}
              ({progressPct}%)
            </span>
          </div>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      <main className="container-narrow" style={{ paddingTop: 32, paddingBottom: 48 }}>
        {!showGate ? (
          <>
            {pageQuestions.map((q, idx) => {
              const globalNum = page * PAGE_SIZE + idx + 1;
              const selected = answers[q.id];
              return (
                <article
                  key={q.id}
                  id={`question-${q.id}`}
                  className={`question-card ${selected ? 'answered' : ''}`}
                >
                  <div className="question-meta">
                    <span>#{String(globalNum).padStart(2, '0')}</span>
                    <span>•</span>
                    <span>iEA-{q.subDimension}</span>
                  </div>
                  <h2 className="question-text">{q.text[locale]}</h2>

                  <div className="likert-row" role="radiogroup" aria-label={q.text[locale]}>
                    <span className="likert-end-label disagree">{t.quiz.disagree}</span>
                    {[1, 2, 3, 4, 5].map((val) => {
                      const isSel = selected === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          id={`q-${q.id}-opt-${val}`}
                          role="radio"
                          aria-checked={isSel}
                          aria-label={t.quiz.scaleLabels[val - 1]}
                          title={t.quiz.scaleLabels[val - 1]}
                          onClick={() => handleSelect(q.id, val)}
                          className={`likert-btn v${val} ${isSel ? 'selected' : ''}`}
                        >
                          {isSel ? <Check size={val === 3 ? 16 : 20} strokeWidth={3} /> : null}
                        </button>
                      );
                    })}
                    <span className="likert-end-label agree">{t.quiz.agree}</span>
                  </div>

                  <div className="likert-caption">
                    {selected ? t.quiz.scaleLabels[selected - 1] : ''}
                  </div>
                </article>
              );
            })}

            {pageError ? <div className="quiz-error">{pageError}</div> : null}

            <div className="quiz-nav-bar">
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handlePrev}
                  disabled={page === 0}
                >
                  <ArrowLeft size={17} />
                  {t.quiz.prev}
                </button>
                <button type="button" className="btn btn-ghost" onClick={handleReset}>
                  <RotateCcw size={15} />
                  {t.quiz.reset}
                </button>
              </div>

              <button
                type="button"
                id="quiz-next-btn"
                className="btn btn-primary btn-lg"
                onClick={handleNext}
              >
                {page < TOTAL_PAGES - 1 ? t.quiz.next : t.quiz.submit}
                <ArrowRight size={18} />
              </button>
            </div>
          </>
        ) : (
          <div className="gate-card">
            <div className="gate-teaser">
              <div className="gate-teaser-blur">
                <PixelAvatar typeId={teaserType} size={108} showFrame />
              </div>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: '#fff',
                    boxShadow: '0 6px 20px rgba(0,0,0,0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                  }}
                >
                  <Lock size={22} />
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginBottom: 22 }}>
              <span className="gate-badge">{t.gate.badge}</span>
              <h2 style={{ margin: '4px 0 8px', fontSize: '1.55rem' }}>{t.gate.title}</h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                {t.gate.subtitle}
              </p>
            </div>

            <form onSubmit={handleGateSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="gate-email">{t.gate.emailLabel}</label>
                <input
                  id="gate-email"
                  type="email"
                  className="input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.gate.emailPlaceholder}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="form-field">
                <label htmlFor="gate-age">{t.gate.ageLabel}</label>
                <input
                  id="gate-age"
                  type="number"
                  min={10}
                  max={100}
                  className="input"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder={t.gate.agePlaceholder}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="gate-gender">{t.gate.genderLabel}</label>
                <select
                  id="gate-gender"
                  className="select"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  required
                >
                  <option value="">--</option>
                  {t.gate.genderOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <p className="privacy-note">{t.gate.privacyNote}</p>

              {gateError ? <div className="quiz-error" style={{ marginBottom: 14 }}>{gateError}</div> : null}

              <button
                type="submit"
                id="gate-submit-btn"
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
                disabled={submitting}
              >
                {submitting ? t.gate.submitting : t.gate.submitBtn}
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                style={{ width: '100%', marginTop: 10 }}
                onClick={handlePrev}
                disabled={submitting}
              >
                <ArrowLeft size={16} />
                {t.quiz.prev}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
