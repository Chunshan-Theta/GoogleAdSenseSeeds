import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { useApp } from './AppContext';

export function MiniCanvasGame({
  title,
  emoji,
  slug,
  hasRewardedAds,
}: {
  title: string;
  emoji: string;
  slug: string;
  hasRewardedAds: boolean;
}) {
  const { requestRewardedAd } = useApp();
  const [score, setScore] = useState(0);
  const [bonusActive, setBonusActive] = useState(false);

  const handleTap = () => {
    setScore((s) => s + (bonusActive ? 2 : 1));
  };

  const handleUnlockBonus = () => {
    requestRewardedAd({
      placement: `${slug}-double-score`,
      gameSlug: slug,
      title: '開啟雙倍分數加成？',
      description: '觀看一段短廣告，接下來的每次操作都能獲得 2 倍分數！',
      onReward: () => setBonusActive(true),
    });
  };

  return (
    <div
      className="game-shell"
      style={{
        padding: '44px 20px',
        textAlign: 'center',
        background: 'linear-gradient(160deg, #faf8f5 0%, #eae1d2 100%)',
        color: 'var(--ink)',
      }}
    >
      <div style={{ fontSize: '4.5rem', lineHeight: 1, marginBottom: 12 }}>{emoji}</div>
      <h2 style={{ margin: '0 0 6px', fontSize: '1.6rem', fontWeight: 900 }}>{title}</h2>
      <p style={{ margin: '0 0 20px', color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
        互動示範版：點擊下方按鈕累積分數（可搭配外部 HTML5 / Three.js 嵌入網址替換為完整遊戲）
      </p>

      <div style={{ fontSize: '2.8rem', fontWeight: 900, color: 'var(--accent)', marginBottom: 18 }}>
        {score} 分 {bonusActive && <span className="tag tag-gold">2x 加成中</span>}
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="btn btn-primary btn-lg" onClick={handleTap}>
          點擊挑戰 +{bonusActive ? 2 : 1}
        </button>
        {hasRewardedAds && !bonusActive && (
          <button className="btn btn-gold btn-lg" onClick={handleUnlockBonus}>
            <Sparkles size={16} />
            看廣告開啟 2x
          </button>
        )}
        <button
          className="btn btn-secondary btn-lg"
          onClick={() => {
            setScore(0);
            setBonusActive(false);
          }}
        >
          <RotateCcw size={16} />
          重來
        </button>
      </div>
    </div>
  );
}
