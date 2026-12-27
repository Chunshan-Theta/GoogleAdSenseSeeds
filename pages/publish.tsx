import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { UploadCloud, Trash2, ExternalLink, Sparkles, LogIn } from 'lucide-react';
import { CATEGORY_LABELS } from '../lib/constants';
import type { GameCategory, GameItem } from '../lib/types';
import { useApp } from '../components/AppContext';
import { SeoHead } from '../components/SeoHead';

const EMOJI_CHOICES = ['💻', '🩺', '⚖️', '🎨', '🏗️', '☕', '✈️', '🎬', '📊', '🔧'];
const GRADIENT_CHOICES = [
  'linear-gradient(135deg, #0f172a 0%, #0ea5e9 100%)',
  'linear-gradient(135deg, #065f46 0%, #10b981 100%)',
  'linear-gradient(135deg, #9a3412 0%, #ea580c 100%)',
  'linear-gradient(135deg, #3730a3 0%, #6366f1 100%)',
  'linear-gradient(135deg, #3f3f46 0%, #71717a 100%)',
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
  const [tags, setTags] = useState('原創, 職業體驗, HTML5');
  const [embedUrl, setEmbedUrl] = useState('');
  const [coverEmoji, setCoverEmoji] = useState('💻');
  const [coverGradient, setCoverGradient] = useState(GRADIENT_CHOICES[0]);
  const [hasRewardedAds, setHasRewardedAds] = useState(true);

  const fetchGames = useCallback(async () => {
    try {
      const res = await fetch('/api/games?status=all');
      const data = await res.json();
      if (Array.isArray(data.games)) {
        setMyGames(data.games.filter((g: GameItem) => g.slug !== 'code-review'));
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

  return (
    <>
      <SeoHead
        title="原創職業遊戲上架中心 | JobCraft 職感工坊"
        description="將你的原創職業體驗 HTML5 / WebGL 遊戲上架到 JobCraft 職感工坊。"
        path="/publish"
      />
      <div className="container" style={{ padding: '28px 20px 44px' }}>
        <div style={{ marginBottom: 24 }}>
          <span className="tag tag-accent" style={{ marginBottom: 8 }}>
            創作者專區
          </span>
          <h1 className="game-title">遊戲上架中心</h1>
          <p style={{ margin: '6px 0 0', color: 'var(--ink-secondary)', maxWidth: 680 }}>
            將你製作的原創「職業體驗」網頁遊戲發佈到 JobCraft 職感工坊，支援外部 HTML5 / WebGL 嵌入網址與獎勵廣告設定。
          </p>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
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
                placeholder="例如：產品經理：需求排優先級"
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
                placeholder="一句話介紹玩家會體驗到的職業日常"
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
                placeholder="說明玩法、計分機制與學習亮點..."
              />
            </div>

            <div className="grid-2">
              <div className="form-field">
                <label className="form-label" htmlFor="g-cat">
                  職業分類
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
                嵌入網址（選填，支援 HTTPS iframe）
              </label>
              <input
                id="g-embed"
                className="form-input"
                type="url"
                value={embedUrl}
                onChange={(e) => setEmbedUrl(e.target.value)}
                placeholder="https://your-career-game.example.com"
              />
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
              <span>啟用獎勵廣告提示（Rewarded Ads）</span>
            </label>

            <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
              <UploadCloud size={18} />
              <span>{submitting ? '上架中...' : user ? '立即上架遊戲' : '登入後上架遊戲'}</span>
            </button>
          </form>

          <div style={{ display: 'grid', gap: 18 }}>
            <div className="card">
              <h3 style={{ margin: '0 0 12px', fontSize: '1rem', fontWeight: 800 }}>即時卡片預覽</h3>
              <div className="game-card" style={{ maxWidth: 320 }}>
                <div className="game-card-cover" style={{ background: coverGradient }}>
                  <span>{coverEmoji}</span>
                </div>
                <div className="game-card-body">
                  <span className="tag" style={{ fontSize: '0.7rem', padding: '2px 8px', width: 'fit-content' }}>
                    {CATEGORY_LABELS[category]}
                  </span>
                  <h4 className="game-card-title">{title || '你的原創職業遊戲'}</h4>
                  <p className="game-card-desc">
                    {description || '在左側填寫簡介後，這裡會即時顯示玩家看到的遊戲卡片。'}
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 style={{ margin: '0 0 12px', fontSize: '1rem', fontWeight: 800 }}>
                其他遊戲與籌備中清單（{myGames.length}）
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
                          {g.categoryLabel} • {g.status === 'coming-soon' ? '籌備中' : '已上架'}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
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
