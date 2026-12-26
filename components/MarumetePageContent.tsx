import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Heart, Share2, Trophy, ArrowRight, Play, Sparkles } from 'lucide-react';
import {
  ACHIEVEMENTS,
  FAQ_ITEMS,
  MINERAL_MAP,
  SEED_GAMES,
} from '../lib/constants';
import { LOCALE_MAP, TRANSLATIONS, type SupportedLocale } from '../lib/i18n';
import type { GameItem, LeaderboardEntry } from '../lib/types';
import { useApp } from './AppContext';
import { SeoHead, getSiteBaseUrl } from './SeoHead';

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

export function MarumetePageContent({ forcedLocale }: { forcedLocale?: SupportedLocale }) {
  const { locale: ctxLocale, progress, toggleFavorite, showToast } = useApp();
  const activeLocale = forcedLocale ?? ctxLocale;
  const t = TRANSLATIONS[activeLocale];
  const localeInfo = LOCALE_MAP[activeLocale];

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
          setRelatedGames(
            d.games.filter((g: GameItem) => g.slug !== 'marumete-korogashite').slice(0, 6),
          );
        }
      })
      .catch(() => {});
  }, []);

  const handleShare = async () => {
    const shareData = {
      title: `${t.gameTitle} - ${t.gameSubtitle}`,
      text: t.gameDescription,
      url: typeof window !== 'undefined' ? window.location.href : '',
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        showToast('URL Copied!');
      }
    } catch {
      // user canceled
    }
  };

  const baseUrl = getSiteBaseUrl();
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'VideoGame',
      name: t.gameTitle,
      alternateName: ['磨圓石頭滾出去', '丸めて転がして', 'Marumete Korogashite', 'Polish & Roll'],
      description: t.gameDescription,
      url: `${baseUrl}${localeInfo.routePath}`,
      inLanguage: localeInfo.htmlLang,
      genre: ['Physics', 'Simulation', 'Casual', '3D Browser Game'],
      playMode: 'SinglePlayer',
      applicationCategory: 'Game',
      operatingSystem: 'Any (Web Browser)',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'JPY',
      },
      publisher: {
        '@type': 'Organization',
        name: 'CAEN Games',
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
      name: 'CAEN Games',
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
        title={`${t.gameTitle} - ${t.gameSubtitle} | CAEN Games`}
        description={t.gameDescription}
        path={localeInfo.routePath}
        locale={activeLocale}
        includeAlternates
        jsonLd={structuredData}
      />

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
            <h1 className="game-title">{t.gameTitle}</h1>
            <div className="game-tags">
              <span className="tag tag-accent">{t.playCountTag}</span>
              <span className="tag tag-jade">{t.freeNoRegTag}</span>
              <span className="tag">{t.highScoreTag}</span>
              <span className="tag">{t.physicsTag}</span>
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
              onClick={() => toggleFavorite('marumete-korogashite')}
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

        {/* Tab Content */}
        {activeTab === 'howto' && (
          <div className="grid-2">
            <div className="card">
              <h2 className="section-title">{t.howtoTitle}</h2>
              <p style={{ margin: '0 0 12px', color: 'var(--ink-secondary)' }}>{t.howtoP1}</p>
              <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{t.howtoP2}</p>
            </div>

            <div className="card">
              <h2 className="section-title">{t.factorsTitle}</h2>
              <div style={{ display: 'grid', gap: 12 }}>
                <div>
                  <strong style={{ color: 'var(--jade)' }}>{t.factor1Title}</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    {t.factor1Desc}
                  </p>
                </div>
                <div>
                  <strong style={{ color: '#2b59c3' }}>{t.factor2Title}</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    {t.factor2Desc}
                  </p>
                </div>
                <div>
                  <strong style={{ color: 'var(--accent)' }}>{t.factor3Title}</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    {t.factor3Desc}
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
                {t.tabAchievements} ({progress.discoveredMinerals.length} / 9)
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
                  <div
                    key={ach.id}
                    className={`achievement-card ${unlocked ? 'unlocked' : ''}`}
                  >
                    <div className={`tier-badge tier-${ach.tier}`}>{ach.tier}</div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <strong style={{ fontSize: '0.96rem' }}>{ach.title}</strong>
                        <span className={`tag ${unlocked ? 'tag-jade' : ''}`}>
                          {unlocked ? '✓' : '—'}
                        </span>
                      </div>
                      <p style={{ margin: '4px 0 6px', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                        {ach.description}
                      </p>
                      <span style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', fontWeight: 700 }}>
                        {ach.unlockRate} • {ach.rarityLabel}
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
              <p style={{ color: 'var(--ink-muted)' }}>Loading...</p>
            ) : entries.length === 0 ? (
              <p style={{ color: 'var(--ink-muted)' }}>No records yet.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="lb-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Player</th>
                      <th>Distance</th>
                      <th>Mineral</th>
                      <th>Roundness</th>
                      <th>Smoothness</th>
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
                              <span>{m?.name ?? '—'}</span>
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
                  <th style={{ width: 140 }}>Devices</th>
                  <td>Desktop, Smartphone, Tablet (Web Browser / WebGL)</td>
                </tr>
                <tr>
                  <th>Release</th>
                  <td>2026-12-23</td>
                </tr>
                <tr>
                  <th>Engine</th>
                  <td>Next.js 15 + Three.js + i18n (zh-Hant / ja / en / zh-Hans)</td>
                </tr>
                <tr>
                  <th>SEO / AIEO</th>
                  <td>VideoGame & FAQPage JSON-LD, hreflang, dynamic sitemap.xml, llms.txt</td>
                </tr>
                <tr>
                  <th>Streaming</th>
                  <td>Allowed with monetization (no permission required)</td>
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
              <Link key={game.id} href={`/games/${game.slug}`} className="game-card">
                <div className="game-card-cover" style={{ background: game.coverGradient }}>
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
                        {t.rewardedAdsTag}
                      </span>
                    )}
                  </div>
                  <h3 className="game-card-title">{game.title}</h3>
                  <p className="game-card-desc">{game.description}</p>
                  <div className="game-card-footer">
                    <span>
                      <Play size={12} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                      {game.playCount.toLocaleString()}
                    </span>
                    <span>→</span>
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
