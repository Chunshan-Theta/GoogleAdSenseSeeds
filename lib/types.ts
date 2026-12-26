export type LocaleCode = 'zh-hant' | 'ja' | 'en';

export type GameCategory =
  | 'physics'
  | 'action'
  | 'puzzle'
  | 'relax'
  | 'community';

export type GameStatus = 'published' | 'review' | 'draft';

export interface Mineral {
  id: string;
  name: string;
  nameEn: string;
  baseHex: string;
  veinHex: string;
  accentHex: string;
  roughnessBase: number;
  metalness: number;
  rarity: '常見' | '稀有' | '超稀有' | '極稀有';
  description: string;
  unlockRate: number;
}

export interface Achievement {
  id: string;
  tier: '銅' | '銀' | '金' | '傳奇';
  title: string;
  description: string;
  unlockRate: string;
  rarityLabel: '常見' | '稀有' | '超稀有' | '極稀有';
  condition:
    | { type: 'distance'; value: number }
    | { type: 'roundness'; value: number }
    | { type: 'smoothness'; value: number }
    | { type: 'minerals'; value: number }
    | { type: 'rolls'; value: number };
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
  bestDistance: number;
  bestRoundness: number;
  bestSmoothness: number;
  totalRolls: number;
  discoveredMinerals: string[];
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
  gameType: 'threejs-marumete' | 'mini-canvas' | 'iframe';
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
  distance: number;
  roundness: number;
  diameter: number;
  smoothness: number;
  mineralId: string;
  usedGuide: boolean;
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

export interface StoneStats {
  roundness: number; // 0-100
  diameter: number; // cm, roughly 8.0-20.0
  smoothness: number; // 0-100
  mineralReveal: number; // 0-100
  mineralId: string;
  usedGuide: boolean;
}
