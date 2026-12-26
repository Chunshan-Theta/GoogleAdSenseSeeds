import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ACHIEVEMENTS } from '../lib/constants';
import type { PlayerProgress, UserProfile } from '../lib/types';

interface RewardRequest {
  placement: string;
  gameSlug: string;
  title: string;
  description: string;
  onReward: () => void;
}

interface AppContextValue {
  user: UserProfile | null;
  progress: PlayerProgress;
  authModalOpen: boolean;
  adFreeModalOpen: boolean;
  activeRewardRequest: RewardRequest | null;
  toastMessage: string | null;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  openAdFreeModal: () => void;
  closeAdFreeModal: () => void;
  setUser: (user: UserProfile | null) => void;
  logout: () => void;
  toggleAdFreeDemo: () => void;
  requestRewardedAd: (req: RewardRequest) => void;
  closeRewardedAd: () => void;
  recordRollResult: (payload: {
    distance: number;
    roundness: number;
    smoothness: number;
    mineralId: string;
  }) => string[];
  toggleFavorite: (slug: string) => void;
  showToast: (msg: string) => void;
}

const DEFAULT_PROGRESS: PlayerProgress = {
  bestDistance: 0,
  bestRoundness: 0,
  bestSmoothness: 0,
  totalRolls: 0,
  discoveredMinerals: [],
  unlockedAchievements: [],
  favorites: [],
};

const USER_KEY = 'caen_clone_user_v1';
const PROGRESS_KEY = 'caen_clone_progress_v1';

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<UserProfile | null>(null);
  const [progress, setProgress] = useState<PlayerProgress>(DEFAULT_PROGRESS);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [adFreeModalOpen, setAdFreeModalOpen] = useState(false);
  const [activeRewardRequest, setActiveRewardRequest] = useState<RewardRequest | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(USER_KEY);
      if (savedUser) setUserState(JSON.parse(savedUser));
      const savedProgress = localStorage.getItem(PROGRESS_KEY);
      if (savedProgress) {
        setProgress({ ...DEFAULT_PROGRESS, ...JSON.parse(savedProgress) });
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 2800);
  }, []);

  const setUser = useCallback(
    (next: UserProfile | null) => {
      setUserState(next);
      try {
        if (next) {
          localStorage.setItem(USER_KEY, JSON.stringify(next));
        } else {
          localStorage.removeItem(USER_KEY);
        }
      } catch {
        // ignore
      }
    },
    [],
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast('已登出帳號');
  }, [setUser, showToast]);

  const toggleAdFreeDemo = useCallback(() => {
    if (!user) {
      setAdFreeModalOpen(false);
      setAuthModalOpen(true);
      showToast('請先登入 Google 帳號以啟用免廣告方案');
      return;
    }
    const nextUser = { ...user, adFree: !user.adFree };
    setUser(nextUser);
    setAdFreeModalOpen(false);
    showToast(nextUser.adFree ? '已啟用免廣告體驗模式！' : '已恢復一般廣告模式');
  }, [user, setUser, showToast]);

  const persistProgress = useCallback((next: PlayerProgress) => {
    setProgress(next);
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const recordRollResult = useCallback(
    (payload: {
      distance: number;
      roundness: number;
      smoothness: number;
      mineralId: string;
    }) => {
      const newlyUnlocked: string[] = [];
      const minerals = progress.discoveredMinerals.includes(payload.mineralId)
        ? progress.discoveredMinerals
        : [...progress.discoveredMinerals, payload.mineralId];

      const bestDistance = Math.max(progress.bestDistance, payload.distance);
      const bestRoundness = Math.max(progress.bestRoundness, payload.roundness);
      const bestSmoothness = Math.max(progress.bestSmoothness, payload.smoothness);
      const totalRolls = progress.totalRolls + 1;

      const unlocked = new Set(progress.unlockedAchievements);

      for (const ach of ACHIEVEMENTS) {
        if (unlocked.has(ach.id)) continue;
        const c = ach.condition;
        const met =
          (c.type === 'distance' && bestDistance >= c.value) ||
          (c.type === 'roundness' && bestRoundness >= c.value) ||
          (c.type === 'smoothness' && bestSmoothness >= c.value) ||
          (c.type === 'minerals' && minerals.length >= c.value) ||
          (c.type === 'rolls' && totalRolls >= c.value);
        if (met) {
          unlocked.add(ach.id);
          newlyUnlocked.push(ach.title);
        }
      }

      persistProgress({
        ...progress,
        bestDistance,
        bestRoundness,
        bestSmoothness,
        totalRolls,
        discoveredMinerals: minerals,
        unlockedAchievements: Array.from(unlocked),
      });

      if (newlyUnlocked.length > 0) {
        showToast(`解鎖成就：${newlyUnlocked[0]}`);
      }
      return newlyUnlocked;
    },
    [progress, persistProgress, showToast],
  );

  const toggleFavorite = useCallback(
    (slug: string) => {
      const exists = progress.favorites.includes(slug);
      const nextFavs = exists
        ? progress.favorites.filter((s) => s !== slug)
        : [...progress.favorites, slug];
      persistProgress({ ...progress, favorites: nextFavs });
      showToast(exists ? '已取消收藏' : '已加入收藏');
    },
    [progress, persistProgress, showToast],
  );

  const requestRewardedAd = useCallback(
    (req: RewardRequest) => {
      // Ad-free members get instant reward with no ad modal
      if (user?.adFree) {
        req.onReward();
        showToast('免廣告會員：已直接啟用獎勵功能！');
        return;
      }
      setActiveRewardRequest(req);
    },
    [user, showToast],
  );

  return (
    <AppContext.Provider
      value={{
        user,
        progress,
        authModalOpen,
        adFreeModalOpen,
        activeRewardRequest,
        toastMessage,
        openAuthModal: () => setAuthModalOpen(true),
        closeAuthModal: () => setAuthModalOpen(false),
        openAdFreeModal: () => setAdFreeModalOpen(true),
        closeAdFreeModal: () => setAdFreeModalOpen(false),
        setUser,
        logout,
        toggleAdFreeDemo,
        requestRewardedAd,
        closeRewardedAd: () => setActiveRewardRequest(null),
        recordRollResult,
        toggleFavorite,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
