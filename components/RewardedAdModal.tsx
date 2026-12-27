import React, { useEffect, useState } from 'react';
import { PlayCircle, Sparkles, X, CheckCircle2 } from 'lucide-react';
import { useApp } from './AppContext';

declare global {
  interface Window {
    adBreak?: (opts: Record<string, unknown>) => void;
    adConfig?: (opts: Record<string, unknown>) => void;
  }
}

export function RewardedAdModal() {
  const { activeRewardRequest, closeRewardedAd, user, showToast } = useApp();
  const [stage, setStage] = useState<'confirm' | 'playing' | 'done'>('confirm');
  const [secondsLeft, setSecondsLeft] = useState(5);

  useEffect(() => {
    if (activeRewardRequest) {
      setStage('confirm');
      setSecondsLeft(5);
    }
  }, [activeRewardRequest]);

  useEffect(() => {
    if (stage !== 'playing') return;
    if (secondsLeft <= 0) {
      setStage('done');
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [stage, secondsLeft]);

  if (!activeRewardRequest) return null;

  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  const logReward = async (mode: 'adsense' | 'demo') => {
    try {
      await fetch('/api/ads/reward', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          placement: activeRewardRequest.placement,
          gameSlug: activeRewardRequest.gameSlug,
          mode,
        }),
      });
    } catch {
      // non-fatal
    }
  };

  const handleStartAd = () => {
    // Use real Google AdSense H5 Games adBreak when configured and loaded
    if (adsenseId && typeof window.adBreak === 'function') {
      try {
        window.adBreak({
          type: 'reward',
          name: activeRewardRequest.placement,
          beforeReward: (showAdFn: () => void) => {
            showAdFn();
          },
          adViewed: async () => {
            await logReward('adsense');
            activeRewardRequest.onReward();
            closeRewardedAd();
            showToast('獎勵已發放！凸起處已標紅顯示');
          },
          adDismissed: () => {
            closeRewardedAd();
          },
          adBreakDone: () => {
            // If no fill, fallback to interactive preview
          },
        });
        return;
      } catch {
        // Fallback to demo player
      }
    }

    setSecondsLeft(5);
    setStage('playing');
  };

  const handleClaim = async () => {
    await logReward('demo');
    activeRewardRequest.onReward();
    closeRewardedAd();
    showToast('獎勵已發放！');
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-panel" style={{ textAlign: 'center' }}>
        {stage === 'confirm' && (
          <>
            <button className="modal-close" onClick={closeRewardedAd} aria-label="關閉">
              <X size={16} />
            </button>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 16,
                background: 'var(--danger-soft)',
                color: 'var(--danger)',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 12px',
              }}
            >
              <Sparkles size={26} />
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.28rem', fontWeight: 900 }}>
              {activeRewardRequest.title}
            </h2>
            <p style={{ margin: '0 0 20px', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              {activeRewardRequest.description}
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-lg" onClick={handleStartAd}>
                <PlayCircle size={18} />
                看廣告並顯示
              </button>
              <button className="btn btn-secondary btn-lg" onClick={closeRewardedAd}>
                關閉
              </button>
            </div>
            <p style={{ margin: '14px 0 0', fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
              {adsenseId
                ? '已連接 Google AdSense H5 Games 獎勵廣告 API'
                : '示範模式：尚未設定 AdSense Client ID，將播放 5 秒模擬獎勵廣告'}
            </p>
          </>
        )}

        {stage === 'playing' && (
          <>
            <div
              style={{
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, #1f2328 0%, #3a4048 100%)',
                color: '#fff',
                padding: '28px 18px',
                marginBottom: 12,
              }}
            >
              <span className="tag" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', border: 'none' }}>
                贊助廣告示範 • 剩餘 {secondsLeft} 秒
              </span>
              <h3 style={{ margin: '14px 0 6px', fontSize: '1.15rem', fontWeight: 800 }}>
                提升你的 Code Review 實戰直覺！
              </h3>
              <p style={{ margin: 0, fontSize: '0.84rem', opacity: 0.8 }}>
                完成觀看即可在編輯器中標示可疑的程式碼行號
              </p>
            </div>
            <div className="ad-progress-track">
              <div
                className="ad-progress-fill"
                style={{ width: `${((5 - secondsLeft) / 5) * 100}%` }}
              />
            </div>
            <button className="btn btn-secondary btn-sm" onClick={closeRewardedAd}>
              取消觀看（無法獲得獎勵）
            </button>
          </>
        )}

        {stage === 'done' && (
          <>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: '50%',
                background: 'var(--jade-soft)',
                color: 'var(--jade)',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 12px',
              }}
            >
              <CheckCircle2 size={30} />
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem', fontWeight: 900 }}>觀看完成！</h2>
            <p style={{ margin: '0 0 18px', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              感謝觀看，點擊下方按鈕即可立即獲得本次獎勵。
            </p>
            <button className="btn btn-jade btn-lg" onClick={handleClaim}>
              領取獎勵並返回遊戲
            </button>
          </>
        )}
      </div>
    </div>
  );
}
