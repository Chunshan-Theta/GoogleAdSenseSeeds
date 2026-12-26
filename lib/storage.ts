import fs from 'fs';
import path from 'path';
import { SEED_GAMES, SEED_LEADERBOARD } from './constants';
import type { GameItem, LeaderboardEntry, RewardEvent } from './types';

interface StoreSchema {
  games: GameItem[];
  leaderboard: LeaderboardEntry[];
  rewards: RewardEvent[];
}

const DATA_DIR = path.join(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'store.json');

let memoryStore: StoreSchema | null = null;

function createInitialStore(): StoreSchema {
  return {
    games: [...SEED_GAMES],
    leaderboard: [...SEED_LEADERBOARD],
    rewards: [],
  };
}

export function readStore(): StoreSchema {
  if (memoryStore) {
    return memoryStore;
  }

  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<StoreSchema>;
      memoryStore = {
        games: Array.isArray(parsed.games) && parsed.games.length > 0 ? parsed.games : [...SEED_GAMES],
        leaderboard: Array.isArray(parsed.leaderboard) ? parsed.leaderboard : [...SEED_LEADERBOARD],
        rewards: Array.isArray(parsed.rewards) ? parsed.rewards : [],
      };
      return memoryStore;
    }
  } catch {
    // Fallback to memory store if filesystem is read-only
  }

  memoryStore = createInitialStore();
  return memoryStore;
}

export function writeStore(next: StoreSchema): void {
  memoryStore = next;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(next, null, 2), 'utf-8');
  } catch {
    // Silently keep memoryStore when running in read-only containers
  }
}

export function slugify(input: string): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || `game-${Date.now()}`;
}
