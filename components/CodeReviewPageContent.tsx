import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, Share2, Trophy, ArrowRight, Play, Sparkles, Clock } from 'lucide-react';
import { ACHIEVEMENTS, FAQ_ITEMS, SEED_GAMES } from '../lib/constants';
import { LOCALE_MAP, TRANSLATIONS, type SupportedLocale } from '../lib/i18n';
import type { GameItem, LeaderboardEntry } from '../lib/types';
import { useApp } from './AppContext';
import { CodeReviewGame } from './CodeReviewGame';
import { SeoHead, getSiteBaseUrl } from './SeoHead';

type TabKey = 'howto' | 'achievements' | 'leaderboard' | 'faq' | 'about';

export function CodeReviewPageContent({ forcedLocale }: { forcedLocale?: SupportedLocale }) {
  const { locale: ctxLocale, progress, toggleFavorite, showToast } = useApp();
  const activeLocale = forcedLocale ?? ctxLocale;
  const t = TRANSLATIONS[activeLocale];
  const localeInfo = LOCALE_MAP[activeLocale];

  const [activeTab, setActiveTab] = useState<TabKey>('howto');
  const [period, setPeriod] = useState<'today' | 'week' | 'all'>('all');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loadingLb, setLoadingLb] = useState(false);
  const [relatedGames, setRelatedGames] = useState<GameItem[]>(SEED_GAMES.slice(1));

  const isFav = progress.favorites.includes('code-review');

  const fetchLeaderboard = useCallback(async (p: 'today' | 'week' | 'all') => {
    setLoadingLb(true);
    try {
      const res = await fetch(`/api/leaderboard?game=code-review&period=${p}`);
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
    fetch('/api/games?status=all')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.games)) {
          setRelatedGames(d.games.filter((g: GameItem) => g.slug !== 'code-review').slice(0, 6));
        }
      })
      .catch(() => {});
  }, []);

  const handleShare = async () => {
    const shareData = {
      title: `${t.gameTitle} | ${t.brandName}`,
      text: t.gameDescription,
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
      // canceled
    }
  };

  const baseUrl = getSiteBaseUrl();
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'VideoGame',
      name: t.gameTitle,
      description: t.gameDescription,
      url: `${baseUrl}${localeInfo.routePath}`,
      inLanguage: localeInfo.htmlLang,
      genre: ['Educational', 'Simulation', 'Career Experience', 'Coding Quiz'],
      playMode: 'SinglePlayer',
      applicationCategory: 'Game',
      operatingSystem: 'Any (Web Browser)',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'TWD',
      },
      publisher: {
        '@type': 'Organization',
        name: t.brandName,
        url: baseUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: t.brandName,
      url: baseUrl,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${baseUrl}/games?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ];

  return (
    <>
      <SeoHead
        title={`${t.gameTitle} - ${t.gameSubtitle} | ${t.brandName}`}
        description={t.gameDescription}
        path={localeInfo.routePath}
        locale={activeLocale}
        includeAlternates
        keywords="軟體工程師, Code Review 遊戲, 職業體驗小遊戲, PR Review, Pull Request 練習, 資安漏洞, Bug 尋找, JobCraft 職感工坊"
        jsonLd={structuredData}
      />

      <div className="container" style={{ paddingBottom: 32 }}>
        {/* Main Interactive Career Game */}
        <CodeReviewGame
          onScoreSubmitted={() => fetchLeaderboard(period)}
          onViewLeaderboard={() => {
            setActiveTab('leaderboard');
            document.getElementById('game-details')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Game Title Bar */}
        <div className="game-meta-bar">
          <div>
            <h1 className="game-title">{t.gameTitle}</h1>
            <div className="game-tags">
              <span className="tag tag-accent">{t.originalTag}</span>
              <span className="tag tag-jade">{t.freeNoRegTag}</span>
              <span className="tag">{t.highScoreTag}</span>
              <span className="tag">{t.careerTag}</span>
              <span className="tag tag-gold">
                <Sparkles size={12} /> {t.rewardedAdsTag}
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
              {t.gameDescription}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
            <button
              className={`btn ${isFav ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => toggleFavorite('code-review')}
            >
              <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
              <span>{isFav ? t.favoritedBtn : t.favoriteBtn}</span>
            </button>
            <button className="btn btn-secondary" onClick={handleShare}>
              <Share2 size={16} />
              <span>{t.shareBtn}</span>
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div id="game-details" className="section-tabs" role="tablist">
          {[
            { id: 'howto', label: t.tabHowto },
            { id: 'achievements', label: t.tabAchievements },
            { id: 'leaderboard', label: t.tabLeaderboard },
            { id: 'faq', label: t.tabFaq },
            { id: 'about', label: t.tabAbout },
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

        {activeTab === 'howto' && (
          <div className="grid-2">
            <div className="card">
              <h2 className="section-title">{t.howtoTitle}</h2>
              <p style={{ margin: '0 0 12px', color: 'var(--ink-secondary)' }}>{t.howtoP1}</p>
              <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{t.howtoP2}</p>
            </div>
            <div className="card">
              <h2 className="section-title">{t.rulesTitle}</h2>
              <div style={{ display: 'grid', gap: 12 }}>
                <div>
                  <strong style={{ color: 'var(--jade)' }}>{t.rule1Title}</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    {t.rule1Desc}
                  </p>
                </div>
                <div>
                  <strong style={{ color: '#dc2626' }}>{t.rule2Title}</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    {t.rule2Desc}
                  </p>
                </div>
                <div>
                  <strong style={{ color: '#b45309' }}>{t.rule3Title}</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    {t.rule3Desc}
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
                {t.tabAchievements}（最高分 {progress.bestScore}）
              </h2>
              <Link href="/achievements" className="btn btn-secondary btn-sm">
                <span>{t.viewAllAchievements}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid-3">
              {ACHIEVEMENTS.slice(0, 3).map((ach) => {
                const unlocked = progress.unlockedAchievements.includes(ach.id);
                return (
                  <div key={ach.id} className={`achievement-card ${unlocked ? 'unlocked' : ''}`}>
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
                {t.tabLeaderboard}
              </h2>
              <div style={{ display: 'flex', gap: 6 }}>
                {[
                  { id: 'today', label: t.periodToday },
                  { id: 'week', label: t.periodWeek },
                  { id: 'all', label: t.periodAll },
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
              <p style={{ color: 'var(--ink-muted)' }}>此區間尚無紀錄，快來挑戰第一名！</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="lb-table">
                  <thead>
                    <tr>
                      <th>排名</th>
                      <th>玩家</th>
                      <th>分數</th>
                      <th>評級</th>
                      <th>抓蟲數</th>
                      <th>誤報</th>
                      <th>重複</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.slice(0, 10).map((e, i) => (
                      <tr key={e.id}>
                        <td>
                          <span className={`lb-rank ${i < 3 ? `lb-rank-${i + 1}` : ''}`}>
                            {i + 1}
                          </span>
                        </td>
                        <td style={{ fontWeight: 700 }}>{e.playerName}</td>
                        <td style={{ fontWeight: 900, color: 'var(--accent)' }}>{e.score}</td>
                        <td>
                          <span className="tag tag-gold">{e.rankGrade}</span>
                        </td>
                        <td>{e.issuesFound}</td>
                        <td>{e.wrongCount}</td>
                        <td>{e.duplicateCount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div style={{ marginTop: 14, textAlign: 'right' }}>
              <Link href="/leaderboard" className="btn btn-secondary btn-sm">
                {t.viewFullLeaderboard}
              </Link>
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="card">
            <h2 className="section-title">{t.faqTitle}</h2>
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
            <h2 className="section-title">{t.aboutTitle}</h2>
            <table className="lb-table">
              <tbody>
                <tr>
                  <th style={{ width: 140 }}>開發團隊</th>
                  <td>JobCraft 職感工坊（100% 原創作品）</td>
                </tr>
                <tr>
                  <th>發布日期</th>
                  <td>2026年12月27日</td>
                </tr>
                <tr>
                  <th>支援裝置</th>
                  <td>電腦、智慧型手機、平板電腦（網頁瀏覽器）</td>
                </tr>
                <tr>
                  <th>涵蓋語言</th>
                  <td>TypeScript、JavaScript、React (TSX)、Python、SQL</td>
                </tr>
                <tr>
                  <th>直播與教學</th>
                  <td>歡迎直播、課堂教學與營利使用（無需事先許可）</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Upcoming & Community Career Games */}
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
              {t.relatedGamesTitle}
            </h2>
            <div style={{ display: 'flex', gap: 8 }}>
              <Link href="/publish" className="btn btn-primary btn-sm">
                {t.publishMyGame}
              </Link>
              <Link href="/games" className="btn btn-secondary btn-sm">
                {t.allGamesLink}
              </Link>
            </div>
          </div>

          <div className="grid-games">
            {relatedGames.map((game) => (
              <Link
                key={game.id}
                href={game.status === 'coming-soon' ? '/games' : `/games/${game.slug}`}
                className="game-card"
              >
                <div className="game-card-cover" style={{ background: game.coverGradient }}>
                  <span>{game.coverEmoji}</span>
                </div>
                <div className="game-card-body">
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className="tag" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                      {game.categoryLabel}
                    </span>
                    {game.status === 'coming-soon' && (
                      <span className="tag tag-gold" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                        <Clock size={10} /> 籌備中
                      </span>
                    )}
                  </div>
                  <h3 className="game-card-title">{game.title}</h3>
                  <p className="game-card-desc">{game.description}</p>
                  <div className="game-card-footer">
                    <span>
                      {game.status === 'coming-soon' ? (
                        '敬請期待'
                      ) : (
                        <>
                          <Play size={12} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                          {game.playCount.toLocaleString()} 次遊玩
                        </>
                      )}
                    </span>
                    <span>{game.status === 'coming-soon' ? '規劃中' : '遊玩 →'}</span>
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
