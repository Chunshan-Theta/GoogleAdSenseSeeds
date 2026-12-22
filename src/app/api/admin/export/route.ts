import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { listSubmissions } from '@/lib/db';
import { QUESTIONS } from '@/lib/questions';
import { PERSONA_TYPES } from '@/lib/types';

function csvCell(value: unknown): string {
  const s = String(value ?? '');
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const rows = listSubmissions();
  const questionIds = QUESTIONS.map((q) => q.id);

  const headers = [
    'id',
    'created_at',
    'email',
    'age',
    'gender',
    'locale',
    'type_id',
    'type_name_zh',
    'e_level',
    'r_level',
    'e_score',
    'r_score',
    'E1',
    'E2',
    'E3',
    'R1',
    'R2',
    'R3',
    'facet_d',
    'facet_c',
    'facet_p',
    ...questionIds,
  ];

  const lines = [headers.map(csvCell).join(',')];

  for (const r of rows) {
    const typeName = PERSONA_TYPES[r.typeId]?.content['zh-TW'].name ?? r.typeId;
    const values = [
      r.id,
      r.createdAt,
      r.email,
      r.age,
      r.gender,
      r.locale,
      r.typeId,
      typeName,
      r.eLevel,
      r.rLevel,
      r.eScore,
      r.rScore,
      r.subScores.E1,
      r.subScores.E2,
      r.subScores.E3,
      r.subScores.R1,
      r.subScores.R2,
      r.subScores.R3,
      r.facetScores.d,
      r.facetScores.c,
      r.facetScores.p,
      ...questionIds.map((qid) => r.answers[qid] ?? ''),
    ];
    lines.push(values.map(csvCell).join(','));
  }

  const bom = '\uFEFF';
  const csv = bom + lines.join('\r\n');

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="iea-submissions-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
