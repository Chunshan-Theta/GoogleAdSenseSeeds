import type { NextApiRequest, NextApiResponse } from 'next';
import { readStore, writeStore } from '../../lib/storage';
import type { LeaderboardEntry } from '../../lib/types';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const store = readStore();

  if (req.method === 'GET') {
    const gameSlug =
      typeof req.query.game === 'string' && req.query.game.trim()
        ? req.query.game.trim()
        : 'code-review';
    const period = typeof req.query.period === 'string' ? req.query.period : 'all';

    const now = Date.now();
    let entries = store.leaderboard.filter((e) => e.gameSlug === gameSlug);

    if (period === 'today') {
      entries = entries.filter((e) => now - new Date(e.createdAt).getTime() <= 24 * 60 * 60 * 1000);
    } else if (period === 'week') {
      entries = entries.filter(
        (e) => now - new Date(e.createdAt).getTime() <= 7 * 24 * 60 * 60 * 1000,
      );
    }

    entries.sort((a, b) => b.score - a.score);
    return res.status(200).json({ entries: entries.slice(0, 50), period });
  }

  if (req.method === 'POST') {
    const body = req.body ?? {};
    const score = Number(body.score);
    const issuesFound = Number(body.issuesFound ?? 0);
    const wrongCount = Number(body.wrongCount ?? 0);
    const duplicateCount = Number(body.duplicateCount ?? 0);
    const playerName = String(body.playerName ?? '').trim().slice(0, 28) || '匿名工程師';

    if (!Number.isFinite(score) || score < -5000 || score > 50000) {
      return res.status(400).json({ error: '分數數值無效。' });
    }

    const grade =
      typeof body.rankGrade === 'string' && ['S', 'A', 'B', 'C'].includes(body.rankGrade)
        ? body.rankGrade
        : score >= 1200
          ? 'S'
          : score >= 750
            ? 'A'
            : score >= 350
              ? 'B'
              : 'C';

    const entry: LeaderboardEntry = {
      id: `lb-${Date.now()}`,
      gameSlug: String(body.gameSlug ?? 'code-review'),
      userId: String(body.userId ?? `guest-${Date.now()}`),
      playerName,
      playerPicture: typeof body.playerPicture === 'string' ? body.playerPicture : undefined,
      score: Math.round(score),
      issuesFound: Math.max(0, Math.round(issuesFound)),
      wrongCount: Math.max(0, Math.round(wrongCount)),
      duplicateCount: Math.max(0, Math.round(duplicateCount)),
      rankGrade: grade,
      usedHint: Boolean(body.usedHint),
      createdAt: new Date().toISOString(),
    };

    const next = {
      ...store,
      leaderboard: [entry, ...store.leaderboard]
        .sort((a, b) => b.score - a.score)
        .slice(0, 200),
    };
    writeStore(next);
    return res.status(201).json({ entry });
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method Not Allowed' });
}
