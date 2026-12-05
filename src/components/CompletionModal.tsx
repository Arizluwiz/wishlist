import { Banknote, CheckCircle2, PartyPopper, X } from 'lucide-react';
import { WISHLIST_GOAL_TEXT } from '../types/wishlist';

interface CompletionModalProps {
  open: boolean;
  completionCount: number;
  userName: string;
  onReplayCelebration: () => void;
  onClose: () => void;
}

export function CompletionModal({
  open,
  completionCount,
  userName,
  onReplayCelebration,
  onClose,
}: CompletionModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="completion-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-md rounded-[26px] p-[1.5px] gold-border-completed shadow-[0_28px_70px_-15px_rgba(0,0,0,0.75)]">
        <div className="relative rounded-[24.5px] bg-white p-6 text-center dark:bg-[#12141A] sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close completion modal"
            className="absolute top-3 right-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#645E54] transition-colors hover:bg-black/5 hover:text-[#171512] dark:text-[#A1A1AA] dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#9A7B2C] dark:text-[#F3D37A]">
            <Banknote className="h-8 w-8" aria-hidden="true" />
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>100% Wishlist Completed</span>
          </div>

          <h2
            id="completion-modal-title"
            className="font-display mt-2 text-2xl font-extrabold tracking-tight text-[#171512] dark:text-[#F6F4EF] sm:text-3xl"
          >
            {WISHLIST_GOAL_TEXT}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[#645E54] dark:text-[#A1A1AA]">
            Congratulations, {userName}! You reached 100% completion on your
            cash wishlist goal:{' '}
            <strong className="font-semibold text-[#171512] dark:text-[#F3D37A]">
              {WISHLIST_GOAL_TEXT}
            </strong>
            .
          </p>

          <div className="mt-5 rounded-xl border border-black/8 bg-[#F7F5F0] px-4 py-3 dark:border-white/10 dark:bg-[#181B22]">
            <p className="text-xs text-[#645E54] dark:text-[#A1A1AA]">
              Completed Reward
            </p>
            <p className="font-mono-tabular mt-0.5 text-base font-bold text-[#9A7B2C] dark:text-[#F3D37A]">
              {WISHLIST_GOAL_TEXT}
            </p>
            <p className="mt-1 text-[11px] text-[#645E54] dark:text-[#A1A1AA]">
              Total completions recorded: {completionCount}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={onReplayCelebration}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#9A7B2C] px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-[#82661E] active:scale-[0.98] dark:bg-[#D4AF37] dark:text-[#0A0B0E] dark:hover:bg-[#E4C357]"
            >
              <PartyPopper className="h-4 w-4" aria-hidden="true" />
              <span>Replay Celebration</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-xl border border-black/10 bg-[#F7F5F0] px-4 py-3 text-sm font-semibold text-[#171512] transition-colors hover:border-[#D4AF37]/50 dark:border-white/10 dark:bg-[#181B22] dark:text-[#F6F4EF]"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
