import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { insertSubmission } from '@/lib/db';
import { calculateScores } from '@/lib/questions';
import { DEFAULT_LOCALE, isValidLocale } from '@/lib/types';

const ALLOWED_GENDERS = new Set(['female', 'male', 'nonbinary', 'prefer_not_to_say']);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const age = Number(body?.age);
    const gender = typeof body?.gender === 'string' ? body.gender.trim() : '';
    const locale = isValidLocale(body?.locale) ? body.locale : DEFAULT_LOCALE;
    const answers = body?.answers;

    if (!EMAIL_RE.test(email) || email.length > 254) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }
    if (!Number.isInteger(age) || age < 10 || age > 100) {
      return NextResponse.json({ error: 'Age must be between 10 and 100' }, { status: 400 });
    }
    if (!ALLOWED_GENDERS.has(gender)) {
      return NextResponse.json({ error: 'Invalid gender selection' }, { status: 400 });
    }
    if (!answers || typeof answers !== 'object') {
      return NextResponse.json({ error: 'Missing quiz answers' }, { status: 400 });
    }

    const scores = calculateScores(answers);
    const id = crypto.randomUUID().replace(/-/g, '').slice(0, 16);
    const createdAt = new Date().toISOString();

    insertSubmission({
      id,
      createdAt,
      email,
      age,
      gender,
      locale,
      typeId: scores.typeId,
      eLevel: scores.eLevel,
      rLevel: scores.rLevel,
      eScore: scores.eScore,
      rScore: scores.rScore,
      subScores: scores.subScores,
      facetScores: scores.facetScores,
      answers,
    });

    return NextResponse.json(
      {
        id,
        createdAt,
        locale,
        ...scores,
      },
      { status: 201 },
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to save submission';
    const status = message.includes('Missing or invalid answer') ? 400 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
