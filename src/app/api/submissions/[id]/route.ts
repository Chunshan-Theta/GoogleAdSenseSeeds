import { NextRequest, NextResponse } from 'next/server';
import { getSubmissionById } from '@/lib/db';
import { normalizePercent } from '@/lib/questions';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  if (!id || !/^[a-zA-Z0-9_-]{8,64}$/.test(id)) {
    return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
  }

  const record = getSubmissionById(id);
  if (!record) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  // Intentionally omit raw email, age, and gender from public permalink
  return NextResponse.json({
    id: record.id,
    createdAt: record.createdAt,
    locale: record.locale,
    typeId: record.typeId,
    eLevel: record.eLevel,
    rLevel: record.rLevel,
    eScore: record.eScore,
    rScore: record.rScore,
    ePercent: normalizePercent(record.eScore),
    rPercent: normalizePercent(record.rScore),
    subScores: record.subScores,
    facetScores: record.facetScores,
  });
}
