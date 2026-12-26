import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Search, Play, UploadCloud, Sparkles } from 'lucide-react';
import { CATEGORY_LABELS, SEED_GAMES } from '../../lib/constants';
import type { GameCategory, GameItem } from '../../lib/types';

export default function GamesDirectoryPage() {
  const [games, setGames] = useState<GameItem[]>(SEED_GAMES);
  const [category, setCategory] = useState<'all' | GameCategory>('all');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    const params = new URLSearchParams({ status: 'published' });
    if (category !== 'all') params.set('category', category);
    if (query.trim()) params.set('q', query.trim());

    fetch(`/api/games?${params.toString()}`, { signal: controller.signal })
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.games)) setGames(d.games);
      })
      .catch(() => {})
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [category, query]);

  return (
    <>
      <Head>
        <title>全部遊戲一覽 | CAEN Games</title>
      </Head>
      <div className="container" style={{ padding: '28px 20px 40px' }}>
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
            <h1 className="game-title">免費網頁小遊戲一覽</h1>
            <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)' }}>
              免下載、免註冊，包含官方精選與社群開發者上架的 HTML5 / Three.js 作品。
            </p>
          </div>
          <Link href="/publish" className="btn btn-primary">
            <UploadCloud size={16} />
            <span>上架我的遊戲</span>
          </Link>
        </div>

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
              placeholder="搜尋遊戲名稱或標籤..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {loading && games.length === 0 ? (
          <p style={{ color: 'var(--ink-muted)' }}>載入遊戲清單中...</p>
        ) : games.length === 0 ? (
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
            {games.map((game) => (
              <Link
                key={game.id}
                href={
                  game.slug === 'marumete-korogashite'
                    ? '/zh-hant/marumete-korogashite'
                    : `/games/${game.slug}`
                }
                className="game-card"
              >
                <div className="game-card-cover" style={{ background: game.coverGradient }}>
                  {game.coverImageUrl ? (
                    <img src={game.coverImageUrl} alt={game.title} />
                  ) : (
                    <span>{game.coverEmoji}</span>
                  )}
                </div>
                <div className="game-card-body">
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className="tag" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                      {game.categoryLabel}
                    </span>
                    {game.hasRewardedAds && (
                      <span className="tag tag-gold" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                        <Sparkles size={10} /> 獎勵廣告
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
        )}
      </div>
    </>
  );
}
