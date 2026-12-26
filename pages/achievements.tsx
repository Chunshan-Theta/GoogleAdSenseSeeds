import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Award, Gem } from 'lucide-react';
import { ACHIEVEMENTS, MINERALS } from '../lib/constants';
import { useApp } from '../components/AppContext';

export default function AchievementsPage() {
  const { progress } = useApp();

  return (
    <>
      <Head>
        <title>成就與 9 種礦物圖鑑 | CAEN Games</title>
      </Head>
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
            <h1 className="game-title">成就與礦物圖鑑</h1>
            <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)' }}>
              目前最佳紀錄 {progress.bestDistance.toFixed(1)}m • 已收集 {progress.discoveredMinerals.length} / 9 種礦物 • 已解鎖 {progress.unlockedAchievements.length} / {ACHIEVEMENTS.length} 個成就
            </p>
          </div>
          <Link href="/zh-hant/marumete-korogashite" className="btn btn-primary">
            回去磨石頭
          </Link>
        </div>

        <section style={{ marginBottom: 34 }}>
          <h2 className="section-title">
            <Award size={20} style={{ color: 'var(--gold)' }} />
            成就列表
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

        <section>
          <h2 className="section-title">
            <Gem size={20} style={{ color: 'var(--jade)' }} />
            9 種礦物圖鑑
          </h2>
          <div className="mineral-grid">
            {MINERALS.map((m) => {
              const found = progress.discoveredMinerals.includes(m.id);
              return (
                <div key={m.id} className="mineral-card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div
                      className={`mineral-orb ${found ? '' : 'locked'}`}
                      style={{
                        background: `radial-gradient(circle at 32% 30%, ${m.accentHex}, ${m.baseHex} 55%, ${m.veinHex})`,
                      }}
                    />
                    <span className={`tag ${found ? 'tag-jade' : ''}`}>
                      {found ? '已發現' : m.rarity}
                    </span>
                  </div>
                  <div>
                    <div style={{ fontWeight: 900, fontSize: '1.02rem' }}>{m.name}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', fontWeight: 700 }}>
                      {m.nameEn} • 發現率 {m.unlockRate}%
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    {found ? m.description : '打磨原石外皮並滾動結算後即可登錄圖鑑。'}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
