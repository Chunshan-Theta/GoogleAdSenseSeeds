import type { NextApiRequest, NextApiResponse } from 'next';
import { CATEGORY_LABELS } from '../../../lib/constants';
import { readStore, slugify, writeStore } from '../../../lib/storage';
import type { GameCategory, GameItem, GameStatus } from '../../../lib/types';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const store = readStore();

  if (req.method === 'GET') {
    const { category, q, status, ownerId } = req.query;
    let items = [...store.games];

    if (typeof status === 'string' && status !== 'all') {
      items = items.filter((g) => g.status === status);
    } else if (!ownerId) {
      items = items.filter((g) => g.status === 'published');
    }

    if (typeof ownerId === 'string' && ownerId.trim()) {
      items = items.filter((g) => g.ownerId === ownerId);
    }

    if (typeof category === 'string' && category !== 'all') {
      items = items.filter((g) => g.category === category);
    }

    if (typeof q === 'string' && q.trim()) {
      const needle = q.trim().toLowerCase();
      items = items.filter(
        (g) =>
          g.title.toLowerCase().includes(needle) ||
          g.subtitle.toLowerCase().includes(needle) ||
          g.description.toLowerCase().includes(needle) ||
          g.tags.some((t) => t.toLowerCase().includes(needle)),
      );
    }

    items.sort((a, b) => b.playCount - a.playCount);
    return res.status(200).json({ games: items });
  }

  if (req.method === 'POST') {
    const body = req.body ?? {};
    const title = String(body.title ?? '').trim();
    const description = String(body.description ?? '').trim();

    if (!title || !description) {
      return res.status(400).json({ error: '請填寫遊戲名稱與簡介。' });
    }

    const category: GameCategory =
      body.category && body.category in CATEGORY_LABELS
        ? (body.category as GameCategory)
        : 'community';

    const requestedSlug = String(body.slug ?? '').trim() || title;
    let slug = slugify(requestedSlug);
    if (store.games.some((g) => g.slug === slug)) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const embedUrl = typeof body.embedUrl === 'string' ? body.embedUrl.trim() : '';
    if (embedUrl && !/^https?:\/\//i.test(embedUrl)) {
      return res.status(400).json({ error: '嵌入網址必須以 http:// 或 https:// 開頭。' });
    }

    const rawTags = Array.isArray(body.tags)
      ? body.tags
      : String(body.tags ?? '')
          .split(/[,，、]/)
          .map((s) => s.trim())
          .filter(Boolean);

    const status: GameStatus =
      body.status === 'draft' || body.status === 'review' ? body.status : 'published';

    const newGame: GameItem = {
      id: `game-${Date.now()}`,
      slug,
      title,
      subtitle: String(body.subtitle ?? '').trim() || '社群開發者上架的網頁遊戲',
      description,
      controls: String(body.controls ?? '').trim() || '支援滑鼠與觸控操作。',
      category,
      categoryLabel: CATEGORY_LABELS[category],
      tags: rawTags.length > 0 ? rawTags : ['社群上架', CATEGORY_LABELS[category]],
      playCount: 1,
      coverEmoji: String(body.coverEmoji ?? '🎮').slice(0, 4),
      coverGradient:
        String(body.coverGradient ?? '') ||
        'linear-gradient(135deg, #d96b43 0%, #f4a261 100%)',
      coverImageUrl:
        typeof body.coverImageUrl === 'string' && /^https?:\/\//i.test(body.coverImageUrl.trim())
          ? body.coverImageUrl.trim()
          : undefined,
      releaseDate: new Date().toLocaleDateString('zh-TW', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      developer: String(body.developer ?? '').trim() || String(body.ownerName ?? '獨立開發者'),
      supportedDevices: String(body.supportedDevices ?? '電腦、智慧型手機、平板電腦（網頁瀏覽器）'),
      streamingPolicy: body.streamingPolicy ? String(body.streamingPolicy) : '允許直播與營利',
      hasRewardedAds: Boolean(body.hasRewardedAds),
      gameType: embedUrl ? 'iframe' : 'mini-canvas',
      embedUrl: embedUrl || undefined,
      status,
      ownerId: typeof body.ownerId === 'string' ? body.ownerId : undefined,
      ownerName: typeof body.ownerName === 'string' ? body.ownerName : undefined,
      createdAt: new Date().toISOString(),
    };

    const next = {
      ...store,
      games: [newGame, ...store.games],
    };
    writeStore(next);
    return res.status(201).json({ game: newGame });
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method Not Allowed' });
}
