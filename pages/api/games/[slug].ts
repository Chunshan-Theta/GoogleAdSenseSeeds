import type { NextApiRequest, NextApiResponse } from 'next';
import { readStore } from '../../../lib/storage';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { slug } = req.query;
  if (typeof slug !== 'string') {
    return res.status(400).json({ error: 'Invalid slug' });
  }

  const store = readStore();
  const game = store.games.find((g) => g.slug === slug);

  if (!game) {
    return res.status(404).json({ error: '找不到此遊戲。' });
  }

  return res.status(200).json({ game });
}
