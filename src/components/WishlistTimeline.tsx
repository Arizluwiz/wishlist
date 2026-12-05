import { Check, CircleDot } from 'lucide-react';
import { TIMELINE_STAGES } from '../data/wishlistData';
import { WISHLIST_GOAL_TEXT } from '../types/wishlist';

interface WishlistTimelineProps {
  progress: number;
  onSelectStage: (percent: number) => void;
}

export function WishlistTimeline({
  progress,
  onSelectStage,
}: WishlistTimelineProps) {
  return (
    <section
      id="timeline"
      aria-label="Wishlist timeline"
      className="rounded-2xl border border-black/8 bg-white/90 p-5 dark:border-white/10 dark:bg-[#12141A]/90 sm:p-6"
    >
      <div className="border-b border-black/8 pb-4 dark:border-white/10">
        <p className="text-xs text-[#645E54] dark:text-[#A1A1AA]">
          Roadmap · {WISHLIST_GOAL_TEXT}
        </p>
        <h2 className="font-display mt-0.5 text-xl font-bold text-[#171512] dark:text-[#F6F4EF]">
          Wishlist Timeline
        </h2>
      </div>

      <ol className="mt-5 space-y-3">
        {TIMELINE_STAGES.map((stage, index) => {
          const isReached = progress >= stage.percent;
          const isCurrent =
            progress >= stage.percent &&
            (index === TIMELINE_STAGES.length - 1 ||
              progress < TIMELINE_STAGES[index + 1].percent);

          return (
            <li key={stage.percent}>
              <button
                type="button"
                onClick={() => onSelectStage(stage.percent)}
                className={`flex min-h-[64px] w-full items-center justify-between gap-4 rounded-xl border p-3.5 text-left transition-all active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                  isCurrent
                    ? 'border-[#D4AF37] bg-[#D4AF37]/12 dark:bg-[#D4AF37]/14'
                    : isReached
                      ? 'border-[#D4AF37]/30 bg-[#F7F5F0]/80 dark:border-[#D4AF37]/30 dark:bg-[#181B22]'
                      : 'border-black/8 bg-[#F7F5F0]/40 hover:border-[#D4AF37]/35 dark:border-white/8 dark:bg-[#181B22]/50'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                      isReached
                        ? 'border-[#D4AF37] bg-[#9A7B2C] text-white dark:bg-[#D4AF37] dark:text-[#0A0B0E]'
                        : 'border-black/15 bg-white text-[#645E54] dark:border-white/15 dark:bg-[#0A0B0E] dark:text-[#A1A1AA]'
                    }`}
                  >
                    {isReached ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <CircleDot className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold text-[#171512] dark:text-[#F6F4EF]">
                        {stage.label}
                      </span>
                      <span className="text-xs text-[#645E54] dark:text-[#A1A1AA]">
                        · {stage.cashRangeLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#645E54] dark:text-[#A1A1AA]">
                      {stage.detail}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <span className="font-mono-tabular text-sm font-bold text-[#9A7B2C] dark:text-[#F3D37A]">
                    {stage.percent}%
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
