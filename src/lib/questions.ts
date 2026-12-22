import {
  DimensionLevel,
  Facet,
  LocalizedText,
  SubDimension,
  TypeId,
  getLevelFromScore,
  getTypeId,
} from './types';

export interface QuizQuestion {
  id: string;
  pairId: string;
  dimension: 'E' | 'R';
  subDimension: SubDimension;
  facet: Facet;
  isReverse: boolean;
  text: LocalizedText;
}

export interface SubDimensionMeta {
  id: SubDimension;
  dimension: 'E' | 'R';
  label: LocalizedText;
  description: LocalizedText;
}

export const SUB_DIMENSIONS: SubDimensionMeta[] = [
  {
    id: 'E1',
    dimension: 'E',
    label: { 'zh-TW': '提出與發展想法', en: 'Idea Generation & Development' },
    description: {
      'zh-TW': '面對不確定情境時，主動構思並表達個人初步解釋與主張。',
      en: 'Proactively forming and articulating original hypotheses in uncertain situations.',
    },
  },
  {
    id: 'E2',
    dimension: 'E',
    label: { 'zh-TW': '評估知識與證據品質', en: 'Evaluating Evidence Quality' },
    description: {
      'zh-TW': '辨識主張與 AI 回答背後的疑點，主動核查證據與來源。',
      en: 'Spotting gaps in claims or AI answers and actively verifying evidence and sources.',
    },
  },
  {
    id: 'E3',
    dimension: 'E',
    label: { 'zh-TW': '持續改進既有知識', en: 'Iterative Knowledge Improvement' },
    description: {
      'zh-TW': '依據新證據與同儕回饋，靈活修正既有想法與草稿。',
      en: 'Revising existing ideas and drafts flexibly in response to new evidence and feedback.',
    },
  },
  {
    id: 'R1',
    dimension: 'R',
    label: { 'zh-TW': '自主設定探究目標', en: 'Self-Directed Inquiry Goals' },
    description: {
      'zh-TW': '主動覺察知識缺口，並自行界定或延伸值得探究的新問題。',
      en: 'Recognizing knowledge gaps and framing new questions worth investigating.',
    },
  },
  {
    id: 'R2',
    dimension: 'R',
    label: { 'zh-TW': '選擇適切探究方法', en: 'Selecting Inquiry Methods' },
    description: {
      'zh-TW': '自主思考並調整驗證想法的方法與步驟，而不只仰賴標準流程。',
      en: 'Designing and adapting validation methods instead of relying only on standard scripts.',
    },
  },
  {
    id: 'R3',
    dimension: 'R',
    label: { 'zh-TW': '持續反思與監控歷程', en: 'Reflective Process Monitoring' },
    description: {
      'zh-TW': '定期停下來檢查推理完整性，評估不同想法的重要性與可行性。',
      en: 'Pausing regularly to check reasoning integrity and evaluate the value of competing ideas.',
    },
  },
];

export const FACET_LABELS: Record<Facet, LocalizedText> = {
  d: { 'zh-TW': '傾向 (-d)', en: 'Disposition (-d)' },
  c: { 'zh-TW': '能力 (-c)', en: 'Capability (-c)' },
  p: { 'zh-TW': '實踐 (-p)', en: 'Practice (-p)' },
};

const RAW_QUESTIONS: QuizQuestion[] = [
  // iEA-E1
  {
    id: 'E1-d-pos',
    pairId: 'E1-d',
    dimension: 'E',
    subDimension: 'E1',
    facet: 'd',
    isReverse: false,
    text: {
      'zh-TW': '遇到不確定的問題時，我認為要先根據自己的觀察或經驗提出初步想法與解釋。',
      en: 'When facing an uncertain problem, I believe I should first propose a preliminary idea based on my own observations or experience.',
    },
  },
  {
    id: 'E1-d-rev',
    pairId: 'E1-d',
    dimension: 'E',
    subDimension: 'E1',
    facet: 'd',
    isReverse: true,
    text: {
      'zh-TW': '遇到不確定的問題時，我認為要先蒐集並比較既有資訊與 AI 的觀點，比急著提出個人猜測更踏實。',
      en: 'When facing an uncertain problem, I believe gathering and comparing existing information and AI perspectives is more grounded than rushing a personal guess.',
    },
  },
  {
    id: 'E1-c-pos',
    pairId: 'E1-c',
    dimension: 'E',
    subDimension: 'E1',
    facet: 'c',
    isReverse: false,
    text: {
      'zh-TW': '我能夠根據手邊的資料或個人經驗，清楚表達並建構出自己的解釋或主張。',
      en: 'I can clearly express and construct my own explanation or claim using available data or personal experience.',
    },
  },
  {
    id: 'E1-c-rev',
    pairId: 'E1-c',
    dimension: 'E',
    subDimension: 'E1',
    facet: 'c',
    isReverse: true,
    text: {
      'zh-TW': '比起從零構想解釋，我能夠在明確的範例或架構下，快速歸納並整理出清楚的結論。',
      en: 'Rather than building an explanation from scratch, I excel at quickly synthesizing clear conclusions inside an explicit example or framework.',
    },
  },
  {
    id: 'E1-p-pos',
    pairId: 'E1-p',
    dimension: 'E',
    subDimension: 'E1',
    facet: 'p',
    isReverse: false,
    text: {
      'zh-TW': '在課程探究中，我會主動提出自己對現象的解釋，或結合個人經驗與資料說明想法。',
      en: 'In inquiry discussions, I actively propose my own explanations of phenomena, combining personal experience and data.',
    },
  },
  {
    id: 'E1-p-rev',
    pairId: 'E1-p',
    dimension: 'E',
    subDimension: 'E1',
    facet: 'p',
    isReverse: true,
    text: {
      'zh-TW': '在課程探究中，我會先傾聽並吸收他人的觀點，確認討論脈絡後再補上關鍵意見。',
      en: 'In inquiry discussions, I listen to and absorb others’ views first, adding key points only after confirming the context.',
    },
  },

  // iEA-E2
  {
    id: 'E2-d-pos',
    pairId: 'E2-d',
    dimension: 'E',
    subDimension: 'E2',
    facet: 'd',
    isReverse: false,
    text: {
      'zh-TW': '即使同學或 AI 的回答聽起來很流暢有道理，我認為要先確認背後的證據與來源。',
      en: 'Even when a peer’s or AI’s answer sounds fluent and convincing, I believe I should verify the underlying evidence and sources first.',
    },
  },
  {
    id: 'E2-d-rev',
    pairId: 'E2-d',
    dimension: 'E',
    subDimension: 'E2',
    facet: 'd',
    isReverse: true,
    text: {
      'zh-TW': '當權威來源或 AI 的論述結構完整、前後一致時，我認為要先以此為基準往下推進，是節省時間的做法。',
      en: 'When an authoritative source or AI argument is well-structured and consistent, I believe building forward from it saves time.',
    },
  },
  {
    id: 'E2-c-pos',
    pairId: 'E2-c',
    dimension: 'E',
    subDimension: 'E2',
    facet: 'c',
    isReverse: false,
    text: {
      'zh-TW': '我能夠辨識不同主張或 AI 回答中的疑點，並提出具體理由來質疑或評估證據品質。',
      en: 'I can identify questionable points in different claims or AI answers and give concrete reasons to critique or evaluate evidence quality.',
    },
  },
  {
    id: 'E2-c-rev',
    pairId: 'E2-c',
    dimension: 'E',
    subDimension: 'E2',
    facet: 'c',
    isReverse: true,
    text: {
      'zh-TW': '面對結構嚴謹的資料或 AI 回答，我能夠快速抓出核心論點並加以應用，而不必執著於挑剔細節。',
      en: 'With well-structured data or AI answers, I can swiftly extract and apply the core points without getting bogged down critiquing details.',
    },
  },
  {
    id: 'E2-p-pos',
    pairId: 'E2-p',
    dimension: 'E',
    subDimension: 'E2',
    facet: 'p',
    isReverse: false,
    text: {
      'zh-TW': '在課程探究中，我會主動引用證據支持自己的說法，或對同學與 AI 提出的觀點追問理由。',
      en: 'In inquiry discussions, I actively cite evidence for my claims and press peers or AI for the reasons behind their viewpoints.',
    },
  },
  {
    id: 'E2-p-rev',
    pairId: 'E2-p',
    dimension: 'E',
    subDimension: 'E2',
    facet: 'p',
    isReverse: true,
    text: {
      'zh-TW': '在課程探究中，若同學或 AI 提供的論述邏輯通順，我會直接採納作為推進討論的基礎。',
      en: 'In inquiry discussions, if a peer or AI presents a logically smooth argument, I adopt it directly to keep the discussion moving.',
    },
  },

  // iEA-E3
  {
    id: 'E3-d-pos',
    pairId: 'E3-d',
    dimension: 'E',
    subDimension: 'E3',
    facet: 'd',
    isReverse: false,
    text: {
      'zh-TW': '當有新的證據或同儕建議時，我認為要修正自己原本的想法，而不急著固守原本的答案。',
      en: 'When new evidence or peer suggestions emerge, I believe I should revise my original idea instead of clinging to it.',
    },
  },
  {
    id: 'E3-d-rev',
    pairId: 'E3-d',
    dimension: 'E',
    subDimension: 'E3',
    facet: 'd',
    isReverse: true,
    text: {
      'zh-TW': '只要現有的解釋已能合理說明手邊的現象，我認為要先鎖定這個方向，把心力留給其他環節。',
      en: 'As long as my current explanation reasonably covers the facts at hand, I believe it is better to lock that direction and save effort for other parts.',
    },
  },
  {
    id: 'E3-c-pos',
    pairId: 'E3-c',
    dimension: 'E',
    subDimension: 'E3',
    facet: 'c',
    isReverse: false,
    text: {
      'zh-TW': '我能夠蒐集補充資料、結合他人意見，並據此修改自己原本的草稿、預測或想法。',
      en: 'I can gather supplemental information, integrate others’ input, and revise my original draft, prediction, or idea accordingly.',
    },
  },
  {
    id: 'E3-c-rev',
    pairId: 'E3-c',
    dimension: 'E',
    subDimension: 'E3',
    facet: 'c',
    isReverse: true,
    text: {
      'zh-TW': '比起不斷推翻重寫，我能夠把最初形成的構想穩定打磨，逐步補充細節使其完整。',
      en: 'Rather than repeatedly tearing down and rewriting, I am skilled at steadily polishing an initial concept until it is complete.',
    },
  },
  {
    id: 'E3-p-pos',
    pairId: 'E3-p',
    dimension: 'E',
    subDimension: 'E3',
    facet: 'p',
    isReverse: false,
    text: {
      'zh-TW': '在課程探究中，我會主動引用他人的想法或補充新資訊，並動手修改自己原本的筆記或草稿。',
      en: 'In inquiry work, I actively incorporate others’ ideas or new data and visibly update my original notes or drafts.',
    },
  },
  {
    id: 'E3-p-rev',
    pairId: 'E3-p',
    dimension: 'E',
    subDimension: 'E3',
    facet: 'p',
    isReverse: true,
    text: {
      'zh-TW': '在課程探究中，初步筆記確定方向後，我會保留核心架構並把時間拿來完善其他細節。',
      en: 'In inquiry work, once my initial notes set the direction, I preserve the core structure and spend my time refining other details.',
    },
  },

  // iEA-R1
  {
    id: 'R1-d-pos',
    pairId: 'R1-d',
    dimension: 'R',
    subDimension: 'R1',
    facet: 'd',
    isReverse: false,
    text: {
      'zh-TW': '我認為要主動去發現自己還不懂的地方，並提出值得繼續探究的新問題。',
      en: 'I believe I should proactively spot what I do not yet understand and formulate new questions worth investigating.',
    },
  },
  {
    id: 'R1-d-rev',
    pairId: 'R1-d',
    dimension: 'R',
    subDimension: 'R1',
    facet: 'd',
    isReverse: true,
    text: {
      'zh-TW': '在有限的課堂時間內，我認為要先把核心指定問題做深做完，比再延伸出額外的新問題更有價值。',
      en: 'With limited time, I believe going deep on the core assigned question is more valuable than branching out into extra questions.',
    },
  },
  {
    id: 'R1-c-pos',
    pairId: 'R1-c',
    dimension: 'R',
    subDimension: 'R1',
    facet: 'c',
    isReverse: false,
    text: {
      'zh-TW': '我能夠釐清目前面臨的知識缺口，並自行界定或調整接下來想探究的核心問題。',
      en: 'I can pinpoint my current knowledge gaps and define or adjust the core question I want to investigate next.',
    },
  },
  {
    id: 'R1-c-rev',
    pairId: 'R1-c',
    dimension: 'R',
    subDimension: 'R1',
    facet: 'c',
    isReverse: true,
    text: {
      'zh-TW': '當探究範圍與題目已經明確界定時，我能夠發揮最佳的分析效率與解決問題能力。',
      en: 'When the scope and question are clearly defined upfront, I deliver my sharpest analytical efficiency and problem-solving.',
    },
  },
  {
    id: 'R1-p-pos',
    pairId: 'R1-p',
    dimension: 'R',
    subDimension: 'R1',
    facet: 'p',
    isReverse: false,
    text: {
      'zh-TW': '在課程探究中，我會主動指出自己還不了解的地方，並把新的探究問題帶進公開討論中。',
      en: 'In inquiry work, I openly point out what I do not understand yet and bring new research questions into the group discussion.',
    },
  },
  {
    id: 'R1-p-rev',
    pairId: 'R1-p',
    dimension: 'R',
    subDimension: 'R1',
    facet: 'p',
    isReverse: true,
    text: {
      'zh-TW': '在課程探究中，我會把注意力集中在能確定掌握的重點上，避免因枝節疑問拖慢進度。',
      en: 'In inquiry work, I focus on the key points I can reliably master so side questions do not slow down progress.',
    },
  },

  // iEA-R2
  {
    id: 'R2-d-pos',
    pairId: 'R2-d',
    dimension: 'R',
    subDimension: 'R2',
    facet: 'd',
    isReverse: false,
    text: {
      'zh-TW': '我認為要自己思考要用什麼方法或步驟來驗證想法，而不是只等老師或 AI 告訴我怎麼做。',
      en: 'I believe I should think through how to test an idea myself rather than waiting for an instructor or AI to tell me the steps.',
    },
  },
  {
    id: 'R2-d-rev',
    pairId: 'R2-d',
    dimension: 'R',
    subDimension: 'R2',
    facet: 'd',
    isReverse: true,
    text: {
      'zh-TW': '我認為要優先套用經過驗證的標準步驟或 AI 建議的流程，以降低操作失誤的風險。',
      en: 'I believe prioritizing proven standard procedures or AI-recommended workflows best reduces the risk of execution errors.',
    },
  },
  {
    id: 'R2-c-pos',
    pairId: 'R2-c',
    dimension: 'R',
    subDimension: 'R2',
    facet: 'c',
    isReverse: false,
    text: {
      'zh-TW': '我能夠提出適合的驗證步驟或實驗方法，並在原本方法行不通時適時調整策略。',
      en: 'I can design appropriate validation steps or experiments and pivot my strategy when the initial method stalls.',
    },
  },
  {
    id: 'R2-c-rev',
    pairId: 'R2-c',
    dimension: 'R',
    subDimension: 'R2',
    facet: 'c',
    isReverse: true,
    text: {
      'zh-TW': '我能夠熟練運用既有標準化流程與工具進行驗證，穩定產出可靠的結果。',
      en: 'I skillfully apply established, standardized workflows and tools to verify ideas and consistently produce reliable outputs.',
    },
  },
  {
    id: 'R2-p-pos',
    pairId: 'R2-p',
    dimension: 'R',
    subDimension: 'R2',
    facet: 'p',
    isReverse: false,
    text: {
      'zh-TW': '在課程探究中，我會主動提議可以用什麼測試、模擬、實驗或資料分析方法來檢驗想法。',
      en: 'In inquiry work, I proactively propose tests, simulations, experiments, or data analyses to examine our ideas.',
    },
  },
  {
    id: 'R2-p-rev',
    pairId: 'R2-p',
    dimension: 'R',
    subDimension: 'R2',
    facet: 'p',
    isReverse: true,
    text: {
      'zh-TW': '在課程探究中，我會直接選用成熟現成的流程或 AI 建議方法，把心力放在內容產出上。',
      en: 'In inquiry work, I pick ready-made mature workflows or AI-suggested methods so I can pour my energy into content creation.',
    },
  },

  // iEA-R3
  {
    id: 'R3-d-pos',
    pairId: 'R3-d',
    dimension: 'R',
    subDimension: 'R3',
    facet: 'd',
    isReverse: false,
    text: {
      'zh-TW': '在探究過程中，我認為要定期停下來檢查自己的推理漏洞，並判斷哪些想法更有價值。',
      en: 'During inquiry, I believe I should pause regularly to check my reasoning for gaps and judge which ideas hold the highest value.',
    },
  },
  {
    id: 'R3-d-rev',
    pairId: 'R3-d',
    dimension: 'R',
    subDimension: 'R3',
    facet: 'd',
    isReverse: true,
    text: {
      'zh-TW': '在探究進行中，我認為要保持思路連貫地一路完成，通常比頻繁停下來自我檢查更容易進入狀況。',
      en: 'During inquiry, I believe maintaining unbroken flow from start to finish works better than pausing frequently to self-check.',
    },
  },
  {
    id: 'R3-c-pos',
    pairId: 'R3-c',
    dimension: 'R',
    subDimension: 'R3',
    facet: 'c',
    isReverse: false,
    text: {
      'zh-TW': '我能夠自我檢查探究進度與推理完整性，並客觀判斷目前討論中哪些想法較具價值。',
      en: 'I can monitor my own inquiry progress and reasoning completeness, objectively evaluating which ideas are most valuable.',
    },
  },
  {
    id: 'R3-c-rev',
    pairId: 'R3-c',
    dimension: 'R',
    subDimension: 'R3',
    facet: 'c',
    isReverse: true,
    text: {
      'zh-TW': '我能夠靠高專注度一次推進到位，比起中途反覆回頭檢視更能掌握整體產出品質。',
      en: 'I rely on deep focus to drive work straight through, maintaining overall quality better than stopping mid-way to review.',
    },
  },
  {
    id: 'R3-p-pos',
    pairId: 'R3-p',
    dimension: 'R',
    subDimension: 'R3',
    facet: 'p',
    isReverse: false,
    text: {
      'zh-TW': '在課程探究中，我會主動回顧自己的探究歷程，並評估目前不同想法的重要性與可行性。',
      en: 'In inquiry work, I actively review my own process and assess the importance and feasibility of competing ideas.',
    },
  },
  {
    id: 'R3-p-rev',
    pairId: 'R3-p',
    dimension: 'R',
    subDimension: 'R3',
    facet: 'p',
    isReverse: true,
    text: {
      'zh-TW': '在課程探究中，完成一個階段後我會立刻銜接下一項任務，以確保整體時程如期推進。',
      en: 'In inquiry work, as soon as one stage wraps up I jump immediately into the next task to keep the overall schedule on track.',
    },
  },
];

// Deterministic interleaved order: 6 pages x 6 items, mixing sub-dimensions and pos/rev
// so respondents never see a pair back-to-back.
const QUESTION_ORDER_IDS = [
  // Page 1 (-d positive + reverse interleaved)
  'E1-d-pos', 'R2-d-rev', 'E3-d-pos', 'R1-d-rev', 'E2-d-pos', 'R3-d-rev',
  // Page 2 (-c mixed)
  'R1-c-pos', 'E2-c-rev', 'R3-c-pos', 'E1-c-rev', 'R2-c-pos', 'E3-c-rev',
  // Page 3 (-p mixed)
  'E2-p-pos', 'R3-p-rev', 'E1-p-pos', 'R2-p-rev', 'E3-p-pos', 'R1-p-rev',
  // Page 4 (-d counterparts)
  'R1-d-pos', 'E3-d-rev', 'R2-d-pos', 'E1-d-rev', 'R3-d-pos', 'E2-d-rev',
  // Page 5 (-c counterparts)
  'E3-c-pos', 'R1-c-rev', 'E1-c-pos', 'R3-c-rev', 'E2-c-pos', 'R2-c-rev',
  // Page 6 (-p counterparts)
  'R3-p-pos', 'E1-p-rev', 'R1-p-pos', 'E2-p-rev', 'R2-p-pos', 'E3-p-rev',
];

const BY_ID = Object.fromEntries(RAW_QUESTIONS.map((q) => [q.id, q]));
export const QUESTIONS: QuizQuestion[] = QUESTION_ORDER_IDS.map((id) => BY_ID[id]);

export interface ScoreResult {
  typeId: TypeId;
  eLevel: DimensionLevel;
  rLevel: DimensionLevel;
  eScore: number; // 1..5 average after reverse scoring
  rScore: number; // 1..5 average after reverse scoring
  ePercent: number; // 0..100 normalized
  rPercent: number; // 0..100 normalized
  subScores: Record<SubDimension, number>;
  facetScores: Record<Facet, number>;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function normalizePercent(avg: number): number {
  return Math.round(((avg - 1) / 4) * 100);
}

export function calculateScores(answers: Record<string, number>): ScoreResult {
  const eVals: number[] = [];
  const rVals: number[] = [];
  const subBuckets: Record<SubDimension, number[]> = {
    E1: [], E2: [], E3: [], R1: [], R2: [], R3: [],
  };
  const facetBuckets: Record<Facet, number[]> = {
    d: [], c: [], p: [],
  };

  for (const q of QUESTIONS) {
    const raw = answers[q.id];
    if (typeof raw !== 'number' || raw < 1 || raw > 5) {
      throw new Error(`Missing or invalid answer for question ${q.id}`);
    }
    const scored = q.isReverse ? 6 - raw : raw;
    if (q.dimension === 'E') eVals.push(scored);
    else rVals.push(scored);
    subBuckets[q.subDimension].push(scored);
    facetBuckets[q.facet].push(scored);
  }

  const avg = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / arr.length;

  const eScore = round2(avg(eVals));
  const rScore = round2(avg(rVals));
  const eLevel = getLevelFromScore(eScore);
  const rLevel = getLevelFromScore(rScore);

  const subScores: Record<SubDimension, number> = {
    E1: round2(avg(subBuckets.E1)),
    E2: round2(avg(subBuckets.E2)),
    E3: round2(avg(subBuckets.E3)),
    R1: round2(avg(subBuckets.R1)),
    R2: round2(avg(subBuckets.R2)),
    R3: round2(avg(subBuckets.R3)),
  };

  const facetScores: Record<Facet, number> = {
    d: round2(avg(facetBuckets.d)),
    c: round2(avg(facetBuckets.c)),
    p: round2(avg(facetBuckets.p)),
  };

  return {
    typeId: getTypeId(eLevel, rLevel),
    eLevel,
    rLevel,
    eScore,
    rScore,
    ePercent: normalizePercent(eScore),
    rPercent: normalizePercent(rScore),
    subScores,
    facetScores,
  };
}
