import { Quote, RefreshCw } from 'lucide-react';
import { DAILY_MOTIVATIONS } from '../data/wishlistData';
import { WISHLIST_GOAL_TEXT } from '../types/wishlist';

interface DailyMotivationCardProps {
  motivationIndex: number;
  onNextMotivation: () => void;
}

export function DailyMotivationCard({
  motivationIndex,
  onNextMotivation,
}: DailyMotivationCardProps) {
  const safeIndex =
    ((motivationIndex % DAILY_MOTIVATIONS.length) + DAILY_MOTIVATIONS.length) %
    DAILY_MOTIVATIONS.length;
  const message = DAILY_MOTIVATIONS[safeIndex];

  return (
    <section
      aria-label="Daily motivation"
      className="rounded-2xl border border-black/8 bg-white/90 p-5 dark:border-white/10 dark:bg-[#12141A]/90 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-[#645E54] dark:text-[#A1A1AA]">
            <Quote
              className="h-3.5 w-3.5 text-[#9A7B2C] dark:text-[#F3D37A]"
              aria-hidden="true"
            />
            <span>Daily Motivation</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#9A7B2C] dark:text-[#F3D37A]">
              {WISHLIST_GOAL_TEXT}
            </span>
          </div>
          <p className="font-display text-base font-semibold leading-snug text-[#171512] dark:text-[#F6F4EF] sm:text-lg">
            “{message}”
          </p>
        </div>

        <button
          type="button"
          onClick={onNextMotivation}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-black/10 bg-[#F7F5F0] px-4 py-2 text-xs font-semibold text-[#171512] transition-colors hover:border-[#D4AF37]/50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#D4AF37] dark:border-white/10 dark:bg-[#181B22] dark:text-[#F6F4EF]"
        >
          <RefreshCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>New Motivation</span>
        </button>
      </div>
    </section>
  );
}
