import React from 'react';
import Link from 'next/link';
import { Award, Clock } from 'lucide-react';
import { ACHIEVEMENTS, SEED_GAMES } from '../lib/constants';
import { useApp } from '../components/AppContext';
import { SeoHead } from '../components/SeoHead';

export default function AchievementsIndexPage() {
  const { progress } = useApp();

  return (
    <>
      <SeoHead
        title="選擇遊戲成就 | JobCraft 職感工坊"
        description="每個職業體驗遊戲都有專屬成就徽章，請選擇想查看的遊戲。"
        path="/achievements"
      />
      <div className="container" style={{ padding: '28px 20px 44px' }}>
        <h1 className="game-title" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <Award size={28} style={{ color: 'var(--gold)' }} />
          <span>選擇遊戲查看成就</span>
        </h1>
        <p style={{ margin: '0 0 22px', color: 'var(--ink-secondary)' }}>
          每個遊戲的成就徽章皆獨立追蹤，請選擇想查看的職業遊戲。
        </p>

        <div className="grid-games">
          {SEED_GAMES.map((game) => {
            const gameAchs = ACHIEVEMENTS.filter((a) => a.gameSlug === game.slug);
            const unlocked = gameAchs.filter((a) =>
              progress.unlockedAchievements.includes(a.id),
            ).length;
            return (
              <Link
                key={game.id}
                href={`/games/${game.slug}/achievements`}
                className="game-card"
              >
                <div className="game-card-cover" style={{ background: game.coverGradient, height: 110, fontSize: '2.6rem' }}>
                  <span>{game.coverEmoji}</span>
                </div>
                <div className="game-card-body">
                  <h2 className="game-card-title">{game.title}</h2>
                  <div className="game-card-footer">
                    <span>
                      {game.status === 'coming-soon' ? (
                        <>
                          <Clock size={12} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                          籌備中
                        </>
                      ) : (
                        `已解鎖 ${unlocked} / ${gameAchs.length}`
                      )}
                    </span>
                    <span>查看 →</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
