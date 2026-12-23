import { Locale } from './types';

export interface Dictionary {
  brand: string;
  brandSubtitle: string;
  nav: {
    home: string;
    quiz: string;
    types: string;
    history: string;
    admin: string;
    startTest: string;
    switchLang: string;
  };
  seo: {
    homeTitle: string;
    homeDesc: string;
    quizTitle: string;
    quizDesc: string;
    typesTitle: string;
    typesDesc: string;
    resultTitle: string;
    resultDesc: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stat1Val: string;
    stat1Label: string;
    stat2Val: string;
    stat2Label: string;
    stat3Val: string;
    stat3Label: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: { title: string; desc: string }[];
  };
  dimensions: {
    title: string;
    subtitle: string;
    eTitle: string;
    eCode: string;
    eDesc: string;
    eLow: string;
    eHigh: string;
    rTitle: string;
    rCode: string;
    rDesc: string;
    rLow: string;
    rHigh: string;
    facetsTitle: string;
    facets: { code: string; name: string; desc: string }[];
  };
  typesSection: {
    title: string;
    subtitle: string;
    viewProfile: string;
    matrixTitle: string;
    matrixSubtitle: string;
    axisE: string;
    axisR: string;
    levelH: string;
    levelM: string;
    levelL: string;
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  quiz: {
    title: string;
    subtitle: string;
    tips: string[];
    pageLabel: string;
    progressLabel: string;
    agree: string;
    disagree: string;
    scaleLabels: [string, string, string, string, string];
    prev: string;
    next: string;
    submit: string;
    unansweredHint: string;
    reset: string;
  };
  gate: {
    badge: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    ageLabel: string;
    agePlaceholder: string;
    genderLabel: string;
    genderOptions: { value: string; label: string }[];
    privacyNote: string;
    submitBtn: string;
    submitting: string;
    errorRequired: string;
    errorEmail: string;
    errorAge: string;
    errorServer: string;
  };
  result: {
    yourType: string;
    scoreBreakdown: string;
    eDimension: string;
    rDimension: string;
    subDimensions: string;
    facets: string;
    copyLink: string;
    copied: string;
    retake: string;
    exploreAll: string;
    noResultTitle: string;
    noResultDesc: string;
    sections: {
      introduction: string;
      strengths_and_growth_edges: string;
      information_and_advice_style: string;
      peer_collaboration: string;
      knowledge_guidance: string;
      inquiry_roles: string;
      inquiry_habits: string;
      conclusion_and_growth: string;
    };
  };
  admin: {
    title: string;
    loginTitle: string;
    loginSubtitle: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    loginBtn: string;
    logout: string;
    wrongPassword: string;
    totalRecords: string;
    avgE: string;
    avgR: string;
    topType: string;
    distribution: string;
    demographics: string;
    searchPlaceholder: string;
    allTypes: string;
    exportCsv: string;
    deleteConfirm: string;
    noData: string;
    cols: {
      time: string;
      email: string;
      age: string;
      gender: string;
      type: string;
      scores: string;
      lang: string;
      actions: string;
    };
    detailsTitle: string;
    close: string;
    deleteBtn: string;
  };
  history: {
    pageTitle: string;
    pageDesc: string;
    loginTitle: string;
    loginSubtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    submitBtn: string;
    submitting: string;
    errorEmail: string;
    errorServer: string;
    switchEmail: string;
    totalTests: string;
    latestType: string;
    eTrend: string;
    rTrend: string;
    trendTitle: string;
    timelineTitle: string;
    viewReport: string;
    noHistoryTitle: string;
    noHistoryDesc: string;
    takeQuizBtn: string;
    latestBadge: string;
  };
  footer: {
    tagline: string;
    rights: string;
    explore: string;
    resources: string;
    llmsLink: string;
    sitemapLink: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  'zh-TW': {
    brand: 'iEA 人格圖鑑',
    brandSubtitle: '個人認知能動性測驗',
    nav: {
      home: '首頁',
      quiz: '開始測驗',
      types: '九大人格',
      history: '我的紀錄',
      admin: '後台管理',
      startTest: '免費測驗',
      switchLang: 'English',
    },
    seo: {
      homeTitle: 'iEA 個人認知能動性測驗｜9 種像素人格類型解析',
      homeDesc: '透過 36 題 iEA 認知能動性心理測驗（含傾向 -d、能力 -c、實踐 -p），探索你在「知識建構 E」與「探究調控 R」雙向度上的專屬像素人格類型與深度分析報告。',
      quizTitle: '開始測驗｜iEA 個人認知能動性問卷（36 題）',
      quizDesc: '完成 18 組／36 題雙向度認知能動性心理測驗，只需約 5 分鐘，立即解鎖你的專屬像素人格與完整 8 大面向分析報告。',
      typesTitle: '九大認知能動性人格類型圖鑑｜E × R 矩陣',
      typesDesc: '完整瀏覽 9 種 iEA 認知能動性像素人格：遠見架構師、靈活創見家、未來思想家、戰略調度師、全能平衡者、開拓漫遊者、精準實證家、穩健分析師、趨勢探勘者。',
      resultTitle: '你的 iEA 人格測驗分析報告',
      resultDesc: '查看你的個人認知能動性分數分佈、E1-E3 與 R1-R3 子向度雷達與 8 大面向深度解析。',
    },
    hero: {
      eyebrow: '36 題雙向度心理測驗 × 像素人格圖鑑',
      title: '看見你的思考風格，\n找到專屬的認知人格',
      subtitle: '結合「知識建構 E」與「探究調控 R」兩大核心軸線，透過傾向、能力、實踐三層次 36 題量表，生成你的專屬像素小人與深度分析報告。',
      ctaPrimary: '立即開始測驗',
      ctaSecondary: '探索 9 種人格類型',
      stat1Val: '36 題',
      stat1Label: '正向與反向配對題組',
      stat2Val: '9 種',
      stat2Label: '專屬像素人格角色',
      stat3Val: '8 大面向',
      stat3Label: '深度思考與協作解析',
    },
    howItWorks: {
      title: '三步驟解鎖你的認知人格',
      subtitle: '以清楚直覺的結構化量表，用約 5 分鐘認識自己在資訊與 AI 時代的思考節奏。',
      steps: [
        {
          title: '直覺作答 36 題',
          desc: '依照你在學習、討論與面對 AI 資訊時的真實習慣，在 5 點量表上選出最符合的程度。',
        },
        {
          title: '填寫基本資料解鎖',
          desc: '完成後輸入信箱、年齡與性別，系統會保存你的作答紀錄並即時計算正反向加權分數。',
        },
        {
          title: '獲得像素人格報告',
          desc: '檢視你的 E × R 分數光譜、六大子向度、三大層次表現，以及專屬的 8 段深度建議。',
        },
      ],
    },
    dimensions: {
      title: '測驗背後的雙軸認知架構',
      subtitle: '個人認知能動性（iEA）衡量的不只是性格偏好，更是你如何提出想法、檢驗證據與掌控探究歷程。',
      eTitle: '知識建構軸（Epistemic Construction）',
      eCode: 'E 軸｜E1 提出想法・E2 評估證據・E3 改進知識',
      eDesc: '衡量面對未知問題與 AI 資訊時，你傾向自己提出解釋、追問證據與迭代觀點，還是先依靠成熟範例與既有數據穩健前進。',
      eLow: 'L 實證借鑑型',
      eHigh: 'H 原創思辨型',
      rTitle: '探究調控軸（Inquiry Regulation）',
      rCode: 'R 軸｜R1 設定目標・R2 選擇方法・R3 反思監控',
      rDesc: '衡量你在任務與探索歷程中，是偏好主動界定問題、規劃驗證步驟與停下來自我檢查，還是跟隨好奇心與心流開放探索。',
      rLow: 'L 開放心流型',
      rHigh: 'H 目標掌控型',
      facetsTitle: '每個向度皆從三個層次交叉測量',
      facets: [
        { code: '-d', name: '傾向（Disposition）', desc: '內在信念與價值判斷：你認為遇到問題時「應該」怎麼思考。' },
        { code: '-c', name: '能力（Capability）', desc: '自我效能與掌握感：你相信自己「能夠」做到什麼程度。' },
        { code: '-p', name: '實踐（Practice）', desc: '實際行動與習慣：在討論與探究中你「真的會」怎麼做。' },
      ],
    },
    typesSection: {
      title: '九大像素人格圖鑑',
      subtitle: '由知識建構（E）與探究調控（R）的高、中、低三段交織出 9 種獨一無二的認知夥伴。',
      viewProfile: '查看完整解析',
      matrixTitle: 'E × R 認知人格矩陣',
      matrixSubtitle: '縱軸為知識建構（E），橫軸為探究調控（R），點擊任一像素小人即可深入閱讀該類型完整介紹。',
      axisE: '知識建構 (E)',
      axisR: '探究調控 (R)',
      levelH: '高 (H)',
      levelM: '中 (M)',
      levelL: '低 (L)',
    },
    faq: {
      title: '常見問題（FAQ）',
      items: [
        {
          q: '什麼是 iEA 個人認知能動性測驗？',
          a: 'iEA（Individual Epistemic Agency）是一套共 18 組／36 題的雙向度心理測驗，從「知識建構（E）」與「探究調控（R）」兩條主軸，以及「傾向（-d）、能力（-c）、實踐（-p）」三個層次，幫助你了解自己面對不確定問題、同儕討論與 AI 資訊時的思考風格。',
        },
        {
          q: '這 9 種人格類型有好壞之分嗎？',
          a: '完全沒有。高、中、低只代表你當下習慣的思考站位與資源運用策略。例如「未來思想家」擅長突破框架，「精準實證家」擅長風險控管與品質把關，每種類型在團隊與生活中都有無可取代的價值。',
        },
        {
          q: '為什麼題目裡會有相似但立場相反的敘述？',
          a: '問卷採用正向與反向配對設計（18 組共 36 題），並以交錯方式呈現，用來避免單一作答慣性，讓你的 E 與 R 得分更客觀準確。系統會在後台自動對反向題進行反向計分。',
        },
        {
          q: '為什麼需要輸入信箱、年齡與性別才能看結果？',
          a: '填寫信箱、年齡與性別有助於我們保存你的專屬分析報告並進行去識別化的研究統計分析。你可以隨時透過結果連結回顧自己的報告。',
        },
      ],
    },
    quiz: {
      title: '卷一｜個人認知能動性問卷（iEA）',
      subtitle: '共 36 題（6 頁），請依你的真實思考與行動習慣直覺作答。反向配對題已交錯編排，沒有標準答案。',
      tips: [
        '沒有好壞對錯，誠實反映平時的自己最準確。',
        '每題在 1（非常不同意）到 5（非常同意）間選擇。',
        '作答進度會自動暫存在瀏覽器，不用擔心誤關頁面。',
      ],
      pageLabel: '第 {page} / {total} 頁',
      progressLabel: '已完成 {done} / {total} 題',
      agree: '同意',
      disagree: '不同意',
      scaleLabels: ['非常不同意', '不太同意', '普通', '蠻同意', '非常同意'],
      prev: '上一頁',
      next: '下一頁',
      submit: '完成作答，解鎖結果',
      unansweredHint: '請先完成本頁所有題目再繼續（尚餘 {count} 題）。',
      reset: '重新作答',
    },
    gate: {
      badge: '最後一步',
      title: '你的專屬像素人格已生成！',
      subtitle: '請輸入信箱、年齡與性別，立即解鎖完整的 8 大面向分析報告與分數圖表。',
      emailLabel: '電子信箱（Email）',
      emailPlaceholder: 'you@example.com',
      ageLabel: '年齡',
      agePlaceholder: '例如：24',
      genderLabel: '性別',
      genderOptions: [
        { value: 'female', label: '女性' },
        { value: 'male', label: '男性' },
        { value: 'nonbinary', label: '非二元性別' },
        { value: 'prefer_not_to_say', label: '不願透露' },
      ],
      privacyNote: '你的作答結果將安全保存於系統後台，僅供分析報告生成與研究統計使用。',
      submitBtn: '解鎖我的完整分析',
      submitting: '正在分析並儲存...',
      errorRequired: '請完整填寫信箱、年齡與性別。',
      errorEmail: '請輸入有效的電子信箱格式。',
      errorAge: '請輸入 10 到 100 之間的合理年齡。',
      errorServer: '送出失敗，請稍後再試。',
    },
    result: {
      yourType: '你的專屬認知人格',
      scoreBreakdown: '雙向度分數解析',
      eDimension: '知識建構 (E)',
      rDimension: '探究調控 (R)',
      subDimensions: '六大子向度平均分（1–5）',
      facets: '傾向・能力・實踐 三層次分佈',
      copyLink: '複製結果連結',
      copied: '已複製連結！',
      retake: '重新測驗',
      exploreAll: '瀏覽所有 9 種人格',
      noResultTitle: '尚未有測驗結果',
      noResultDesc: '請先完成 36 題 iEA 認知能動性測驗，即可解鎖專屬分析報告。',
      sections: {
        introduction: '類型總覽',
        strengths_and_growth_edges: '核心優勢與成長盲點',
        information_and_advice_style: '面對資訊與建議的風格',
        peer_collaboration: '同儕與團隊協作方式',
        knowledge_guidance: '引導他人的思考風格',
        inquiry_roles: '最適合的探究角色',
        inquiry_habits: '日常探究與行動習慣',
        conclusion_and_growth: '結語與下一階段建議',
      },
    },
    admin: {
      title: 'iEA 測驗紀錄後台',
      loginTitle: '管理員登入',
      loginSubtitle: '請輸入後台密碼以檢視所有受測者紀錄、統計分佈與匯出 CSV。',
      passwordLabel: '管理員密碼',
      passwordPlaceholder: '請輸入密碼',
      loginBtn: '登入後台',
      logout: '登出',
      wrongPassword: '密碼錯誤，請再試一次。',
      totalRecords: '總測驗人數',
      avgE: '平均 E 軸分數',
      avgR: '平均 R 軸分數',
      topType: '最常見類型',
      distribution: '九大人格類型分佈',
      demographics: '性別與年齡層統計',
      searchPlaceholder: '搜尋信箱或類型代碼...',
      allTypes: '全部類型',
      exportCsv: '匯出 CSV',
      deleteConfirm: '確定要刪除這筆測驗紀錄嗎？此動作無法復原。',
      noData: '目前尚無符合條件的測驗紀錄。',
      cols: {
        time: '填寫時間',
        email: '信箱',
        age: '年齡',
        gender: '性別',
        type: '人格類型',
        scores: 'E / R 分數',
        lang: '語系',
        actions: '操作',
      },
      detailsTitle: '作答明細',
      close: '關閉',
      deleteBtn: '刪除',
    },
    history: {
      pageTitle: '我的測驗紀錄｜iEA 人格圖鑑',
      pageDesc: '輸入電子信箱即可查看你在不同時期完成的所有 iEA 個人認知能動性測驗紀錄與變化趨勢。',
      loginTitle: '查詢我的歷史測驗',
      loginSubtitle: '無需密碼或驗證，只要輸入你填寫測驗時使用的電子信箱，就能回顧不同時期的作答結果與變化。',
      emailLabel: '電子信箱（Email）',
      emailPlaceholder: 'you@example.com',
      submitBtn: '查看我的紀錄',
      submitting: '查詢中...',
      errorEmail: '請輸入有效的電子信箱格式。',
      errorServer: '查詢失敗，請稍後再試。',
      switchEmail: '切換信箱',
      totalTests: '累計測驗次數',
      latestType: '最新人格類型',
      eTrend: 'E 軸變化',
      rTrend: 'R 軸變化',
      trendTitle: '不同時期分數變化趨勢（E / R）',
      timelineTitle: '歷次測驗紀錄',
      viewReport: '查看完整報告',
      noHistoryTitle: '找不到這個信箱的紀錄',
      noHistoryDesc: '目前沒有以此信箱提交的問卷紀錄，你可以立即完成一次測驗開始追蹤自己的認知能動性變化。',
      takeQuizBtn: '開始測驗',
      latestBadge: '最新',
    },
    footer: {
      tagline: '認識你在資訊與 AI 時代的認知能動性風格，找到最適合的思考與協作位置。',
      rights: '© 2026 iEA 人格圖鑑. All rights reserved.',
      explore: '探索網站',
      resources: 'SEO & AIEO 資源',
      llmsLink: 'llms.txt (AI 摘要)',
      sitemapLink: 'sitemap.xml',
    },
  },
  en: {
    brand: 'iEA Persona',
    brandSubtitle: 'Cognitive Agency Test',
    nav: {
      home: 'Home',
      quiz: 'Take Quiz',
      types: '9 Types',
      history: 'My History',
      admin: 'Admin',
      startTest: 'Start Quiz',
      switchLang: '繁體中文',
    },
    seo: {
      homeTitle: 'iEA Cognitive Agency Personality Test | 9 Pixel Art Types',
      homeDesc: 'Take the 36-item iEA cognitive agency assessment measuring Epistemic Construction (E) and Inquiry Regulation (R) across disposition, capability, and practice to unlock your pixel persona.',
      quizTitle: 'Take the Quiz | iEA Cognitive Agency Assessment (36 Items)',
      quizDesc: 'Complete the 18-pair, 36-item cognitive agency quiz in about 5 minutes to unlock your custom pixel character and full 8-section personality analysis.',
      typesTitle: '9 Cognitive Agency Personality Types | E × R Matrix',
      typesDesc: 'Explore all 9 iEA pixel personas: Visionary Architect, Agile Innovator, Future Thinker, Strategic Coordinator, All-Round Balancer, Trailblazing Wanderer, Precision Empiricist, Steady Analyst, and Trend Scout.',
      resultTitle: 'Your iEA Personality Analysis Report',
      resultDesc: 'View your Epistemic Construction (E) and Inquiry Regulation (R) scores, E1–E3 & R1–R3 sub-dimensions, and full 8-section narrative report.',
    },
    hero: {
      eyebrow: '36-Item Dual-Axis Quiz × Pixel Persona Atlas',
      title: 'Discover How You Think,\nMeet Your Cognitive Persona',
      subtitle: 'Built on two axes—Epistemic Construction (E) and Inquiry Regulation (R)—across disposition, capability, and practice, generating your pixel character and full analysis report.',
      ctaPrimary: 'Take the Test Now',
      ctaSecondary: 'Explore All 9 Types',
      stat1Val: '36 Items',
      stat1Label: 'Balanced positive & reverse pairs',
      stat2Val: '9 Types',
      stat2Label: 'Custom pixel art characters',
      stat3Val: '8 Sections',
      stat3Label: 'Deep cognitive & team analysis',
    },
    howItWorks: {
      title: 'Unlock Your Profile in 3 Steps',
      subtitle: 'A clear, structured research assessment that takes about 5 minutes to reveal how you think and collaborate in the AI era.',
      steps: [
        {
          title: 'Answer 36 Quick Items',
          desc: 'Rate how well each statement fits your real habits during learning, teamwork, and evaluating AI answers.',
        },
        {
          title: 'Enter Basic Info to Unlock',
          desc: 'Provide your email, age, and gender so we can save your report and calculate your reverse-scored profile.',
        },
        {
          title: 'Read Your Pixel Report',
          desc: 'Explore your E × R spectrum, 6 sub-dimensions, 3 facets, and an 8-section personalized growth guide.',
        },
      ],
    },
    dimensions: {
      title: 'The Dual-Axis Cognitive Framework',
      subtitle: 'Individual Epistemic Agency (iEA) captures how you generate ideas, check evidence, and regulate inquiry.',
      eTitle: 'Epistemic Construction',
      eCode: 'Axis E | E1 Ideation · E2 Evidence · E3 Revision',
      eDesc: 'Measures whether you tend to build original explanations, interrogate evidence, and iterate freely, or anchor first on proven examples and established data.',
      eLow: 'L Empirical Anchor',
      eHigh: 'H Original Builder',
      rTitle: 'Inquiry Regulation',
      rCode: 'Axis R | R1 Goals · R2 Methods · R3 Monitoring',
      rDesc: 'Measures whether you prefer setting clear goals, designing validation steps, and self-checking regularly, or exploring openly in a continuous flow state.',
      rLow: 'L Open Flow',
      rHigh: 'H Structured Control',
      facetsTitle: 'Every dimension is measured across 3 facets',
      facets: [
        { code: '-d', name: 'Disposition', desc: 'Your inner beliefs about how you ought to approach uncertain problems.' },
        { code: '-c', name: 'Capability', desc: 'Your perceived mastery and confidence in executing each cognitive skill.' },
        { code: '-p', name: 'Practice', desc: 'What you actually do in real discussions, projects, and inquiry tasks.' },
      ],
    },
    typesSection: {
      title: 'Meet the 9 Pixel Personas',
      subtitle: 'High, Medium, and Low levels across E and R intersect into 9 distinctive cognitive archetypes.',
      viewProfile: 'Read Full Profile',
      matrixTitle: 'E × R Cognitive Matrix',
      matrixSubtitle: 'Vertical axis: Epistemic Construction (E). Horizontal axis: Inquiry Regulation (R). Click any pixel character to read their profile.',
      axisE: 'Epistemic (E)',
      axisR: 'Regulation (R)',
      levelH: 'High (H)',
      levelM: 'Mid (M)',
      levelL: 'Low (L)',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'What is the iEA Cognitive Agency Test?',
          a: 'iEA (Individual Epistemic Agency) is an 18-pair, 36-item psychological assessment measuring Epistemic Construction (E) and Inquiry Regulation (R) across Disposition (-d), Capability (-c), and Practice (-p) to illuminate how you think alongside peers and AI.',
        },
        {
          q: 'Is one personality type better than another?',
          a: 'Not at all. High, Mid, and Low reflect your habitual cognitive stance and strategy—not intelligence or worth. Future Thinkers spark breakthroughs while Precision Empiricists protect quality and reliability.',
        },
        {
          q: 'Why do some items sound like opposites of each other?',
          a: 'The questionnaire uses 18 balanced positive/reverse pairs (36 items total) interleaved across pages to reduce response bias. Reverse items are automatically reverse-scored.',
        },
        {
          q: 'Why do I need to enter email, age, and gender?',
          a: 'Entering your email, age, and gender lets us store your personalized result permalink and compile aggregated, anonymized research insights.',
        },
      ],
    },
    quiz: {
      title: 'Part I | Individual Epistemic Agency Quiz (iEA)',
      subtitle: '36 items across 6 pages. Answer instinctively based on your real habits. Paired reverse items are interleaved with no right or wrong answer.',
      tips: [
        'There are no right or wrong answers—honesty gives the sharpest profile.',
        'Rate each statement from 1 (Strongly Disagree) to 5 (Strongly Agree).',
        'Your progress is auto-saved in your browser so you will not lose answers.',
      ],
      pageLabel: 'Page {page} of {total}',
      progressLabel: '{done} / {total} answered',
      agree: 'Agree',
      disagree: 'Disagree',
      scaleLabels: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'],
      prev: 'Previous',
      next: 'Next Page',
      submit: 'Finish & Unlock Result',
      unansweredHint: 'Please answer all items on this page to continue ({count} left).',
      reset: 'Start Over',
    },
    gate: {
      badge: 'Final Step',
      title: 'Your Pixel Persona Is Ready!',
      subtitle: 'Enter your email, age, and gender to unlock your complete 8-section analysis report and score breakdown.',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      ageLabel: 'Age',
      agePlaceholder: 'e.g. 24',
      genderLabel: 'Gender',
      genderOptions: [
        { value: 'female', label: 'Female' },
        { value: 'male', label: 'Male' },
        { value: 'nonbinary', label: 'Non-binary' },
        { value: 'prefer_not_to_say', label: 'Prefer not to say' },
      ],
      privacyNote: 'Your submission is stored securely for generating your report and aggregated analysis.',
      submitBtn: 'Unlock My Full Report',
      submitting: 'Analyzing & saving...',
      errorRequired: 'Please fill in email, age, and gender.',
      errorEmail: 'Please enter a valid email address.',
      errorAge: 'Please enter an age between 10 and 100.',
      errorServer: 'Failed to submit. Please try again.',
    },
    result: {
      yourType: 'Your Cognitive Persona',
      scoreBreakdown: 'Dual-Axis Score Breakdown',
      eDimension: 'Epistemic Construction (E)',
      rDimension: 'Inquiry Regulation (R)',
      subDimensions: '6 Sub-Dimensions Average (1–5)',
      facets: 'Disposition · Capability · Practice',
      copyLink: 'Copy Result Link',
      copied: 'Link Copied!',
      retake: 'Retake Quiz',
      exploreAll: 'Explore All 9 Types',
      noResultTitle: 'No Result Found Yet',
      noResultDesc: 'Complete the 36-item iEA quiz first to unlock your personalized report.',
      sections: {
        introduction: 'Overview',
        strengths_and_growth_edges: 'Strengths & Growth Edges',
        information_and_advice_style: 'Information & Advice Style',
        peer_collaboration: 'Peer Collaboration',
        knowledge_guidance: 'Guiding Others',
        inquiry_roles: 'Ideal Inquiry Roles',
        inquiry_habits: 'Inquiry Habits',
        conclusion_and_growth: 'Conclusion & Next Steps',
      },
    },
    admin: {
      title: 'iEA Submissions Dashboard',
      loginTitle: 'Admin Sign In',
      loginSubtitle: 'Enter the admin password to view all recorded results, distributions, and CSV exports.',
      passwordLabel: 'Admin Password',
      passwordPlaceholder: 'Enter password',
      loginBtn: 'Sign In',
      logout: 'Sign Out',
      wrongPassword: 'Invalid password. Please try again.',
      totalRecords: 'Total Submissions',
      avgE: 'Average E Score',
      avgR: 'Average R Score',
      topType: 'Most Common Type',
      distribution: '9-Type Distribution',
      demographics: 'Gender & Age Breakdown',
      searchPlaceholder: 'Search email or type ID...',
      allTypes: 'All Types',
      exportCsv: 'Export CSV',
      deleteConfirm: 'Delete this submission permanently?',
      noData: 'No matching submissions yet.',
      cols: {
        time: 'Submitted',
        email: 'Email',
        age: 'Age',
        gender: 'Gender',
        type: 'Type',
        scores: 'E / R Score',
        lang: 'Lang',
        actions: 'Actions',
      },
      detailsTitle: 'Response Details',
      close: 'Close',
      deleteBtn: 'Delete',
    },
    history: {
      pageTitle: 'My History | iEA Persona',
      pageDesc: 'Enter your email address to view all your past iEA Cognitive Agency assessments and longitudinal score changes.',
      loginTitle: 'View My Past Assessments',
      loginSubtitle: 'No password or verification needed—just enter the email address you used during the test to revisit all your results over time.',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      submitBtn: 'View My History',
      submitting: 'Loading...',
      errorEmail: 'Please enter a valid email address.',
      errorServer: 'Unable to load history. Please try again.',
      switchEmail: 'Switch Email',
      totalTests: 'Total Attempts',
      latestType: 'Latest Type',
      eTrend: 'E Score Change',
      rTrend: 'R Score Change',
      trendTitle: 'Longitudinal E / R Score Trend',
      timelineTitle: 'Assessment Timeline',
      viewReport: 'View Full Report',
      noHistoryTitle: 'No Records Found for This Email',
      noHistoryDesc: 'No assessments have been submitted with this email yet. Take the quiz now to start tracking how your cognitive agency evolves.',
      takeQuizBtn: 'Take the Quiz',
      latestBadge: 'Latest',
    },
    footer: {
      tagline: 'Understand your cognitive agency style in the AI era and find where your mind thrives best.',
      rights: '© 2026 iEA Persona. All rights reserved.',
      explore: 'Explore',
      resources: 'SEO & AIEO',
      llmsLink: 'llms.txt (AI Summary)',
      sitemapLink: 'sitemap.xml',
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES['zh-TW'];
}

export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'zh-TW') {
    return clean;
  }
  return clean === '/' ? '/en' : `/en${clean}`;
}
