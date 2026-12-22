import { NextResponse } from 'next/server';
import { QUESTIONS, SUB_DIMENSIONS } from '@/lib/questions';
import { PERSONA_TYPES, SITE_URL, TYPE_IDS } from '@/lib/types';

export async function GET() {
  const lines: string[] = [
    '# iEA Persona — Complete Reference (AIEO Full Context)',
    `Canonical URL: ${SITE_URL}`,
    '',
    '## 1. Sub-Dimensions',
    ...SUB_DIMENSIONS.map((s) => `- **${s.id} (${s.label['zh-TW']} / ${s.label.en})**: ${s.description.en}`),
    '',
    '## 2. All 9 Personality Archetypes',
  ];

  for (const id of TYPE_IDS) {
    const p = PERSONA_TYPES[id];
    const zh = p.content['zh-TW'];
    const en = p.content.en;
    lines.push(
      '',
      `### ${id} — ${zh.name} (${en.name})`,
      `URL (zh-TW): ${SITE_URL}/types/${id}`,
      `URL (en): ${SITE_URL}/en/types/${id}`,
      `- **Introduction**: ${en.introduction}`,
      `- **Strengths & Growth Edges**: ${en.strengths_and_growth_edges}`,
      `- **Information & Advice Style**: ${en.information_and_advice_style}`,
      `- **Peer Collaboration**: ${en.peer_collaboration}`,
      `- **Knowledge Guidance**: ${en.knowledge_guidance}`,
      `- **Inquiry Roles**: ${en.inquiry_roles}`,
      `- **Inquiry Habits**: ${en.inquiry_habits}`,
      `- **Conclusion & Growth**: ${en.conclusion_and_growth}`,
    );
  }

  lines.push('', '## 3. Questionnaire Structure (36 Items)');
  for (const q of QUESTIONS) {
    lines.push(`- \`${q.id}\` (${q.isReverse ? 'reverse' : 'positive'}): ${q.text['zh-TW']} | ${q.text.en}`);
  }

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
