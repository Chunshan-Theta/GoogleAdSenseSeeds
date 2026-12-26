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
    routePath: '/zh-hant/marumete-korogashite',
  },
  {
    code: 'ja',
    label: '日本語',
    shortLabel: '日',
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
    routePath: '/ja/marumete-korogashite',
  },
  {
    code: 'en',
    label: 'English',
    shortLabel: 'EN',
    htmlLang: 'en',
    ogLocale: 'en_US',
    routePath: '/en/marumete-korogashite',
  },
  {
    code: 'zh-hans',
    label: '简体中文',
    shortLabel: '简',
    htmlLang: 'zh-Hans',
    ogLocale: 'zh_CN',
    routePath: '/zh-hans/marumete-korogashite',
  },
];

export const LOCALE_MAP: Record<SupportedLocale, LocaleInfo> = Object.fromEntries(
  SUPPORTED_LOCALES.map((l) => [l.code, l]),
) as Record<SupportedLocale, LocaleInfo>;

export interface Translations {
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
  playCountTag: string;
  freeNoRegTag: string;
  highScoreTag: string;
  physicsTag: string;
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
  factorsTitle: string;
  factor1Title: string;
  factor1Desc: string;
  factor2Title: string;
  factor2Desc: string;
  factor3Title: string;
  factor3Desc: string;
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
    siteTagline: '免費 3D 與 HTML5 網頁小遊戲平台',
    navGames: '遊戲',
    navLeaderboard: '排行榜',
    navAchievements: '成就',
    navPublish: '遊戲上架',
    randomGame: '隨機',
    adFreeCta: '免廣告 1,480 日圓',
    adFreeActive: '已免廣告',
    loginBtn: '登入帳號',
    logoutTitle: '登出',
    gameTitle: '磨圓石頭滾出去',
    gameSubtitle: '免費 3D 磨石頭滾動網頁小遊戲',
    gameDescription:
      '用三種工具把凹凸不平的原石削圓、磨平、拋光，再從走廊斜坡滾出去比拚距離。會露出孔雀石、青金石等 9 種礦物，免下載免註冊、即開即玩的免費網頁小遊戲。',
    playCountTag: '34萬次遊玩',
    freeNoRegTag: '免費・免註冊',
    highScoreTag: '高分挑戰',
    physicsTag: '物理・平衡',
    rewardedAdsTag: '含獎勵廣告',
    favoriteBtn: '收藏',
    favoritedBtn: '已收藏',
    shareBtn: '分享',
    tabHowto: '玩法',
    tabAchievements: '成就',
    tabLeaderboard: '排行榜',
    tabFaq: '問答',
    tabAbout: '關於遊戲',
    howtoTitle: '磨圓石頭滾出去的玩法與操作',
    howtoP1:
      '在石頭上拖曳可以打磨和拋光，拖曳背景可以轉動石頭。用「粗磨」「細磨」「拋光」做出又大又圓、表面光滑的球，然後按下「滾出去」。',
    howtoP2:
      '在結果畫面按「繼續打磨」，可以反覆修整同一塊石頭；使用「顯示凸起」（觀看獎勵廣告）可以用紅色確認需要打磨的位置。無論是重新修整後的紀錄，還是使用引導的紀錄，都計入排行榜。',
    factorsTitle: '決定滾動距離的三要素',
    factor1Title: '1. 圓度（Roundness）',
    factor1Desc: '越接近正球體，滾動時就越不會晃動偏離，能把所有動能轉化為向前距離。',
    factor2Title: '2. 光滑度（Smoothness）',
    factor2Desc: '用拋光讓礦物表面像鏡子一樣光滑，能大幅減少走廊滾動時的摩擦力。',
    factor3Title: '3. 直徑（Diameter）',
    factor3Desc: '千萬別磨太小！保有足夠體積與重量，斜坡滾出時才更有慣性。',
    faqTitle: '常見問題',
    aboutTitle: '關於磨圓石頭滾出去',
    relatedGamesTitle: '同類型與社群上架遊戲',
    publishMyGame: '上架我的遊戲',
    allGamesLink: '免費網頁小遊戲一覽 →',
    periodToday: '今日',
    periodWeek: '本週',
    periodAll: '總榜',
    viewFullLeaderboard: '查看完整排行榜 →',
    viewAllAchievements: '查看全部成就與礦物圖鑑',
    footerDesc:
      '免費即開即玩的 3D / HTML5 網頁小遊戲平台。支援 Three.js 即時打磨物理、9 種礦物圖鑑、獎勵廣告、Google 登入與社群遊戲上架。',
  },
  ja: {
    siteTagline: '無料 3D・HTML5 ブラウザミニゲーム',
    navGames: 'ゲーム',
    navLeaderboard: 'ランキング',
    navAchievements: '実績',
    navPublish: 'ゲーム投稿',
    randomGame: 'ランダム',
    adFreeCta: '広告なし 1,480円',
    adFreeActive: '広告なし有効',
    loginBtn: 'ログイン',
    logoutTitle: 'ログアウト',
    gameTitle: '丸めて転がして',
    gameSubtitle: '無料3D石磨き＆転がしブラウザゲーム',
    gameDescription:
      '3つの道具でゴツゴツの原石を削り、整え、磨き上げて廊下のスロープから転がして距離を競う3Dゲーム。孔雀石やラピスラズリなど9種類の鉱物が現れます。登録不要・無料で今すぐ遊べます。',
    playCountTag: '34万回プレイ',
    freeNoRegTag: '無料・登録不要',
    highScoreTag: 'ハイスコア',
    physicsTag: '物理・バランス',
    rewardedAdsTag: 'リワード広告対応',
    favoriteBtn: 'お気に入り',
    favoritedBtn: 'お気に入り済',
    shareBtn: 'シェア',
    tabHowto: '遊び方',
    tabAchievements: '実績',
    tabLeaderboard: 'ランキング',
    tabFaq: 'FAQ',
    tabAbout: 'ゲーム情報',
    howtoTitle: '丸めて転がしての遊び方と操作',
    howtoP1:
      '石の上をドラッグして磨き、背景をドラッグして石を回転させます。「粗削り」「仕上げ」「ツヤ出し」で大きく丸く滑らかな球を作り、「転がす」ボタンを押しましょう。',
    howtoP2:
      '結果画面の「続けて磨く」で同じ石を何度でも調整できます。「出っ張り表示」（広告視聴）を使うと削るべき箇所が赤く表示されます。',
    factorsTitle: '飛距離を決める3つの要素',
    factor1Title: '1. 真円度（Roundness）',
    factor1Desc: '球に近いほどブレが少なく、運動エネルギーを無駄なく前進力に変えられます。',
    factor2Title: '2. 滑らかさ（Smoothness）',
    factor2Desc: 'ツヤ出しで鏡のように磨き上げると、廊下での転がり摩擦が大きく減ります。',
    factor3Title: '3. 直径（Diameter）',
    factor3Desc: '削りすぎに注意！大きさと重さを保つことでスロープでの慣性が高まります。',
    faqTitle: 'よくある質問',
    aboutTitle: '丸めて転がしてについて',
    relatedGamesTitle: '同じジャンル・コミュニティ投稿ゲーム',
    publishMyGame: 'ゲームを投稿する',
    allGamesLink: '無料ゲーム一覧 →',
    periodToday: '今日',
    periodWeek: '今週',
    periodAll: '総合',
    viewFullLeaderboard: '全ランキングを見る →',
    viewAllAchievements: '実績と鉱物図鑑を見る',
    footerDesc:
      '登録不要で遊べる 3D / HTML5 ブラウザゲームプラットフォーム。Three.js 物理演算、9種類の鉱物図鑑、リワード広告、Googleログイン、ゲーム投稿に対応。',
  },
  en: {
    siteTagline: 'Free 3D & HTML5 Browser Mini-Games',
    navGames: 'Games',
    navLeaderboard: 'Leaderboard',
    navAchievements: 'Achievements',
    navPublish: 'Publish Game',
    randomGame: 'Random',
    adFreeCta: 'Ad-Free ¥1,480',
    adFreeActive: 'Ad-Free On',
    loginBtn: 'Sign In',
    logoutTitle: 'Sign Out',
    gameTitle: 'Polish & Roll (Marumete Korogashite)',
    gameSubtitle: 'Free 3D Stone Polishing & Rolling Browser Game',
    gameDescription:
      'Shape, smooth, and polish a rough stone with three tools, then roll it down a sunlit corridor ramp to compete for distance. Uncover 9 hidden minerals like Malachite and Lapis Lazuli—free to play with no download required.',
    playCountTag: '340K Plays',
    freeNoRegTag: 'Free · No Sign-up',
    highScoreTag: 'High Score',
    physicsTag: 'Physics · Balance',
    rewardedAdsTag: 'Rewarded Ads',
    favoriteBtn: 'Favorite',
    favoritedBtn: 'Saved',
    shareBtn: 'Share',
    tabHowto: 'How to Play',
    tabAchievements: 'Achievements',
    tabLeaderboard: 'Leaderboard',
    tabFaq: 'FAQ',
    tabAbout: 'About',
    howtoTitle: 'How to Play Polish & Roll',
    howtoP1:
      'Drag on the stone to grind or polish, and drag the background to orbit around it. Use Coarse, Fine, and Polish tools to craft a large, round, gleaming sphere, then hit Roll.',
    howtoP2:
      'Choose Continue Polishing on the results screen to keep refining the same stone. Activate Show Bumps (via a short rewarded ad) to highlight high spots in red in real time.',
    factorsTitle: '3 Factors That Determine Distance',
    factor1Title: '1. Roundness',
    factor1Desc: 'Closer to a true sphere means less wobble and better forward momentum.',
    factor2Title: '2. Smoothness',
    factor2Desc: 'Polishing the mineral surface reduces rolling friction down the corridor.',
    factor3Title: '3. Diameter',
    factor3Desc: 'Do not grind it too small—larger stones carry more inertia off the ramp.',
    faqTitle: 'Frequently Asked Questions',
    aboutTitle: 'About Polish & Roll',
    relatedGamesTitle: 'More & Community-Published Games',
    publishMyGame: 'Publish Your Game',
    allGamesLink: 'Browse All Free Games →',
    periodToday: 'Today',
    periodWeek: 'This Week',
    periodAll: 'All Time',
    viewFullLeaderboard: 'View Full Leaderboard →',
    viewAllAchievements: 'View Achievements & Mineral Guide',
    footerDesc:
      'Instant-play 3D & HTML5 browser games featuring Three.js sculpting physics, 9 collectible minerals, rewarded ads, Google Sign-In, and developer game publishing.',
  },
  'zh-hans': {
    siteTagline: '免费 3D 与 HTML5 网页小游戏平台',
    navGames: '游戏',
    navLeaderboard: '排行榜',
    navAchievements: '成就',
    navPublish: '游戏上架',
    randomGame: '随机',
    adFreeCta: '免广告 1,480 日元',
    adFreeActive: '已免广告',
    loginBtn: '登录账号',
    logoutTitle: '退出登录',
    gameTitle: '磨圆石头滚出去',
    gameSubtitle: '免费 3D 磨石头滚动网页小游戏',
    gameDescription:
      '用三种工具把凹凸不平的原石削圆、磨平、抛光，再从走廊斜坡滚出去比拼距离。会露出孔雀石、青金石等 9 种矿物，免下载免注册、即开即玩的免费网页小游戏。',
    playCountTag: '34万次游玩',
    freeNoRegTag: '免费・免注册',
    highScoreTag: '高分挑战',
    physicsTag: '物理・平衡',
    rewardedAdsTag: '含激励广告',
    favoriteBtn: '收藏',
    favoritedBtn: '已收藏',
    shareBtn: '分享',
    tabHowto: '玩法',
    tabAchievements: '成就',
    tabLeaderboard: '排行榜',
    tabFaq: '问答',
    tabAbout: '关于游戏',
    howtoTitle: '磨圆石头滚出去的玩法与操作',
    howtoP1:
      '在石头上拖拽可以打磨和抛光，拖拽背景可以转动石头。用「粗磨」「细磨」「抛光」做出又大又圆、表面光滑的球，然后按下「滚出去」。',
    howtoP2:
      '在结果画面按「继续打磨」，可以反复修整同一块石头；使用「显示凸起」（观看激励广告）可以用红色确认需要打磨的位置。',
    factorsTitle: '决定滚动距离的三要素',
    factor1Title: '1. 圆度（Roundness）',
    factor1Desc: '越接近正球体，滚动时就越不会晃动偏离，能把所有动能转化为向前距离。',
    factor2Title: '2. 光滑度（Smoothness）',
    factor2Desc: '用抛光让矿物表面像镜子一样光滑，能大幅减少走廊滚动时的摩擦力。',
    factor3Title: '3. 直径（Diameter）',
    factor3Desc: '千万别磨太小！保有足够体积与重量，斜坡滚出时才更有惯性。',
    faqTitle: '常见问题',
    aboutTitle: '关于磨圆石头滚出去',
    relatedGamesTitle: '同类型与社区上架游戏',
    publishMyGame: '上架我的游戏',
    allGamesLink: '免费网页小游戏一览 →',
    periodToday: '今日',
    periodWeek: '本周',
    periodAll: '总榜',
    viewFullLeaderboard: '查看完整排行榜 →',
    viewAllAchievements: '查看全部成就与矿物图鉴',
    footerDesc:
      '免费即开即玩的 3D / HTML5 网页小游戏平台。支持 Three.js 实时打磨物理、9 种矿物图鉴、激励广告、Google 登录与社区游戏上架。',
  },
};

export function detectLocaleFromPath(pathname: string): SupportedLocale {
  if (pathname.startsWith('/ja')) return 'ja';
  if (pathname.startsWith('/en')) return 'en';
  if (pathname.startsWith('/zh-hans')) return 'zh-hans';
  return 'zh-hant';
}
