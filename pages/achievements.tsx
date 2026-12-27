import React from 'react';
import Link from 'next/link';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../lib/constants';
import { useApp } from '../components/AppContext';
import { SeoHead } from '../components/SeoHead';

export default function AchievementsPage() {
  const { progress } = useApp();

  return (
    <>
      <SeoHead
        title="職業成就徽章 | JobCraft 職感工坊"
        description="解鎖你的軟體工程師 Code Review 成就徽章，從新人審查員一路晉升到 Principal Engineer。"
        path="/achievements"
      />
      <div className="container" style={{ padding: '28px 20px 44px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 22,
          }}
        >
          <div>
            <h1 className="game-title">職業成就徽章</h1>
            <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)' }}>
              最高紀錄 {progress.bestScore} 分 • 完成 {progress.totalPrsReviewed} 張 PR • 零失誤審查 {progress.perfectReviews} 次 • 最高連擊 {progress.maxCombo}x
            </p>
          </div>
          <Link href="/zh-hant/code-review" className="btn btn-primary">
            繼續審查 PR
          </Link>
        </div>

        <section>
          <h2 className="section-title">
            <Award size={20} style={{ color: 'var(--gold)' }} />
            成就列表（已解鎖 {progress.unlockedAchievements.length} / {ACHIEVEMENTS.length}）
          </h2>
          <div className="grid-2">
            {ACHIEVEMENTS.map((ach) => {
              const unlocked = progress.unlockedAchievements.includes(ach.id);
              return (
                <div key={ach.id} className={`achievement-card ${unlocked ? 'unlocked' : ''}`}>
                  <div className={`tier-badge tier-${ach.tier}`}>{ach.tier}</div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '1rem' }}>{ach.title}</strong>
                      <span className={`tag ${unlocked ? 'tag-jade' : ''}`}>
                        {unlocked ? '已獲得' : '未獲得'}
                      </span>
                    </div>
                    <p style={{ margin: '4px 0 6px', fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                      {ach.description}
                    </p>
                    <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', fontWeight: 700 }}>
                      獲得率 {ach.unlockRate} • {ach.rarityLabel}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
