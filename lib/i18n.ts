export type SupportedLocale = 'zh-hant' | 'ja' | 'en' | 'zh-hans';

export interface LocaleInfo {
  code: SupportedLocale;
  label: string;
  shortLabel: string;
  htmlLang: string;
  ogLocale: string;
  routePath: string;
}

export const SUPPORTED_LOCALES: LocaleInfo[] = [
  {
    code: 'zh-hant',
    label: '繁體中文',
    shortLabel: '繁',
    htmlLang: 'zh-Hant',
    ogLocale: 'zh_TW',
    routePath: '/zh-hant/code-review',
  },
  {
    code: 'ja',
    label: '日本語',
    shortLabel: '日',
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
    routePath: '/ja/code-review',
  },
  {
    code: 'en',
    label: 'English',
    shortLabel: 'EN',
    htmlLang: 'en',
    ogLocale: 'en_US',
    routePath: '/en/code-review',
  },
  {
    code: 'zh-hans',
    label: '简体中文',
    shortLabel: '简',
    htmlLang: 'zh-Hans',
    ogLocale: 'zh_CN',
    routePath: '/zh-hans/code-review',
  },
];

export const LOCALE_MAP: Record<SupportedLocale, LocaleInfo> = Object.fromEntries(
  SUPPORTED_LOCALES.map((l) => [l.code, l]),
) as Record<SupportedLocale, LocaleInfo>;

export interface Translations {
  brandName: string;
  siteTagline: string;
  navGames: string;
  navLeaderboard: string;
  navAchievements: string;
  navPublish: string;
  randomGame: string;
  adFreeCta: string;
  adFreeActive: string;
  loginBtn: string;
  logoutTitle: string;
  gameTitle: string;
  gameSubtitle: string;
  gameDescription: string;
  originalTag: string;
  freeNoRegTag: string;
  highScoreTag: string;
  careerTag: string;
  rewardedAdsTag: string;
  favoriteBtn: string;
  favoritedBtn: string;
  shareBtn: string;
  tabHowto: string;
  tabAchievements: string;
  tabLeaderboard: string;
  tabFaq: string;
  tabAbout: string;
  howtoTitle: string;
  howtoP1: string;
  howtoP2: string;
  rulesTitle: string;
  rule1Title: string;
  rule1Desc: string;
  rule2Title: string;
  rule2Desc: string;
  rule3Title: string;
  rule3Desc: string;
  faqTitle: string;
  aboutTitle: string;
  relatedGamesTitle: string;
  publishMyGame: string;
  allGamesLink: string;
  periodToday: string;
  periodWeek: string;
  periodAll: string;
  viewFullLeaderboard: string;
  viewAllAchievements: string;
  footerDesc: string;
}

export const TRANSLATIONS: Record<SupportedLocale, Translations> = {
  'zh-hant': {
    brandName: 'JobCraft 職感工坊',
    siteTagline: '原創職業體驗網頁小遊戲平台',
    navGames: '職業遊戲',
    navLeaderboard: '排行榜',
    navAchievements: '成就',
    navPublish: '遊戲上架',
    randomGame: '隨機',
    adFreeCta: '免廣告 1,480 日圓',
    adFreeActive: '已免廣告',
    loginBtn: '登入帳號',
    logoutTitle: '登出',
    gameTitle: '軟體工程師：Code Review',
    gameSubtitle: '免費原創職業體驗小遊戲',
    gameDescription:
      '化身資深軟體工程師，審查來自團隊的 Pull Request！在程式碼片段中找出所有真正的 Bug 與資安漏洞。給正確回應加分並累積連擊，給錯誤回應或重複留言都會立即扣分！',
    originalTag: '100% 原創職業體驗',
    freeNoRegTag: '免費・免註冊',
    highScoreTag: '高分挑戰',
    careerTag: '科技・工程',
    rewardedAdsTag: '含獎勵提示',
    favoriteBtn: '收藏',
    favoritedBtn: '已收藏',
    shareBtn: '分享',
    tabHowto: '玩法與規則',
    tabAchievements: '成就',
    tabLeaderboard: '排行榜',
    tabFaq: '問答',
    tabAbout: '關於遊戲',
    howtoTitle: '如何進行 Code Review 挑戰',
    howtoP1:
      '每回合會顯示一張真實感十足的 Pull Request 程式碼片段（涵蓋 TypeScript、JavaScript、React、Python 與 SQL）。仔細閱讀後，從下方的審查選項中點選你認為真正的問題。',
    howtoP2:
      '找出全部問題就能 Approve 這張 PR 並進入下一題；卡關時可使用「提示行號」（觀看短獎勵廣告）在程式碼上標出可疑位置。',
    rulesTitle: '即時評分與扣分機制',
    rule1Title: '✓ 找到正確問題：+100 分（含連擊加成）',
    rule1Desc: '連續答對會觸發 Combo 加成（每段連擊額外 +20 分），並在畫面即時跳出綠色得分與 PR 行內註解。',
    rule2Title: '✗ 錯誤回應（誤報）：-50 分',
    rule2Desc: '提出不存在的問題會讓同事困擾！畫面會震動並以紅色扣除 50 分，同時重置連擊數。',
    rule3Title: '⚠ 重複回應：-30 分',
    rule3Desc: '點擊已經提交過的留言選項會觸發重複留言扣分（-30 分），並以橘黃色警告動畫回饋。',
    faqTitle: '常見問題',
    aboutTitle: '關於「軟體工程師：Code Review」',
    relatedGamesTitle: '更多職業體驗與社群上架遊戲',
    publishMyGame: '上架我的遊戲',
    allGamesLink: '瀏覽全部職業遊戲 →',
    periodToday: '今日',
    periodWeek: '本週',
    periodAll: '總榜',
    viewFullLeaderboard: '查看完整排行榜 →',
    viewAllAchievements: '查看全部職業成就',
    footerDesc:
      '專注於原創「職業體驗」的網頁小遊戲平台。透過互動模擬快速感受軟體工程師、醫護、設計與法務等職業的真實日常。',
  },
  ja: {
    brandName: 'JobCraft 職業工房',
    siteTagline: 'オリジナル職業体験ブラウザゲーム',
    navGames: 'ゲーム一覧',
    navLeaderboard: 'ランキング',
    navAchievements: '実績',
    navPublish: 'ゲーム投稿',
    randomGame: 'ランダム',
    adFreeCta: '広告なし 1,480円',
    adFreeActive: '広告なし有効',
    loginBtn: 'ログイン',
    logoutTitle: 'ログアウト',
    gameTitle: 'ソフトウェアエンジニア：Code Review',
    gameSubtitle: '無料オリジナル職業体験ミニゲーム',
    gameDescription:
      'シニアエンジニアになりきって Pull Request をレビュー！コードに潜むバグやセキュリティ脆弱性をすべて見つけ出しましょう。誤報や重複コメントは減点になります！',
    originalTag: '完全オリジナル',
    freeNoRegTag: '無料・登録不要',
    highScoreTag: 'ハイスコア',
    careerTag: 'IT・エンジニア',
    rewardedAdsTag: 'ヒント広告あり',
    favoriteBtn: 'お気に入り',
    favoritedBtn: 'お気に入り済',
    shareBtn: 'シェア',
    tabHowto: '遊び方',
    tabAchievements: '実績',
    tabLeaderboard: 'ランキング',
    tabFaq: 'FAQ',
    tabAbout: 'ゲーム情報',
    howtoTitle: 'Code Review チャレンジの遊び方',
    howtoP1:
      'TypeScript、JavaScript、React、Python、SQL のリアルな PR コードが表示されます。下のレビュー候補から本当の問題をすべて選択してください。',
    howtoP2:
      'すべての問題を見つけると次の PR に進めます。迷った時は「ヒント行表示」（リワード広告視聴）で怪しい行をハイライトできます。',
    rulesTitle: 'スコア・減点ルール',
    rule1Title: '✓ 正解：+100点（コンボボーナスあり）',
    rule1Desc: '連続正解でコンボが加算され（+20点 × コンボ）、コードにインラインコメントが追加されます。',
    rule2Title: '✗ 誤報（間違い）：-50点',
    rule2Desc: '存在しない問題を指摘すると -50点減点され、画面が赤く揺れてコンボがリセットされます。',
    rule3Title: '⚠ 重複コメント：-30点',
    rule3Desc: 'すでに投稿済みの指摘を再度クリックすると -30点減点されます。',
    faqTitle: 'よくある質問',
    aboutTitle: 'このゲームについて',
    relatedGamesTitle: '他の職業体験・コミュニティゲーム',
    publishMyGame: 'ゲームを投稿する',
    allGamesLink: 'すべてのゲームを見る →',
    periodToday: '今日',
    periodWeek: '今週',
    periodAll: '総合',
    viewFullLeaderboard: '全ランキングを見る →',
    viewAllAchievements: 'すべての実績を見る',
    footerDesc:
      'オリジナルの職業体験に特化したブラウザミニゲームプラットフォーム。エンジニア・医療・デザイン・法務などの仕事を楽しく体験できます。',
  },
  en: {
    brandName: 'JobCraft Arcade',
    siteTagline: 'Original Career Experience Browser Games',
    navGames: 'Games',
    navLeaderboard: 'Leaderboard',
    navAchievements: 'Achievements',
    navPublish: 'Publish Game',
    randomGame: 'Random',
    adFreeCta: 'Ad-Free ¥1,480',
    adFreeActive: 'Ad-Free On',
    loginBtn: 'Sign In',
    logoutTitle: 'Sign Out',
    gameTitle: 'Software Engineer: Code Review',
    gameSubtitle: 'Free Original Career Simulation Game',
    gameDescription:
      'Step into the shoes of a senior software engineer reviewing Pull Requests! Spot every real bug and security flaw in the snippet. False positives and duplicate comments cost you points!',
    originalTag: '100% Original',
    freeNoRegTag: 'Free · No Sign-up',
    highScoreTag: 'High Score',
    careerTag: 'Tech · Engineering',
    rewardedAdsTag: 'Hint Reward Ads',
    favoriteBtn: 'Favorite',
    favoritedBtn: 'Saved',
    shareBtn: 'Share',
    tabHowto: 'How to Play',
    tabAchievements: 'Achievements',
    tabLeaderboard: 'Leaderboard',
    tabFaq: 'FAQ',
    tabAbout: 'About',
    howtoTitle: 'How to Play Code Review',
    howtoP1:
      'Each round presents a realistic Pull Request snippet in TypeScript, JavaScript, React, Python, or SQL. Select all genuine bugs from the review options below.',
    howtoP2:
      'Find every issue to approve the PR and advance. Stuck? Use Highlight Suspect Lines (via a short rewarded ad) to reveal which lines contain issues.',
    rulesTitle: 'Scoring & Penalty Rules',
    rule1Title: '✓ Real Issue Found: +100 pts (+ Combo)',
    rule1Desc: 'Consecutive hits build a combo bonus (+20 pts per streak) and pin inline review comments directly onto the code.',
    rule2Title: '✗ Wrong Comment (False Positive): -50 pts',
    rule2Desc: 'Flagging clean code triggers a red shake penalty, deducts 50 points, and resets your combo.',
    rule3Title: '⚠ Duplicate Comment: -30 pts',
    rule3Desc: 'Submitting the same review comment twice deducts 30 points with an amber warning flash.',
    faqTitle: 'Frequently Asked Questions',
    aboutTitle: 'About Software Engineer: Code Review',
    relatedGamesTitle: 'More Career & Community Games',
    publishMyGame: 'Publish Your Game',
    allGamesLink: 'Browse All Career Games →',
    periodToday: 'Today',
    periodWeek: 'This Week',
    periodAll: 'All Time',
    viewFullLeaderboard: 'View Full Leaderboard →',
    viewAllAchievements: 'View All Achievements',
    footerDesc:
      'Original career-simulation browser games letting players experience real-world jobs like software engineering, healthcare, design, and law.',
  },
  'zh-hans': {
    brandName: 'JobCraft 职感工坊',
    siteTagline: '原创职业体验网页小游戏平台',
    navGames: '职业游戏',
    navLeaderboard: '排行榜',
    navAchievements: '成就',
    navPublish: '游戏上架',
    randomGame: '随机',
    adFreeCta: '免广告 1,480 日元',
    adFreeActive: '已免广告',
    loginBtn: '登录账号',
    logoutTitle: '退出登录',
    gameTitle: '软件工程师：Code Review',
    gameSubtitle: '免费原创职业体验小游戏',
    gameDescription:
      '化身资深软件工程师，审查来自团队的 Pull Request！在代码片段中找出所有真正的 Bug 与安全漏洞。给正确回应加分并累积连击，给错误回应或重复留言都会立即扣分！',
    originalTag: '100% 原创职业体验',
    freeNoRegTag: '免费・免注册',
    highScoreTag: '高分挑战',
    careerTag: '科技・工程',
    rewardedAdsTag: '含奖励提示',
    favoriteBtn: '收藏',
    favoritedBtn: '已收藏',
    shareBtn: '分享',
    tabHowto: '玩法与规则',
    tabAchievements: '成就',
    tabLeaderboard: '排行榜',
    tabFaq: '问答',
    tabAbout: '关于游戏',
    howtoTitle: '如何进行 Code Review 挑战',
    howtoP1:
      '每回合会显示一张真实的 Pull Request 代码片段（涵盖 TypeScript、JavaScript、React、Python 与 SQL）。从下方的审查选项中点选真正的问题。',
    howtoP2:
      '找出全部问题即可 Approve 并进入下一题；卡关时可使用「提示行号」（观看短激励广告）标出可疑代码行。',
    rulesTitle: '实时评分与扣分机制',
    rule1Title: '✓ 找到正确问题：+100 分（含连击加成）',
    rule1Desc: '连续答对会触发 Combo 加成（每段连击额外 +20 分），并在画面实时弹出绿色得分反馈。',
    rule2Title: '✗ 错误回应（误报）：-50 分',
    rule2Desc: '提出不存在的问题会扣除 50 分，触发红色震动反馈并重置连击。',
    rule3Title: '⚠ 重复回应：-30 分',
    rule3Desc: '点击已经提交过的留言选项会扣除 30 分，并显示橙黄色警告提示。',
    faqTitle: '常见问题',
    aboutTitle: '关于「软件工程师：Code Review」',
    relatedGamesTitle: '更多职业体验与社区上架游戏',
    publishMyGame: '上架我的游戏',
    allGamesLink: '浏览全部职业游戏 →',
    periodToday: '今日',
    periodWeek: '本周',
    periodAll: '总榜',
    viewFullLeaderboard: '查看完整排行榜 →',
    viewAllAchievements: '查看全部职业成就',
    footerDesc:
      '专注于原创「职业体验」的网页小游戏平台。通过互动模拟感受软件工程师、医护、设计与法务等职业的真实日常。',
  },
};

export function detectLocaleFromPath(pathname: string): SupportedLocale {
  if (pathname.startsWith('/ja')) return 'ja';
  if (pathname.startsWith('/en')) return 'en';
  if (pathname.startsWith('/zh-hans')) return 'zh-hans';
  return 'zh-hant';
}
