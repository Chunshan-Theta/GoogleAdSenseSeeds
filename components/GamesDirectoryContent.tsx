import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, Play, UploadCloud, Sparkles, Clock, ArrowRight } from 'lucide-react';
import { CATEGORY_LABELS, SEED_GAMES } from '../lib/constants';
import type { GameCategory, GameItem } from '../lib/types';
import { SeoHead, getSiteBaseUrl } from './SeoHead';

export function GamesDirectoryContent({ path = '/' }: { path?: string }) {
  const [games, setGames] = useState<GameItem[]>(SEED_GAMES);
  const [category, setCategory] = useState<'all' | GameCategory>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ status: 'all' });
    if (category !== 'all') params.set('category', category);
    if (query.trim()) params.set('q', query.trim());

    fetch(`/api/games?${params.toString()}`, { signal: controller.signal })
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.games)) setGames(d.games);
      })
      .catch(() => {});

    return () => controller.abort();
  }, [category, query]);

  const baseUrl = getSiteBaseUrl();
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'JobCraft 職感工坊',
      url: baseUrl,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${baseUrl}/games?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '職業體驗遊戲一覽',
      description: '探索 100% 原創的職業體驗網頁小遊戲，透過短小精悍的互動關卡體驗不同職業的真實決策與日常。',
      url: `${baseUrl}${path}`,
    },
  ];

  const featuredGame = games.find((g) => g.slug === 'code-review') ?? SEED_GAMES[0];
  const showFeaturedBanner = path === '/' && category === 'all' && !query.trim();

  return (
    <>
      <SeoHead
        title="職業體驗遊戲一覽 | JobCraft 職感工坊"
        description="探索 100% 原創的職業體驗網頁小遊戲，從軟體工程師 Code Review 到更多職場模擬，免下載即開即玩。"
        path={path}
        jsonLd={structuredData}
      />
      <div className="container" style={{ padding: '28px 20px 44px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 14,
            marginBottom: 22,
          }}
        >
          <div>
            <h1 className="game-title">職業體驗遊戲一覽</h1>
            <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)' }}>
              透過短小精悍的互動關卡，體驗不同職業的真實決策與日常。
            </p>
          </div>
          <Link href="/publish" className="btn btn-primary">
            <UploadCloud size={16} />
            <span>上架原創遊戲</span>
          </Link>
        </div>

        {showFeaturedBanner && (
          <Link
            href="/zh-hant/code-review"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
              padding: '24px 28px',
              marginBottom: 22,
              borderRadius: 'var(--radius-lg)',
              background: featuredGame.coverGradient,
              color: '#fff',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <span
                className="tag"
                style={{
                  background: 'rgba(255,255,255,0.18)',
                  color: '#fff',
                  border: 'none',
                  marginBottom: 10,
                }}
              >
                主打上線 • {featuredGame.categoryLabel}
              </span>
              <h2 style={{ margin: '0 0 8px', fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)', fontWeight: 900 }}>
                {featuredGame.coverEmoji} {featuredGame.title}
              </h2>
              <p style={{ margin: 0, fontSize: '0.94rem', opacity: 0.92, lineHeight: 1.55 }}>
                {featuredGame.description}
              </p>
            </div>
            <span
              className="btn btn-lg"
              style={{ background: '#fff', color: '#0f172a', flexShrink: 0 }}
            >
              <span>立即開始挑戰</span>
              <ArrowRight size={17} />
            </span>
          </Link>
        )}

        <div
          className="card"
          style={{
            marginBottom: 22,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            padding: 14,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            <button
              className={`btn btn-sm ${category === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setCategory('all')}
            >
              全部
            </button>
            {(Object.keys(CATEGORY_LABELS) as GameCategory[]).map((cat) => (
              <button
                key={cat}
                className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setCategory(cat)}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', minWidth: 230, flex: '0 1 280px' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 11,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--ink-muted)',
              }}
            />
            <input
              className="form-input"
              style={{ paddingLeft: 34 }}
              placeholder="搜尋職業或遊戲名稱..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {games.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ margin: '0 0 12px', fontWeight: 700 }}>沒有符合條件的遊戲。</p>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
            >
              清除篩選條件
            </button>
          </div>
        ) : (
          <div className="grid-games">
            {games.map((game) => {
              const href =
                game.slug === 'code-review'
                  ? '/zh-hant/code-review'
                  : `/games/${game.slug}`;
              return (
                <Link key={game.id} href={href} className="game-card">
                  <div className="game-card-cover" style={{ background: game.coverGradient }}>
                    <span>{game.coverEmoji}</span>
                  </div>
                  <div className="game-card-body">
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <span className="tag" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                        {game.categoryLabel}
                      </span>
                      {game.status === 'coming-soon' ? (
                        <span className="tag tag-gold" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                          <Clock size={10} /> 籌備中
                        </span>
                      ) : game.hasRewardedAds ? (
                        <span className="tag tag-gold" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                          <Sparkles size={10} /> 含獎勵提示
                        </span>
                      ) : null}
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
                      <span>{game.status === 'coming-soon' ? '規劃中' : '開始體驗 →'}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
