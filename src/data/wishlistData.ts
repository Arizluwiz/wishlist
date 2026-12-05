import {
  AchievementDefinition,
  TimelineStage,
  WISHLIST_GOAL_TEXT,
} from '../types/wishlist';

export const STORAGE_KEY = 'cash_wishlist_state_v1';

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'started',
    threshold: 1,
    title: 'Wishlist Started',
    description: `Took the first step toward ${WISHLIST_GOAL_TEXT}.`,
    notificationText: `Achievement Unlocked: Wishlist Started — ${WISHLIST_GOAL_TEXT}`,
  },
  {
    id: 'progress_25',
    threshold: 25,
    title: 'Steady Momentum',
    description: `Reached 25% on your ${WISHLIST_GOAL_TEXT} wishlist.`,
    notificationText: `Achievement Unlocked: 25% Momentum — ${WISHLIST_GOAL_TEXT}`,
  },
  {
    id: 'halfway_50',
    threshold: 50,
    title: 'Halfway Milestone',
    description: `Crossed the 50% mark for ${WISHLIST_GOAL_TEXT}.`,
    notificationText: `Achievement Unlocked: 50% Halfway — ${WISHLIST_GOAL_TEXT}`,
  },
  {
    id: 'almost_75',
    threshold: 75,
    title: 'Final Stretch',
    description: `75% complete — ${WISHLIST_GOAL_TEXT} is almost yours.`,
    notificationText: `Achievement Unlocked: 75% Final Stretch — ${WISHLIST_GOAL_TEXT}`,
  },
  {
    id: 'completed_100',
    threshold: 100,
    title: 'Wishlist Completed',
    description: `100% achieved for ${WISHLIST_GOAL_TEXT}.`,
    notificationText: `Achievement Unlocked: 100% Completed — ${WISHLIST_GOAL_TEXT}`,
  },
];

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    percent: 0,
    label: 'Starting Point',
    detail: `Set your focus exclusively on ${WISHLIST_GOAL_TEXT}.`,
    cashRangeLabel: '₱0',
  },
  {
    percent: 25,
    label: 'Quarter Way',
    detail: `First quarter secured toward ${WISHLIST_GOAL_TEXT}.`,
    cashRangeLabel: '₱375–₱500',
  },
  {
    percent: 50,
    label: 'Halfway Point',
    detail: `Halfway to holding ${WISHLIST_GOAL_TEXT}.`,
    cashRangeLabel: '₱750–₱1,000',
  },
  {
    percent: 75,
    label: 'Three Quarters',
    detail: `Final push remaining for ${WISHLIST_GOAL_TEXT}.`,
    cashRangeLabel: '₱1,125–₱1,500',
  },
  {
    percent: 100,
    label: 'Goal Completed',
    detail: `Full completion achieved: ${WISHLIST_GOAL_TEXT}.`,
    cashRangeLabel: WISHLIST_GOAL_TEXT,
  },
];

export const DAILY_MOTIVATIONS: string[] = [
  `Every small deposit brings ${WISHLIST_GOAL_TEXT} closer to your hands.`,
  `Stay consistent today — your target is clear: ${WISHLIST_GOAL_TEXT}.`,
  `Focused discipline turns daily effort into ${WISHLIST_GOAL_TEXT}.`,
  `One goal, zero distractions: ${WISHLIST_GOAL_TEXT}.`,
  `Even a modest 5% step keeps ${WISHLIST_GOAL_TEXT} moving forward.`,
  `Momentum compounds quietly until ${WISHLIST_GOAL_TEXT} is 100% complete.`,
  `Keep your eyes on ${WISHLIST_GOAL_TEXT} and protect every milestone.`,
  `Progress today means celebrating ${WISHLIST_GOAL_TEXT} sooner.`,
  `Consistency beats speed on the road to ${WISHLIST_GOAL_TEXT}.`,
  `Every checkmark brings you nearer to ${WISHLIST_GOAL_TEXT}.`,
];

export function getEstimatedPesoRange(percent: number): string {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  if (clamped === 0) return '₱0';
  if (clamped === 100) return WISHLIST_GOAL_TEXT;
  const low = Math.round((1500 * clamped) / 100);
  const high = Math.round((2000 * clamped) / 100);
  return `₱${low.toLocaleString()}–₱${high.toLocaleString()}`;
}

export function getCompletionStatusLabel(percent: number): string {
  if (percent >= 100) return `Completed · ${WISHLIST_GOAL_TEXT}`;
  if (percent >= 75) return 'Final Stretch';
  if (percent >= 50) return 'Halfway Complete';
  if (percent >= 25) return 'Building Momentum';
  if (percent > 0) return 'In Progress';
  return 'Ready to Start';
}
