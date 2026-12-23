import { NextResponse } from 'next/server';
import { PERSONA_TYPES, SITE_URL, TYPE_IDS } from '@/lib/types';

export async function GET() {
  const lines = [
    '# iEA Persona — Individual Epistemic Agency Personality Test (iEA 個人認知能動性測驗)',
    '',
    '> A bilingual (Traditional Chinese & English) research-based psychological assessment with 9 custom pixel art archetypes built on the 36-item Individual Epistemic Agency (iEA) dual-axis framework.',
    '',
    '## Key Pages',
    `- [Home (zh-TW)](${SITE_URL}/): Overview of the iEA dual-axis framework and 9 pixel personas.`,
    `- [Home (en)](${SITE_URL}/en): English overview of the iEA cognitive agency test.`,
    `- [Quiz (zh-TW)](${SITE_URL}/quiz): Interactive 36-item (18 positive/reverse pairs) Likert assessment.`,
    `- [Quiz (en)](${SITE_URL}/en/quiz): English interactive 36-item assessment.`,
    `- [9 Types Matrix (zh-TW)](${SITE_URL}/types): 3x3 E × R cognitive agency matrix.`,
    `- [Full AI Reference](${SITE_URL}/llms-full.txt): Complete profiles for all 9 types and scoring methodology.`,
    '',
    '## Framework Summary',
    '- **Axis E — Epistemic Construction (知識建構)**: E1 (Idea Generation), E2 (Evidence Evaluation), E3 (Iterative Knowledge Improvement).',
    '- **Axis R — Inquiry Regulation (探究調控)**: R1 (Self-Directed Inquiry Goals), R2 (Method Selection), R3 (Reflective Process Monitoring).',
    '- **Facets**: Disposition (-d), Capability (-c), Practice (-p).',
    '- **Scoring**: 18 balanced positive/reverse pairs (36 items, 1–5 Likert scale). Reverse items are scored as `6 - raw`. Levels: L (< 2.67), M (2.67–3.66), H (≥ 3.67).',
    '',
    '## The 9 Cognitive Agency Personas',
    ...TYPE_IDS.map((id) => {
      const p = PERSONA_TYPES[id];
      return `- [${id} ${p.content['zh-TW'].name} / ${p.content.en.name}](${SITE_URL}/types/${id}): ${p.content.en.shortTag} — ${p.content.en.introduction}`;
    }),
  ];

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
