import type { NextApiRequest, NextApiResponse } from 'next';
import { readStore, writeStore } from '../../lib/storage';
import type { LeaderboardEntry } from '../../lib/types';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const store = readStore();

  if (req.method === 'GET') {
    const gameSlug =
      typeof req.query.game === 'string' && req.query.game.trim()
        ? req.query.game.trim()
        : 'marumete-korogashite';
    const period =
      typeof req.query.period === 'string' ? req.query.period : 'all';

    const now = Date.now();
    let entries = store.leaderboard.filter((e) => e.gameSlug === gameSlug);

    if (period === 'today') {
      entries = entries.filter((e) => now - new Date(e.createdAt).getTime() <= 24 * 60 * 60 * 1000);
    } else if (period === 'week') {
      entries = entries.filter(
        (e) => now - new Date(e.createdAt).getTime() <= 7 * 24 * 60 * 60 * 1000,
      );
    }

    entries.sort((a, b) => b.distance - a.distance);
    return res.status(200).json({ entries: entries.slice(0, 50), period });
  }

  if (req.method === 'POST') {
    const body = req.body ?? {};
    const distance = Number(body.distance);
    const roundness = Number(body.roundness);
    const diameter = Number(body.diameter);
    const smoothness = Number(body.smoothness);
    const playerName = String(body.playerName ?? '').trim().slice(0, 28) || '匿名石匠';

    if (!Number.isFinite(distance) || distance < 0 || distance > 60) {
      return res.status(400).json({ error: '距離數值無效。' });
    }

    const entry: LeaderboardEntry = {
      id: `lb-${Date.now()}`,
      gameSlug: String(body.gameSlug ?? 'marumete-korogashite'),
      userId: String(body.userId ?? `guest-${Date.now()}`),
      playerName,
      playerPicture:
        typeof body.playerPicture === 'string' ? body.playerPicture : undefined,
      distance: Math.round(distance * 10) / 10,
      roundness: Math.round(Math.max(0, Math.min(100, roundness || 0)) * 10) / 10,
      diameter: Math.round(Math.max(0, Math.min(30, diameter || 0)) * 10) / 10,
      smoothness: Math.round(Math.max(0, Math.min(100, smoothness || 0)) * 10) / 10,
      mineralId: String(body.mineralId ?? 'malachite'),
      usedGuide: Boolean(body.usedGuide),
      createdAt: new Date().toISOString(),
    };

    const next = {
      ...store,
      leaderboard: [entry, ...store.leaderboard].sort((a, b) => b.distance - a.distance).slice(0, 200),
    };
    writeStore(next);
    return res.status(201).json({ entry });
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method Not Allowed' });
}
