export type GameCategory =
  | 'tech'
  | 'medical'
  | 'design'
  | 'business'
  | 'community';

export type GameStatus = 'published' | 'coming-soon' | 'review' | 'draft';

export interface ReviewOption {
  id: string;
  label: string;
  severity: 'security' | 'bug' | 'performance' | 'logic' | 'style';
  isIssue: boolean;
  /** Line numbers (1-indexed) to highlight when this real issue is found or hinted */
  lines?: number[];
  /** Inline PR feedback shown after selecting this option */
  explanation: string;
}

export interface CodeReviewChallenge {
  id: string;
  prNumber: number;
  title: string;
  author: string;
  branch: string;
  fileName: string;
  language: 'typescript' | 'javascript' | 'python' | 'sql' | 'tsx';
  difficulty: '初階' | '中階' | '進階';
  summary: string;
  code: string;
  options: ReviewOption[];
}

export interface Achievement {
  id: string;
  gameSlug: string;
  tier: '銅' | '銀' | '金' | '傳奇';
  title: string;
  description: string;
  unlockRate: string;
  rarityLabel: '常見' | '稀有' | '超稀有' | '極稀有';
  condition:
    | { type: 'score'; value: number }
    | { type: 'prs'; value: number }
    | { type: 'perfect'; value: number }
    | { type: 'combo'; value: number };
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  picture?: string;
  provider: 'google' | 'demo';
  adFree: boolean;
  createdAt: string;
}

export interface PlayerProgress {
  bestScore: number;
  totalPrsReviewed: number;
  perfectReviews: number;
  maxCombo: number;
  unlockedAchievements: string[];
  favorites: string[];
}

export interface GameItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  controls: string;
  category: GameCategory;
  categoryLabel: string;
  tags: string[];
  playCount: number;
  coverEmoji: string;
  coverGradient: string;
  coverImageUrl?: string;
  releaseDate: string;
  developer: string;
  supportedDevices: string;
  streamingPolicy: string;
  hasRewardedAds: boolean;
  gameType: 'code-review' | 'coming-soon' | 'mini-demo' | 'iframe';
  embedUrl?: string;
  status: GameStatus;
  ownerId?: string;
  ownerName?: string;
  createdAt: string;
}

export interface LeaderboardEntry {
  id: string;
  gameSlug: string;
  userId: string;
  playerName: string;
  playerPicture?: string;
  score: number;
  issuesFound: number;
  wrongCount: number;
  duplicateCount: number;
  rankGrade: string;
  usedHint: boolean;
  createdAt: string;
}

export interface RewardEvent {
  id: string;
  userId?: string;
  placement: string;
  gameSlug: string;
  mode: 'adsense' | 'demo';
  grantedAt: string;
}
