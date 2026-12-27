import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Heart, Share2, ArrowLeft, Clock } from 'lucide-react';
import { CodeReviewPageContent } from '../../components/CodeReviewPageContent';
import { useApp } from '../../components/AppContext';
import { SeoHead } from '../../components/SeoHead';
import type { GameItem } from '../../lib/types';

export default function DynamicGamePage() {
  const router = useRouter();
  const { slug } = router.query;
  const { progress, toggleFavorite, showToast } = useApp();
  const [game, setGame] = useState<GameItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug || typeof slug !== 'string') return;
    if (slug === 'code-review') {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    fetch(`/api/games/${encodeURIComponent(slug)}`)
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || '找不到此遊戲');
        setGame(d.game);
      })
      .catch((err) => setError(err instanceof Error ? err.message : '載入失敗'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (slug === 'code-review') {
    return <CodeReviewPageContent />;
  }

  if (loading) {
    return (
      <div className="container" style={{ padding: '48px 20px', textAlign: 'center' }}>
        載入遊戲中...
      </div>
    );
  }

  if (error || !game) {
    return (
      <div className="container" style={{ padding: '48px 20px', textAlign: 'center' }}>
        <h1>{error || '找不到此遊戲'}</h1>
        <Link href="/games" className="btn btn-primary">
          返回職業遊戲一覽
        </Link>
      </div>
    );
  }

  const isFav = progress.favorites.includes(game.slug);

  return (
    <>
      <SeoHead
        title={`${game.title} | JobCraft 職感工坊`}
        description={game.description}
        path={`/games/${game.slug}`}
      />
      <div className="container" style={{ padding: '18px 20px 40px' }}>
        <div style={{ marginBottom: 12 }}>
          <Link href="/games" className="btn btn-ghost btn-sm">
            <ArrowLeft size={14} />
            <span>返回職業遊戲一覽</span>
          </Link>
        </div>

        {game.gameType === 'iframe' && game.embedUrl ? (
          <div className="game-shell" style={{ background: '#111' }}>
            <iframe
              src={game.embedUrl}
              title={game.title}
              style={{ width: '100%', height: 'min(70vh, 620px)', border: 'none', display: 'block' }}
              sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-popups"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="card" style={{ padding: '48px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: 10 }}>{game.coverEmoji}</div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.5rem', fontWeight: 900 }}>{game.title}</h2>
            <p style={{ margin: '0 0 18px', color: 'var(--ink-secondary)' }}>{game.description}</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <span className="tag tag-gold">
                <Clock size={14} /> 企劃與關卡設計中，敬請期待
              </span>
              <Link href="/zh-hant/code-review" className="btn btn-primary">
                先體驗：軟體工程師 Code Review
              </Link>
            </div>
          </div>
        )}

        <div className="game-meta-bar">
          <div>
            <h1 className="game-title">{game.title}</h1>
            <div className="game-tags">
              <span className="tag">{game.categoryLabel}</span>
              {game.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className={`btn ${isFav ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => toggleFavorite(game.slug)}
            >
              <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
              <span>{isFav ? '已收藏' : '收藏'}</span>
            </button>
            <button
              className="btn btn-secondary"
              onClick={async () => {
                await navigator.clipboard.writeText(window.location.href);
                showToast('已複製遊戲網址');
              }}
            >
              <Share2 size={16} />
              <span>分享</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
