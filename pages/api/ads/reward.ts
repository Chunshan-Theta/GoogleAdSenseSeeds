import type { NextApiRequest, NextApiResponse } from 'next';
import { readStore, writeStore } from '../../../lib/storage';
import type { RewardEvent } from '../../../lib/types';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const body = req.body ?? {};
  const placement = String(body.placement ?? 'code-review-line-hint').slice(0, 60);
  const gameSlug = String(body.gameSlug ?? 'code-review').slice(0, 80);
  const mode = body.mode === 'adsense' ? 'adsense' : 'demo';

  const event: RewardEvent = {
    id: `rw-${Date.now()}`,
    userId: typeof body.userId === 'string' ? body.userId : undefined,
    placement,
    gameSlug,
    mode,
    grantedAt: new Date().toISOString(),
  };

  const store = readStore();
  writeStore({
    ...store,
    rewards: [event, ...store.rewards].slice(0, 500),
  });

  return res.status(200).json({ granted: true, reward: event });
}
