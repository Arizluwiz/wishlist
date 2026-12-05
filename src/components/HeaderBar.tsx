import { WISHLIST_GOAL_TEXT } from '../types/wishlist';

interface HeaderBarProps {
  onJumpToTracker: () => void;
}

export function HeaderBar({ onJumpToTracker }: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-black/8 bg-[#F7F5F0]/85 backdrop-blur-md dark:border-white/8 dark:bg-[#0A0B0E]/85">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-base font-bold tracking-tight text-[#171512] dark:text-[#F6F4EF] sm:text-lg"
        >
          {WISHLIST_GOAL_TEXT}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-6 text-sm font-medium text-[#645E54] dark:text-[#A1A1AA] md:flex"
        >
          <a
            href="#wishlist-goal"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#171512] dark:hover:text-[#F6F4EF]"
          >
            Overview
          </a>
          <a
            href="#achievements"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#171512] dark:hover:text-[#F6F4EF]"
          >
            Achievements
          </a>
          <a
            href="#timeline"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#171512] dark:hover:text-[#F6F4EF]"
          >
            Timeline
          </a>
          <a
            href="#history"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#171512] dark:hover:text-[#F6F4EF]"
          >
            History
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onJumpToTracker}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#9A7B2C] px-4 py-2 text-xs font-semibold text-white transition-transform duration-150 hover:bg-[#82661E] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] dark:bg-[#D4AF37] dark:text-[#0A0B0E] dark:hover:bg-[#E4C357]"
          >
            Update Progress
          </button>
        </div>
      </div>
    </header>
  );
}
