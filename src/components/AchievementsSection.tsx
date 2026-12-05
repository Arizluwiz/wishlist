import { Award, CheckCircle2, Lock } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/wishlistData';
import { AchievementId, WISHLIST_GOAL_TEXT } from '../types/wishlist';

interface AchievementsSectionProps {
  progress: number;
  unlockedAchievements: Partial<Record<AchievementId, string>>;
  onJumpToThreshold: (threshold: number) => void;
}

export function AchievementsSection({
  progress,
  unlockedAchievements,
  onJumpToThreshold,
}: AchievementsSectionProps) {
  const unlockedCount = ACHIEVEMENTS.filter(
    (item) => Boolean(unlockedAchievements[item.id]) || progress >= item.threshold
  ).length;

  return (
    <section
      id="achievements"
      aria-label="Wishlist achievements"
      className="rounded-2xl border border-black/8 bg-white/90 p-5 dark:border-white/10 dark:bg-[#12141A]/90 sm:p-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-black/8 pb-4 dark:border-white/10">
        <div>
          <p className="text-xs text-[#645E54] dark:text-[#A1A1AA]">
            Milestones · {WISHLIST_GOAL_TEXT}
          </p>
          <h2 className="font-display mt-0.5 text-xl font-bold text-[#171512] dark:text-[#F6F4EF]">
            Achievement System
          </h2>
        </div>
        <p className="font-mono-tabular text-sm font-semibold text-[#9A7B2C] dark:text-[#F3D37A]">
          {unlockedCount} / {ACHIEVEMENTS.length} Unlocked
        </p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((achievement) => {
          const unlockedAt = unlockedAchievements[achievement.id];
          const isUnlocked = Boolean(unlockedAt) || progress >= achievement.threshold;

          return (
            <button
              key={achievement.id}
              type="button"
              onClick={() => onJumpToThreshold(achievement.threshold)}
              className={`group flex min-h-[112px] flex-col justify-between rounded-xl border p-4 text-left transition-all active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                isUnlocked
                  ? 'border-[#D4AF37]/45 bg-[#D4AF37]/8 dark:bg-[#D4AF37]/10'
                  : 'border-black/8 bg-[#F7F5F0]/70 hover:border-[#D4AF37]/35 dark:border-white/8 dark:bg-[#181B22]/70'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  {isUnlocked ? (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#9A7B2C] dark:text-[#F3D37A]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Lock
                      className="h-4 w-4 shrink-0 text-[#645E54] dark:text-[#71717A]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="font-display text-sm font-bold text-[#171512] dark:text-[#F6F4EF]">
                    {achievement.title}
                  </span>
                </div>
                <span className="font-mono-tabular shrink-0 text-xs font-semibold text-[#9A7B2C] dark:text-[#F3D37A]">
                  {achievement.threshold}%
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#645E54] dark:text-[#A1A1AA]">
                {achievement.description}
              </p>

              <div className="mt-3 flex items-center justify-between text-[11px]">
                <span
                  className={
                    isUnlocked
                      ? 'font-semibold text-[#82661E] dark:text-[#F3D37A]'
                      : 'text-[#645E54] dark:text-[#71717A]'
                  }
                >
                  {isUnlocked ? 'Unlocked' : 'Tap to set milestone'}
                </span>
                {unlockedAt ? (
                  <span className="font-mono-tabular text-[#645E54] dark:text-[#A1A1AA]">
                    {new Date(unlockedAt).toLocaleDateString([], {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                ) : (
                  <Award
                    className="h-3.5 w-3.5 text-[#645E54]/60 dark:text-[#71717A]/60"
                    aria-hidden="true"
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
