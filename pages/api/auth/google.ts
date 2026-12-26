import type { NextApiRequest, NextApiResponse } from 'next';
import type { UserProfile } from '../../../lib/types';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { credential, demo, name, email } = req.body ?? {};

  // Real Google Identity Services ID token verification
  if (typeof credential === 'string' && credential.trim()) {
    try {
      const verifyRes = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`,
      );
      if (!verifyRes.ok) {
        return res.status(401).json({ error: 'Google 憑證驗證失敗，請重新登入。' });
      }
      const payload = (await verifyRes.json()) as {
        sub?: string;
        email?: string;
        name?: string;
        picture?: string;
        aud?: string;
      };

      const expectedClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
      if (expectedClientId && payload.aud && payload.aud !== expectedClientId) {
        return res.status(401).json({ error: 'Google Client ID 不符。' });
      }

      if (!payload.sub || !payload.email) {
        return res.status(401).json({ error: '無法取得 Google 帳號資訊。' });
      }

      const user: UserProfile = {
        id: `google-${payload.sub}`,
        name: payload.name || payload.email.split('@')[0],
        email: payload.email,
        picture: payload.picture,
        provider: 'google',
        adFree: false,
        createdAt: new Date().toISOString(),
      };

      return res.status(200).json({ user });
    } catch {
      return res.status(502).json({ error: '連線至 Google 驗證服務失敗，請稍後再試。' });
    }
  }

  // Seamless demo Google login when OAuth Client ID isn't configured yet
  if (demo) {
    const safeName = String(name ?? '示範玩家 (Google 體驗)').trim().slice(0, 30) || '示範玩家';
    const safeEmail =
      String(email ?? 'demo-player@example.com').trim().slice(0, 80) || 'demo-player@example.com';

    const user: UserProfile = {
      id: `demo-${Buffer.from(safeEmail).toString('base64url').slice(0, 12)}`,
      name: safeName,
      email: safeEmail,
      provider: 'demo',
      adFree: false,
      createdAt: new Date().toISOString(),
    };

    return res.status(200).json({ user });
  }

  return res.status(400).json({ error: '缺少登入憑證。' });
}
