import type { NextApiRequest, NextApiResponse } from 'next';
import { readStore, writeStore } from '../../../lib/storage';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query;
  if (typeof slug !== 'string') {
    return res.status(400).json({ error: 'Invalid slug' });
  }

  const store = readStore();
  const idx = store.games.findIndex((g) => g.slug === slug);

  if (idx === -1) {
    return res.status(404).json({ error: '找不到此遊戲。' });
  }

  if (req.method === 'GET') {
    return res.status(200).json({ game: store.games[idx] });
  }

  if (req.method === 'PATCH') {
    const body = req.body ?? {};
    const current = store.games[idx];
    const updated = {
      ...current,
      playCount: body.incrementPlay ? current.playCount + 1 : current.playCount,
      status:
        body.status === 'published' || body.status === 'review' || body.status === 'draft'
          ? body.status
          : current.status,
      hasRewardedAds:
        typeof body.hasRewardedAds === 'boolean' ? body.hasRewardedAds : current.hasRewardedAds,
    };

    const nextGames = [...store.games];
    nextGames[idx] = updated;
    writeStore({ ...store, games: nextGames });
    return res.status(200).json({ game: updated });
  }

  if (req.method === 'DELETE') {
    const current = store.games[idx];
    if (current.slug === 'marumete-korogashite') {
      return res.status(400).json({ error: '內建精選遊戲無法刪除。' });
    }
    const nextGames = store.games.filter((g) => g.slug !== slug);
    writeStore({ ...store, games: nextGames });
    return res.status(200).json({ deleted: true, slug });
  }

  res.setHeader('Allow', 'GET, PATCH, DELETE');
  return res.status(405).json({ error: 'Method Not Allowed' });
}
