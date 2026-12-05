import { Award, X } from 'lucide-react';
import { WISHLIST_GOAL_TEXT } from '../types/wishlist';

export interface ToastNotice {
  id: string;
  title: string;
  message: string;
}

interface AchievementToastProps {
  notice: ToastNotice | null;
  onDismiss: () => void;
}

export function AchievementToast({ notice, onDismiss }: AchievementToastProps) {
  if (!notice) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-md sm:left-auto sm:right-6 sm:bottom-6"
    >
      <div className="flex items-start justify-between gap-3 rounded-2xl border border-[#D4AF37]/60 bg-[#12141A] p-4 text-[#F6F4EF] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.65)]">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/20 text-[#F3D37A]">
            <Award className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-[#F3D37A]">
              {notice.title}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#E5E7EB]">
              {notice.message}
            </p>
            <p className="mt-1 font-mono-tabular text-[11px] font-semibold text-[#D4AF37]">
              {WISHLIST_GOAL_TEXT}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl text-[#A1A1AA] transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
