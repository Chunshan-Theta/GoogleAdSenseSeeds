import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Trophy,
  GitPullRequest,
  Flame,
} from 'lucide-react';
import { CODE_REVIEW_CHALLENGES } from '../lib/codeReviewChallenges';
import type { ReviewOption } from '../lib/types';
import { useApp } from './AppContext';

interface FloatingPopup {
  id: number;
  text: string;
  kind: 'good' | 'wrong' | 'dup';
}

interface CodeReviewGameProps {
  onScoreSubmitted?: () => void;
  onViewLeaderboard?: () => void;
}

const SEVERITY_LABEL: Record<ReviewOption['severity'], string> = {
  security: '資安',
  bug: 'Bug',
  performance: '效能',
  logic: '邏輯',
  style: '風格',
};

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function CodeReviewGame({ onScoreSubmitted, onViewLeaderboard }: CodeReviewGameProps) {
  const { user, requestRewardedAd, recordReviewProgress, showToast } = useApp();

  const [prIndex, setPrIndex] = useState(0);
  const [shuffleSeed, setShuffleSeed] = useState(1);

  const [totalScore, setTotalScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [totalIssuesFound, setTotalIssuesFound] = useState(0);
  const [totalWrong, setTotalWrong] = useState(0);
  const [totalDup, setTotalDup] = useState(0);
  const [prsDone, setPrsDone] = useState(0);

  // Per-PR state
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [duplicateIds, setDuplicateIds] = useState<string[]>([]);
  const [prWrong, setPrWrong] = useState(0);
  const [prDup, setPrDup] = useState(0);
  const [showLineHint, setShowLineHint] = useState(false);
  const [usedHintEver, setUsedHintEver] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<{
    kind: 'good' | 'wrong' | 'dup';
    message: string;
  } | null>(null);
  const [stageFlash, setStageFlash] = useState<'none' | 'good' | 'wrong' | 'dup'>('none');
  const [popups, setPopups] = useState<FloatingPopup[]>([]);
  const [sessionFinished, setSessionFinished] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const challenge = CODE_REVIEW_CHALLENGES[prIndex];

  const shuffledOptions = useMemo(
    () => shuffleArray(challenge.options),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [challenge.id, shuffleSeed],
  );

  const realIssues = useMemo(
    () => challenge.options.filter((o) => o.isIssue),
    [challenge],
  );

  const foundRealIssues = realIssues.filter((o) => selectedIds.includes(o.id));
  const prCompleted = foundRealIssues.length === realIssues.length;

  const foundLines = useMemo(() => {
    const map = new Map<number, ReviewOption[]>();
    for (const iss of foundRealIssues) {
      const firstLine = iss.lines?.[0];
      if (!firstLine) continue;
      const list = map.get(firstLine) ?? [];
      list.push(iss);
      map.set(firstLine, list);
    }
    return map;
  }, [foundRealIssues]);

  const foundLineNumbers = useMemo(() => {
    const set = new Set<number>();
    for (const iss of foundRealIssues) {
      iss.lines?.forEach((ln) => set.add(ln));
    }
    return set;
  }, [foundRealIssues]);

  const suspectLineNumbers = useMemo(() => {
    const set = new Set<number>();
    for (const iss of realIssues) {
      if (!selectedIds.includes(iss.id)) {
        iss.lines?.forEach((ln) => set.add(ln));
      }
    }
    return set;
  }, [realIssues, selectedIds]);

  const triggerPopup = (text: string, kind: 'good' | 'wrong' | 'dup') => {
    const id = Date.now() + Math.random();
    setPopups((prev) => [...prev, { id, text, kind }]);
    setStageFlash(kind);
    setTimeout(() => {
      setStageFlash((cur) => (cur === kind ? 'none' : cur));
    }, 520);
    setTimeout(() => {
      setPopups((prev) => prev.filter((p) => p.id !== id));
    }, 1150);
  };

  const handleSelectOption = (option: ReviewOption) => {
    // Duplicate submission check (user explicitly requested penalty for duplicate comments!)
    if (selectedIds.includes(option.id)) {
      const penalty = -30;
      setTotalScore((s) => s + penalty);
      setTotalDup((d) => d + 1);
      setPrDup((d) => d + 1);
      setCombo(0);
      setDuplicateIds((prev) => (prev.includes(option.id) ? prev : [...prev, option.id]));
      setLastFeedback({
        kind: 'dup',
        message: `重複留言！你已經回報過「${option.label}」，扣除 30 分並重置連擊。`,
      });
      triggerPopup('-30 重複留言！', 'dup');
      return;
    }

    setSelectedIds((prev) => [...prev, option.id]);

    if (option.isIssue) {
      const nextCombo = combo + 1;
      const bonus = nextCombo > 1 ? (nextCombo - 1) * 20 : 0;
      const gain = 100 + bonus;
      const nextScore = totalScore + gain;
      const nextMaxCombo = Math.max(maxCombo, nextCombo);

      setTotalScore(nextScore);
      setCombo(nextCombo);
      setMaxCombo(nextMaxCombo);
      setTotalIssuesFound((c) => c + 1);
      setLastFeedback({
        kind: 'good',
        message: `精準抓到問題（+${gain} 分${bonus > 0 ? `，含連擊 +${bonus}` : ''}）：${option.explanation}`,
      });
      triggerPopup(`+${gain} ${nextCombo >= 2 ? `🔥${nextCombo}x` : '✓'}`, 'good');

      // Check if this hit completed the PR
      const newFoundCount = foundRealIssues.length + 1;
      if (newFoundCount === realIssues.length) {
        const isPerfect = prWrong === 0 && prDup === 0;
        setPrsDone((p) => p + 1);
        recordReviewProgress({
          score: nextScore,
          prsCompleted: 1,
          isPerfect,
          maxCombo: nextMaxCombo,
        });
      }
    } else {
      const penalty = -50;
      setTotalScore((s) => s + penalty);
      setTotalWrong((w) => w + 1);
      setPrWrong((w) => w + 1);
      setCombo(0);
      setLastFeedback({
        kind: 'wrong',
        message: `誤報扣分（-50 分）：${option.explanation}`,
      });
      triggerPopup('-50 誤報！', 'wrong');
    }
  };

  const handleRequestHint = () => {
    if (showLineHint) return;
    requestRewardedAd({
      placement: 'code-review-line-hint',
      gameSlug: 'code-review',
      title: '要顯示可疑行號嗎？',
      description: '觀看一段短廣告，編輯器將以黃色標出這張 PR 中包含問題的程式碼行號。',
      onReward: () => {
        setShowLineHint(true);
        setUsedHintEver(true);
        showToast('提示已啟用！黃色行號為尚未找出的問題位置');
      },
    });
  };

  const handleNextPr = () => {
    if (prIndex + 1 >= CODE_REVIEW_CHALLENGES.length) {
      setSessionFinished(true);
      return;
    }
    setPrIndex((i) => i + 1);
    setSelectedIds([]);
    setDuplicateIds([]);
    setPrWrong(0);
    setPrDup(0);
    setShowLineHint(false);
    setLastFeedback(null);
    setStageFlash('none');
  };

  const handleRestartAll = () => {
    setPrIndex(0);
    setShuffleSeed((s) => s + 1);
    setTotalScore(0);
    setCombo(0);
    setMaxCombo(0);
    setTotalIssuesFound(0);
    setTotalWrong(0);
    setTotalDup(0);
    setPrsDone(0);
    setSelectedIds([]);
    setDuplicateIds([]);
    setPrWrong(0);
    setPrDup(0);
    setShowLineHint(false);
    setUsedHintEver(false);
    setLastFeedback(null);
    setStageFlash('none');
    setSessionFinished(false);
    setSubmitted(false);
  };

  const grade =
    totalScore >= 1400 ? 'S' : totalScore >= 900 ? 'A' : totalScore >= 450 ? 'B' : 'C';

  const handleSubmitScore = async () => {
    setSubmitting(true);
    try {
      const res = await fetch('/api/leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gameSlug: 'code-review',
          userId: user?.id ?? `guest-${Date.now()}`,
          playerName: user?.name ?? '匿名工程師',
          playerPicture: user?.picture,
          score: totalScore,
          issuesFound: totalIssuesFound,
          wrongCount: totalWrong,
          duplicateCount: totalDup,
          rankGrade: grade,
          usedHint: usedHintEver,
        }),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
      showToast('已提交成績至工程師排行榜！');
      onScoreSubmitted?.();
    } catch {
      showToast('提交失敗，請稍後再試');
    } finally {
      setSubmitting(false);
    }
  };

  const codeLines = challenge.code.split('\n');

  return (
    <div
      className={`cr-stage ${
        stageFlash === 'good'
          ? 'feedback-good'
          : stageFlash === 'wrong'
            ? 'feedback-wrong'
            : stageFlash === 'dup'
              ? 'feedback-dup'
              : ''
      }`}
    >
      {/* Floating Score Feedback Popups */}
      <div className="cr-popup-layer">
        {popups.map((p) => (
          <div key={p.id} className={`cr-popup ${p.kind}`}>
            {p.text}
          </div>
        ))}
      </div>

      {/* Top HUD */}
      <div className="cr-hud">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="cr-score-box">
            <span style={{ fontSize: '0.78rem', opacity: 0.72 }}>SCORE</span>
            <span
              className={`cr-score-val ${
                stageFlash === 'good'
                  ? 'gain'
                  : stageFlash === 'wrong'
                    ? 'loss'
                    : stageFlash === 'dup'
                      ? 'dup'
                      : ''
              }`}
            >
              {totalScore}
            </span>
          </div>

          {combo >= 2 && (
            <span className="tag tag-gold">
              <Flame size={13} /> 連擊 {combo}x (+{(combo - 1) * 20})
            </span>
          )}

          <span className="tag">
            PR {prIndex + 1} / {CODE_REVIEW_CHALLENGES.length}
          </span>
          <span className="tag tag-jade">✓ {totalIssuesFound}</span>
          <span className="tag" style={{ color: '#b91c1c' }}>
            ✗ 誤報 {totalWrong}
          </span>
          <span className="tag" style={{ color: '#b45309' }}>
            ⚠ 重複 {totalDup}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            className="btn btn-gold btn-sm"
            onClick={handleRequestHint}
            disabled={showLineHint || prCompleted || sessionFinished}
          >
            <Sparkles size={14} />
            <span>{showLineHint ? '已顯示可疑行號' : '提示行號'}</span>
          </button>
          <button className="btn btn-secondary btn-sm" onClick={handleRestartAll}>
            <RotateCcw size={14} />
            <span>重新挑戰</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="cr-progress-track">
        <div
          className="cr-progress-fill"
          style={{ width: `${(foundRealIssues.length / realIssues.length) * 100}%` }}
        />
      </div>

      {sessionFinished ? (
        <div className="card" style={{ textAlign: 'center', padding: 32 }}>
          <div className="cr-grade-pill" style={{ margin: '0 auto 12px' }}>
            {grade}
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: '1.6rem', fontWeight: 900 }}>
            全部 {CODE_REVIEW_CHALLENGES.length} 張 PR 審查完成！
          </h2>
          <p style={{ margin: '0 0 18px', color: 'var(--ink-secondary)' }}>
            總分 <strong style={{ color: 'var(--accent)', fontSize: '1.25rem' }}>{totalScore}</strong> 分 •
            找出 {totalIssuesFound} 個問題 • 誤報 {totalWrong} 次 • 重複 {totalDup} 次 • 最高連擊 {maxCombo}x
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn btn-jade btn-lg"
              onClick={handleSubmitScore}
              disabled={submitting || submitted}
            >
              <Trophy size={16} />
              <span>{submitted ? '已提交排行榜' : submitting ? '提交中...' : '提交分數上榜'}</span>
            </button>
            <button className="btn btn-primary btn-lg" onClick={handleRestartAll}>
              再挑戰一輪
            </button>
            {onViewLeaderboard && (
              <button className="btn btn-secondary btn-lg" onClick={onViewLeaderboard}>
                查看排行榜
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* PR Code Viewer */}
          <div className="cr-pr-card">
            <div className="cr-pr-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <GitPullRequest size={17} style={{ color: '#38bdf8' }} />
                <h3 className="cr-pr-title">
                  #{challenge.prNumber} {challenge.title}
                </h3>
                <span className="tag" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                  {challenge.difficulty}
                </span>
              </div>
              <div className="cr-pr-meta">
                {challenge.fileName} • {challenge.author} • {challenge.branch}
              </div>
            </div>

            <div
              style={{
                padding: '8px 16px',
                background: '#172033',
                borderBottom: '1px solid #334155',
                fontSize: '0.82rem',
                color: '#cbd5e1',
              }}
            >
              摘要：{challenge.summary}（本題共 <strong>{realIssues.length}</strong> 個問題，已找出{' '}
              <strong style={{ color: '#34d399' }}>{foundRealIssues.length}</strong> 個）
            </div>

            <div className="cr-code-body">
              {codeLines.map((lineText, idx) => {
                const ln = idx + 1;
                const isFound = foundLineNumbers.has(ln);
                const isHint = showLineHint && !isFound && suspectLineNumbers.has(ln);
                const comments = foundLines.get(ln);
                return (
                  <React.Fragment key={ln}>
                    <div
                      className={`cr-code-line ${
                        isFound ? 'line-found' : isHint ? 'line-hint' : ''
                      }`}
                    >
                      <span className="cr-line-num">{ln}</span>
                      <span className="cr-line-text">{lineText || ' '}</span>
                    </div>
                    {comments?.map((c) => (
                      <div key={c.id} className="cr-inline-comment">
                        <strong>✓ 已標記（{SEVERITY_LABEL[c.severity]}）：</strong>
                        {c.explanation}
                      </div>
                    ))}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Review Response Options */}
          <div style={{ marginBottom: 8, fontSize: '0.86rem', fontWeight: 800, color: 'var(--ink-secondary)' }}>
            請選擇你要提交的 Code Review 回應（誤報 -50 / 重複 -30）：
          </div>
          <div className="cr-options-grid">
            {shuffledOptions.map((opt) => {
              const selected = selectedIds.includes(opt.id);
              const isDup = duplicateIds.includes(opt.id);
              const btnClass = isDup
                ? 'state-dup'
                : selected
                  ? opt.isIssue
                    ? 'state-found'
                    : 'state-wrong'
                  : '';
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`cr-option-btn ${btnClass}`}
                  onClick={() => handleSelectOption(opt)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span className={`cr-sev-badge cr-sev-${opt.severity}`}>
                      {SEVERITY_LABEL[opt.severity]}
                    </span>
                    {selected && opt.isIssue && (
                      <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#059669' }}>
                        ✓ 已回報（再點會扣 -30）
                      </span>
                    )}
                    {selected && !opt.isIssue && (
                      <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#dc2626' }}>
                        ✗ 誤報（再點會扣 -30）
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--ink)' }}>
                    {opt.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Instant Feedback Banner */}
          {lastFeedback && (
            <div className={`cr-feedback-bar ${lastFeedback.kind}`}>
              {lastFeedback.kind === 'good' && <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />}
              {lastFeedback.kind === 'wrong' && <XCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />}
              {lastFeedback.kind === 'dup' && <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />}
              <span>{lastFeedback.message}</span>
            </div>
          )}

          {/* PR Approved Footer */}
          {prCompleted && (
            <div className="cr-complete-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="cr-grade-pill">{prWrong === 0 && prDup === 0 ? 'S' : 'A'}</div>
                <div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 900 }}>
                    PR #{challenge.prNumber} 審查通過！（已找出全部 {realIssues.length} 個問題）
                  </div>
                  <div style={{ fontSize: '0.84rem', opacity: 0.8 }}>
                    {prWrong === 0 && prDup === 0
                      ? '零誤報、零重複的教科書級 Code Review！'
                      : `本題誤報 ${prWrong} 次・重複 ${prDup} 次`}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  className="btn btn-jade"
                  onClick={handleSubmitScore}
                  disabled={submitting || submitted}
                >
                  <Trophy size={15} />
                  <span>{submitted ? '已上榜' : '先提交目前分數'}</span>
                </button>
                <button className="btn btn-primary" onClick={handleNextPr}>
                  <span>{prIndex + 1 >= CODE_REVIEW_CHALLENGES.length ? '查看總結' : '下一張 PR'}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
