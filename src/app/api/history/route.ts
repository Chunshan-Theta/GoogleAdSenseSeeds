import { NextRequest, NextResponse } from 'next/server';
import { listSubmissionsByEmail } from '@/lib/db';
import { normalizePercent } from '@/lib/questions';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';

    if (!EMAIL_RE.test(email) || email.length > 254) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const records = listSubmissionsByEmail(email);

    return NextResponse.json({
      email,
      count: records.length,
      records: records.map((r) => ({
        id: r.id,
        createdAt: r.createdAt,
        locale: r.locale,
        typeId: r.typeId,
        eLevel: r.eLevel,
        rLevel: r.rLevel,
        eScore: r.eScore,
        rScore: r.rScore,
        ePercent: normalizePercent(r.eScore),
        rPercent: normalizePercent(r.rScore),
        subScores: r.subScores,
        facetScores: r.facetScores,
      })),
    });
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
