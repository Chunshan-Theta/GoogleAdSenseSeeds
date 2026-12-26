import React, { useCallback, useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { UploadCloud, Trash2, ExternalLink, Sparkles, LogIn } from 'lucide-react';
import { CATEGORY_LABELS } from '../lib/constants';
import type { GameCategory, GameItem } from '../lib/types';
import { useApp } from '../components/AppContext';

const EMOJI_CHOICES = ['🎮', '🪨', '🚀', '🧩', '🏎️', '🎯', '🐱', '🌸', '⚡', '🎲'];
const GRADIENT_CHOICES = [
  'linear-gradient(135deg, #d96b43 0%, #f4a261 100%)',
  'linear-gradient(135deg, #2d6a4f 0%, #52b788 100%)',
  'linear-gradient(135deg, #1c428c 0%, #4895ef 100%)',
  'linear-gradient(135deg, #7c4ab5 0%, #c77dff 100%)',
  'linear-gradient(135deg, #f77f00 0%, #fcbf49 100%)',
];

export default function PublishGamePage() {
  const { user, openAuthModal, showToast } = useApp();
  const [myGames, setMyGames] = useState<GameItem[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [controls, setControls] = useState('使用滑鼠點擊或手機觸控操作。');
  const [category, setCategory] = useState<GameCategory>('community');
  const [tags, setTags] = useState('HTML5, 免費, 休閒');
  const [embedUrl, setEmbedUrl] = useState('');
  const [coverEmoji, setCoverEmoji] = useState('🎮');
  const [coverGradient, setCoverGradient] = useState(GRADIENT_CHOICES[0]);
  const [hasRewardedAds, setHasRewardedAds] = useState(true);

  const fetchGames = useCallback(async () => {
    try {
      const res = await fetch('/api/games?status=all');
      const data = await res.json();
      if (Array.isArray(data.games)) {
        setMyGames(data.games.filter((g: GameItem) => g.slug !== 'marumete-korogashite'));
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetchGames();
  }, [fetchGames]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      openAuthModal();
      showToast('請先使用 Google 登入後再上架遊戲');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/games', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          subtitle,
          description,
          controls,
          category,
          tags,
          embedUrl,
          coverEmoji,
          coverGradient,
          hasRewardedAds,
          ownerId: user.id,
          ownerName: user.name,
          developer: user.name,
          status: 'published',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '上架失敗');
      showToast(`已成功上架「${data.game.title}」！`);
      setTitle('');
      setSubtitle('');
      setDescription('');
      setEmbedUrl('');
      await fetchGames();
    } catch (err) {
      showToast(err instanceof Error ? err.message : '上架失敗');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (slug: string, name: string) => {
    try {
      const res = await fetch(`/api/games/${encodeURIComponent(slug)}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('刪除失敗');
      showToast(`已移除「${name}」`);
      await fetchGames();
    } catch {
      showToast('無法刪除遊戲');
    }
  };

  const handleToggleRewardAds = async (game: GameItem) => {
    try {
      const res = await fetch(`/api/games/${encodeURIComponent(game.slug)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hasRewardedAds: !game.hasRewardedAds }),
      });
      if (!res.ok) throw new Error();
      showToast(!game.hasRewardedAds ? '已啟用獎勵廣告' : '已關閉獎勵廣告');
      await fetchGames();
    } catch {
      showToast('更新失敗');
    }
  };

  return (
    <>
      <Head>
        <title>遊戲上架中心 | CAEN Games</title>
      </Head>
      <div className="container" style={{ padding: '28px 20px 44px' }}>
        <div style={{ marginBottom: 24 }}>
          <span className="tag tag-accent" style={{ marginBottom: 8 }}>
            開發者專區
          </span>
          <h1 className="game-title">遊戲上架中心</h1>
          <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)', maxWidth: 680 }}>
            將你的 HTML5、Three.js 或 WebGL 網頁遊戲發佈至 CAEN Games 平台。可選填外部嵌入網址，或直接使用內建互動示範播放器並整合 Google AdSense 獎勵廣告。
          </p>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Publish Form */}
          <form className="card" onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 className="section-title" style={{ margin: 0 }}>
                <UploadCloud size={20} style={{ color: 'var(--accent)' }} />
                發佈新遊戲
              </h2>
              {!user && (
                <button type="button" className="btn btn-secondary btn-sm" onClick={openAuthModal}>
                  <LogIn size={14} />
                  先登入 Google
                </button>
              )}
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="g-title">
                遊戲名稱 *
              </label>
              <input
                id="g-title"
                className="form-input"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="例如：超音速平衡球"
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="g-subtitle">
                副標題
              </label>
              <input
                id="g-subtitle"
                className="form-input"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="一句話描述你的遊戲特色"
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="g-desc">
                遊戲簡介 *
              </label>
              <textarea
                id="g-desc"
                className="form-textarea"
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="介紹遊戲玩法、目標與特色..."
              />
            </div>

            <div className="grid-2">
              <div className="form-field">
                <label className="form-label" htmlFor="g-cat">
                  分類
                </label>
                <select
                  id="g-cat"
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as GameCategory)}
                >
                  {(Object.keys(CATEGORY_LABELS) as GameCategory[]).map((cat) => (
                    <option key={cat} value={cat}>
                      {CATEGORY_LABELS[cat]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="g-tags">
                  標籤（逗號分隔）
                </label>
                <input
                  id="g-tags"
                  className="form-input"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="g-embed">
                嵌入網址（選填，支援 HTML5 / Three.js iframe）
              </label>
              <input
                id="g-embed"
                className="form-input"
                type="url"
                value={embedUrl}
                onChange={(e) => setEmbedUrl(e.target.value)}
                placeholder="https://your-game.example.com"
              />
              <span className="form-hint">若留空，將自動啟用內建互動示範播放器。</span>
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="g-controls">
                操作說明
              </label>
              <input
                id="g-controls"
                className="form-input"
                value={controls}
                onChange={(e) => setControls(e.target.value)}
              />
            </div>

            <div className="form-field">
              <span className="form-label">封面圖示與底色</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {EMOJI_CHOICES.map((em) => (
                  <button
                    type="button"
                    key={em}
                    onClick={() => setCoverEmoji(em)}
                    className={`btn btn-sm ${coverEmoji === em ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {em}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                {GRADIENT_CHOICES.map((grad) => (
                  <button
                    type="button"
                    key={grad}
                    onClick={() => setCoverGradient(grad)}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: grad,
                      border:
                        coverGradient === grad ? '3px solid var(--ink)' : '1px solid var(--line)',
                    }}
                    aria-label="選擇封面漸層"
                  />
                ))}
              </div>
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.9rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={hasRewardedAds}
                onChange={(e) => setHasRewardedAds(e.target.checked)}
              />
              <Sparkles size={15} style={{ color: 'var(--gold)' }} />
              <span>啟用遊戲獎勵廣告（Rewarded Ads / AdSense H5 Games）</span>
            </label>

            <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
              <UploadCloud size={18} />
              <span>{submitting ? '上架中...' : user ? '立即上架遊戲' : '登入後上架遊戲'}</span>
            </button>
          </form>

          {/* Preview + Manage List */}
          <div style={{ display: 'grid', gap: 18 }}>
            <div className="card">
              <h3 style={{ margin: '0 0 12px', fontSize: '1rem', fontWeight: 800 }}>即時卡片預覽</h3>
              <div className="game-card" style={{ maxWidth: 320 }}>
                <div className="game-card-cover" style={{ background: coverGradient }}>
                  <span>{coverEmoji}</span>
                </div>
                <div className="game-card-body">
                  <div style={{ display: 'flex', gap: 6 }}>
                    <span className="tag" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                      {CATEGORY_LABELS[category]}
                    </span>
                    {hasRewardedAds && (
                      <span className="tag tag-gold" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                        獎勵廣告
                      </span>
                    )}
                  </div>
                  <h4 className="game-card-title">{title || '你的遊戲名稱'}</h4>
                  <p className="game-card-desc">
                    {description || '在左側填寫簡介後，這裡會即時顯示玩家看到的遊戲卡片。'}
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 style={{ margin: '0 0 12px', fontSize: '1rem', fontWeight: 800 }}>
                已上架遊戲管理（{myGames.length}）
              </h3>
              <div style={{ display: 'grid', gap: 10 }}>
                {myGames.map((g) => (
                  <div
                    key={g.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      padding: 10,
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--line)',
                      background: 'var(--bg)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                      <span style={{ fontSize: '1.6rem' }}>{g.coverEmoji}</span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>{g.title}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                          {g.categoryLabel} • {g.playCount.toLocaleString()} 次遊玩
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                      <button
                        type="button"
                        className={`btn btn-sm ${g.hasRewardedAds ? 'btn-gold' : 'btn-secondary'}`}
                        onClick={() => handleToggleRewardAds(g)}
                        title="切換獎勵廣告"
                      >
                        <Sparkles size={13} />
                      </button>
                      <Link href={`/games/${g.slug}`} className="btn btn-secondary btn-sm">
                        <ExternalLink size={13} />
                      </Link>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(g.slug, g.title)}
                        title="刪除"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
