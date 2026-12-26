import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Heart, Share2, ArrowLeft, Sparkles } from 'lucide-react';
import { MarumetePageContent } from '../../components/MarumetePageContent';
import { MiniCanvasGame } from '../../components/MiniCanvasGame';
import { useApp } from '../../components/AppContext';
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
    if (slug === 'marumete-korogashite') {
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
        // Increment play count asynchronously
        fetch(`/api/games/${encodeURIComponent(slug)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ incrementPlay: true }),
        }).catch(() => {});
      })
      .catch((err) => setError(err instanceof Error ? err.message : '載入失敗'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (slug === 'marumete-korogashite') {
    return <MarumetePageContent />;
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
          返回遊戲一覽
        </Link>
      </div>
    );
  }

  const isFav = progress.favorites.includes(game.slug);

  return (
    <>
      <Head>
        <title>{game.title} | CAEN Games</title>
        <meta name="description" content={game.description} />
      </Head>
      <div className="container" style={{ padding: '18px 20px 40px' }}>
        <div style={{ marginBottom: 12 }}>
          <Link href="/games" className="btn btn-ghost btn-sm">
            <ArrowLeft size={14} />
            <span>返回全部遊戲</span>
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
          <MiniCanvasGame
            title={game.title}
            emoji={game.coverEmoji}
            slug={game.slug}
            hasRewardedAds={game.hasRewardedAds}
          />
        )}

        <div className="game-meta-bar">
          <div>
            <h1 className="game-title">{game.title}</h1>
            <div className="game-tags">
              <span className="tag tag-accent">{game.playCount.toLocaleString()} 次遊玩</span>
              <span className="tag">{game.categoryLabel}</span>
              {game.hasRewardedAds && (
                <span className="tag tag-gold">
                  <Sparkles size={12} /> 含獎勵廣告
                </span>
              )}
              {game.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <p style={{ margin: '12px 0 0', maxWidth: 720, color: 'var(--ink-secondary)' }}>
              {game.description}
            </p>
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

        <div className="grid-2">
          <div className="card">
            <h2 className="section-title">操作與玩法</h2>
            <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{game.controls}</p>
          </div>
          <div className="card">
            <h2 className="section-title">遊戲資訊</h2>
            <table className="lb-table">
              <tbody>
                <tr>
                  <th>開發者</th>
                  <td>{game.developer}</td>
                </tr>
                <tr>
                  <th>上架日期</th>
                  <td>{game.releaseDate}</td>
                </tr>
                <tr>
                  <th>支援裝置</th>
                  <td>{game.supportedDevices}</td>
                </tr>
                <tr>
                  <th>直播政策</th>
                  <td>{game.streamingPolicy}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
