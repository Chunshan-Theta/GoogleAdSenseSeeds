import React, { useCallback, useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Heart, Share2, Trophy, ArrowRight, Play, Sparkles } from 'lucide-react';
import {
  ACHIEVEMENTS,
  FAQ_ITEMS,
  MINERAL_MAP,
  SEED_GAMES,
} from '../lib/constants';
import type { GameItem, LeaderboardEntry } from '../lib/types';
import { useApp } from './AppContext';

const MarumeteGame = dynamic(
  () => import('./MarumeteGame').then((mod) => mod.MarumeteGame),
  {
    ssr: false,
    loading: () => (
      <div
        className="game-shell"
        style={{
          height: 520,
          display: 'grid',
          placeItems: 'center',
          color: '#fff',
          fontWeight: 700,
        }}
      >
        正在載入 3D 磨石工作台...
      </div>
    ),
  },
);

type TabKey = 'howto' | 'achievements' | 'leaderboard' | 'faq' | 'about';

export function MarumetePageContent() {
  const { progress, toggleFavorite, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<TabKey>('howto');
  const [period, setPeriod] = useState<'today' | 'week' | 'all'>('all');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loadingLb, setLoadingLb] = useState(false);
  const [relatedGames, setRelatedGames] = useState<GameItem[]>(SEED_GAMES.slice(1));

  const isFav = progress.favorites.includes('marumete-korogashite');

  const fetchLeaderboard = useCallback(async (p: 'today' | 'week' | 'all') => {
    setLoadingLb(true);
    try {
      const res = await fetch(`/api/leaderboard?game=marumete-korogashite&period=${p}`);
      const data = await res.json();
      setEntries(Array.isArray(data.entries) ? data.entries : []);
    } catch {
      setEntries([]);
    } finally {
      setLoadingLb(false);
    }
  }, []);

  useEffect(() => {
    fetchLeaderboard(period);
  }, [period, fetchLeaderboard]);

  useEffect(() => {
    fetch('/api/games?status=published')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.games)) {
          setRelatedGames(d.games.filter((g: GameItem) => g.slug !== 'marumete-korogashite').slice(0, 6));
        }
      })
      .catch(() => {});
  }, []);

  const handleShare = async () => {
    const shareData = {
      title: '磨圓石頭滾出去 - 免費 3D 磨石頭滾動網頁小遊戲',
      text: '用三種工具把原石削圓、磨平、拋光，再從走廊斜坡滾出去比拚距離！',
      url: typeof window !== 'undefined' ? window.location.href : '',
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        showToast('已複製遊戲網址');
      }
    } catch {
      // user canceled
    }
  };

  return (
    <>
      <Head>
        <title>磨圓石頭滾出去 - 免費 3D 磨石頭滾動網頁小遊戲 | CAEN Games</title>
        <meta
          name="description"
          content="用三種工具把凹凸不平的原石削圓、磨平、拋光，再從走廊斜坡滾出去比拚距離。會露出孔雀石、青金石等9種礦物，免下載免註冊、即開即玩的免費網頁小遊戲。"
        />
      </Head>

      <div className="container" style={{ paddingBottom: 32 }}>
        {/* 3D Interactive Game Canvas */}
        <MarumeteGame
          onScoreSubmitted={() => fetchLeaderboard(period)}
          onViewLeaderboard={() => {
            setActiveTab('leaderboard');
            document.getElementById('game-details')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Game Title Bar */}
        <div className="game-meta-bar">
          <div>
            <h1 className="game-title">磨圓石頭滾出去</h1>
            <div className="game-tags">
              <span className="tag tag-accent">34萬次遊玩</span>
              <span className="tag tag-jade">免費・免註冊</span>
              <span className="tag">高分挑戰</span>
              <span className="tag">物理・平衡</span>
              <span className="tag tag-gold">
                <Sparkles size={12} /> 含獎勵廣告
              </span>
            </div>
            <p
              style={{
                margin: '12px 0 0',
                maxWidth: 740,
                fontSize: '0.94rem',
                color: 'var(--ink-secondary)',
              }}
            >
              用三種工具把凹凸不平的原石削圓、磨平、拋光，再從走廊斜坡滾出去比拚距離。會露出孔雀石、青金石等 9 種礦物，免下載免註冊、即開即玩的免費網頁小遊戲。
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
            <button
              className={`btn ${isFav ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => toggleFavorite('marumete-korogashite')}
            >
              <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
              <span>{isFav ? '已收藏' : '收藏'}</span>
            </button>
            <button className="btn btn-secondary" onClick={handleShare}>
              <Share2 size={16} />
              <span>分享</span>
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div id="game-details" className="section-tabs" role="tablist">
          {[
            { id: 'howto', label: '玩法' },
            { id: 'achievements', label: '成就' },
            { id: 'leaderboard', label: '排行榜' },
            { id: 'faq', label: '問答' },
            { id: 'about', label: '關於遊戲' },
          ].map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id as TabKey)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'howto' && (
          <div className="grid-2">
            <div className="card">
              <h2 className="section-title">磨圓石頭滾出去的玩法與操作</h2>
              <p style={{ margin: '0 0 12px', color: 'var(--ink-secondary)' }}>
                在石頭上拖曳可以打磨和拋光，拖曳背景可以轉動石頭。用「粗磨」「細磨」「拋光」做出又大又圓、表面光滑的球，然後按下「滾出去」。
              </p>
              <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>
                在結果畫面按「繼續打磨」，可以反覆修整同一塊石頭；使用「顯示凸起」（觀看獎勵廣告）可以用紅色確認需要打磨的位置。無論是重新修整後的紀錄，還是使用引導的紀錄，都計入排行榜。
              </p>
            </div>

            <div className="card">
              <h2 className="section-title">決定滾動距離的三要素</h2>
              <div style={{ display: 'grid', gap: 12 }}>
                <div>
                  <strong style={{ color: 'var(--jade)' }}>1. 圓度（Roundness）</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    越接近正球體，滾動時就越不會晃動偏離，能把所有動能轉化為向前距離。
                  </p>
                </div>
                <div>
                  <strong style={{ color: '#2b59c3' }}>2. 光滑度（Smoothness）</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    用拋光讓礦物表面像鏡子一樣光滑，能大幅減少走廊滾動時的摩擦力。
                  </p>
                </div>
                <div>
                  <strong style={{ color: 'var(--accent)' }}>3. 直徑（Diameter）</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    千萬別磨太小！保有足夠體積與重量，斜坡滾出時才更有慣性。
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 16,
                flexWrap: 'wrap',
                gap: 8,
              }}
            >
              <h2 className="section-title" style={{ margin: 0 }}>
                成就（已發現礦物 {progress.discoveredMinerals.length} / 9）
              </h2>
              <Link href="/achievements" className="btn btn-secondary btn-sm">
                <span>查看全部成就與礦物圖鑑</span>
                <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid-3">
              {ACHIEVEMENTS.slice(0, 3).map((ach) => {
                const unlocked = progress.unlockedAchievements.includes(ach.id);
                return (
                  <div
                    key={ach.id}
                    className={`achievement-card ${unlocked ? 'unlocked' : ''}`}
                  >
                    <div className={`tier-badge tier-${ach.tier}`}>{ach.tier}</div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <strong style={{ fontSize: '0.96rem' }}>{ach.title}</strong>
                        <span className={`tag ${unlocked ? 'tag-jade' : ''}`}>
                          {unlocked ? '已獲得' : '未獲得'}
                        </span>
                      </div>
                      <p style={{ margin: '4px 0 6px', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                        {ach.description}
                      </p>
                      <span style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', fontWeight: 700 }}>
                        獲得率 {ach.unlockRate} • {ach.rarityLabel}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'leaderboard' && (
          <div className="card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
                marginBottom: 14,
              }}
            >
              <h2 className="section-title" style={{ margin: 0 }}>
                <Trophy size={20} style={{ color: 'var(--gold)' }} />
                分數排行榜
              </h2>
              <div style={{ display: 'flex', gap: 6 }}>
                {[
                  { id: 'today', label: '今日' },
                  { id: 'week', label: '本週' },
                  { id: 'all', label: '總榜' },
                ].map((p) => (
                  <button
                    key={p.id}
                    className={`btn btn-sm ${period === p.id ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setPeriod(p.id as 'today' | 'week' | 'all')}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {loadingLb ? (
              <p style={{ color: 'var(--ink-muted)' }}>載入中...</p>
            ) : entries.length === 0 ? (
              <p style={{ color: 'var(--ink-muted)' }}>此區間尚無紀錄，快來搶下第一名！</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="lb-table">
                  <thead>
                    <tr>
                      <th>排名</th>
                      <th>玩家</th>
                      <th>距離</th>
                      <th>礦物</th>
                      <th>圓度</th>
                      <th>光滑度</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.slice(0, 10).map((e, i) => {
                      const m = MINERAL_MAP[e.mineralId];
                      return (
                        <tr key={e.id}>
                          <td>
                            <span className={`lb-rank ${i < 3 ? `lb-rank-${i + 1}` : ''}`}>
                              {i + 1}
                            </span>
                          </td>
                          <td style={{ fontWeight: 700 }}>{e.playerName}</td>
                          <td style={{ fontWeight: 900, color: 'var(--accent)' }}>
                            {e.distance.toFixed(1)}m
                          </td>
                          <td>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                              <span
                                className="hud-mineral-dot"
                                style={{ background: m?.baseHex ?? '#777' }}
                              />
                              <span>{m?.name ?? '原石'}</span>
                            </span>
                          </td>
                          <td>{e.roundness}%</td>
                          <td>{e.smoothness}%</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div style={{ marginTop: 14, textAlign: 'right' }}>
              <Link href="/leaderboard" className="btn btn-secondary btn-sm">
                查看完整排行榜 →
              </Link>
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="card">
            <h2 className="section-title">常見問題</h2>
            {FAQ_ITEMS.map((item) => (
              <div key={item.q} className="faq-item">
                <h3 className="faq-q">{item.q}</h3>
                <p className="faq-a">{item.a}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'about' && (
          <div className="card">
            <h2 className="section-title">關於磨圓石頭滾出去</h2>
            <table className="lb-table">
              <tbody>
                <tr>
                  <th style={{ width: 140 }}>支援裝置</th>
                  <td>電腦、智慧型手機、平板電腦（網頁瀏覽器）</td>
                </tr>
                <tr>
                  <th>發布日期</th>
                  <td>2026年12月23日</td>
                </tr>
                <tr>
                  <th>開發</th>
                  <td>CAEN Games 復刻示範專案（Next.js + Three.js）</td>
                </tr>
                <tr>
                  <th>變現與認證</th>
                  <td>支援 Google AdSense H5 Games 獎勵廣告、免廣告會員切換、Google 登入</td>
                </tr>
                <tr>
                  <th>直播與影片</th>
                  <td>允許直播與營利（無需許可）</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Related & Community Games */}
        <section style={{ marginTop: 42 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 16,
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <h2 className="section-title" style={{ margin: 0 }}>
              同類型與社群上架遊戲
            </h2>
            <div style={{ display: 'flex', gap: 8 }}>
              <Link href="/publish" className="btn btn-primary btn-sm">
                上架我的遊戲
              </Link>
              <Link href="/games" className="btn btn-secondary btn-sm">
                免費網頁小遊戲一覽 →
              </Link>
            </div>
          </div>

          <div className="grid-games">
            {relatedGames.map((game) => (
              <Link key={game.id} href={`/games/${game.slug}`} className="game-card">
                <div
                  className="game-card-cover"
                  style={{ background: game.coverGradient }}
                >
                  {game.coverImageUrl ? (
                    <img src={game.coverImageUrl} alt={game.title} />
                  ) : (
                    <span>{game.coverEmoji}</span>
                  )}
                </div>
                <div className="game-card-body">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span className="tag" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                      {game.categoryLabel}
                    </span>
                    {game.hasRewardedAds && (
                      <span className="tag tag-gold" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                        獎勵廣告
                      </span>
                    )}
                  </div>
                  <h3 className="game-card-title">{game.title}</h3>
                  <p className="game-card-desc">{game.description}</p>
                  <div className="game-card-footer">
                    <span>
                      <Play size={12} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                      {game.playCount.toLocaleString()} 次遊玩
                    </span>
                    <span>遊玩 →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
