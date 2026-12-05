export const WISHLIST_GOAL_TEXT = '₱1,500–₱2,000 CASH' as const;

export type ThemeMode = 'dark' | 'light';

export type AchievementId =
  | 'started'
  | 'progress_25'
  | 'halfway_50'
  | 'almost_75'
  | 'completed_100';

export interface AchievementDefinition {
  id: AchievementId;
  threshold: number;
  title: string;
  description: string;
  notificationText: string;
}

export interface HistoryEntry {
  id: string;
  type: 'started' | 'progress' | 'milestone' | 'completed' | 'reset';
  percent: number;
  summary: string;
  timestamp: string;
}

export interface TimelineStage {
  percent: number;
  label: string;
  detail: string;
  cashRangeLabel: string;
}

export interface WishlistPersistedState {
  progress: number;
  userName: string;
  soundEnabled: boolean;
  musicEnabled: boolean;
  theme: ThemeMode;
  unlockedAchievements: Partial<Record<AchievementId, string>>;
  history: HistoryEntry[];
  completionCount: number;
  motivationIndex: number;
  lastUpdated: string | null;
}
