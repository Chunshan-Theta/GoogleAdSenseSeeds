import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Award, ArrowLeft, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, SEED_GAMES } from '../../../lib/constants';
import { useApp } from '../../../components/AppContext';
import { SeoHead } from '../../../components/SeoHead';

export default function GameAchievementsPage() {
  const router = useRouter();
  const slug = typeof router.query.slug === 'string' ? router.query.slug : 'code-review';
  const game = SEED_GAMES.find((g) => g.slug === slug);
  const { progress } = useApp();

  const gameAchievements = ACHIEVEMENTS.filter((a) => a.gameSlug === slug);
  const unlockedCount = gameAchievements.filter((a) =>
    progress.unlockedAchievements.includes(a.id),
  ).length;
  const gameTitle = game?.title ?? slug;
  const playHref = slug === 'code-review' ? '/zh-hant/code-review' : `/games/${slug}`;

  return (
    <>
      <SeoHead
        title={`${gameTitle} 成就徽章 | JobCraft 職感工坊`}
        description={`查看與解鎖「${gameTitle}」的專屬成就徽章。`}
        path={`/games/${slug}/achievements`}
      />
      <div className="container" style={{ padding: '24px 20px 44px' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          <Link href={playHref} className="btn btn-ghost btn-sm">
            <ArrowLeft size={14} />
            <span>返回遊戲</span>
          </Link>
          <Link href={`/games/${slug}/leaderboard`} className="btn btn-secondary btn-sm">
            <Trophy size={14} />
            <span>此遊戲的排行榜</span>
          </Link>
        </div>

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
            <h1 className="game-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Award size={28} style={{ color: 'var(--gold)' }} />
              <span>{gameTitle} — 專屬成就</span>
            </h1>
            {slug === 'code-review' && (
              <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)' }}>
                最高紀錄 {progress.bestScore} 分 • 完成 {progress.totalPrsReviewed} 張 PR • 零失誤審查 {progress.perfectReviews} 次 • 最高連擊 {progress.maxCombo}x
              </p>
            )}
          </div>
          <Link href={playHref} className="btn btn-primary">
            繼續挑戰
          </Link>
        </div>

        {gameAchievements.length === 0 ? (
          <div className="card" style={{ padding: 36, textAlign: 'center', color: 'var(--ink-secondary)' }}>
            此遊戲的專屬成就尚在設計中，敬請期待！
          </div>
        ) : (
          <section>
            <h2 className="section-title">
              成就列表（已解鎖 {unlockedCount} / {gameAchievements.length}）
            </h2>
            <div className="grid-2">
              {gameAchievements.map((ach) => {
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
        )}
      </div>
    </>
  );
}
