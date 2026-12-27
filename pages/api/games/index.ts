import type { NextApiRequest, NextApiResponse } from 'next';
import { readStore } from '../../../lib/storage';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const store = readStore();
  const { category, q, status } = req.query;
  let items = [...store.games];

  if (typeof status === 'string' && status !== 'all') {
    items = items.filter((g) => g.status === status);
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
