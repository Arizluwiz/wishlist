import { CheckCircle2, History, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { HistoryEntry, WISHLIST_GOAL_TEXT } from '../types/wishlist';

interface CompletionHistoryProps {
  history: HistoryEntry[];
  completionCount: number;
  onStartTracking: () => void;
  onRequestClearHistory: () => void;
}

export function CompletionHistory({
  history,
  completionCount,
  onStartTracking,
  onRequestClearHistory,
}: CompletionHistoryProps) {
  return (
    <section
      id="history"
      aria-label="Completion history"
      className="rounded-2xl border border-black/8 bg-white/90 p-5 dark:border-white/10 dark:bg-[#12141A]/90 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 pb-4 dark:border-white/10">
        <div>
          <p className="text-xs text-[#645E54] dark:text-[#A1A1AA]">
            Activity & Completions · {WISHLIST_GOAL_TEXT}
          </p>
          <h2 className="font-display mt-0.5 text-xl font-bold text-[#171512] dark:text-[#F6F4EF]">
            Completion History
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-tabular text-xs font-semibold text-[#9A7B2C] dark:text-[#F3D37A]">
            Total Completed: {completionCount}
          </span>
          {history.length > 0 && (
            <button
              type="button"
              onClick={onRequestClearHistory}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-black/10 bg-[#F7F5F0] px-3 py-2 text-xs font-semibold text-[#645E54] transition-colors hover:border-red-500/40 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-[#D4AF37] dark:border-white/10 dark:bg-[#181B22] dark:text-[#A1A1AA] dark:hover:text-red-400"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10">
            <History
              className="h-5 w-5 text-[#9A7B2C] dark:text-[#F3D37A]"
              aria-hidden="true"
            />
          </div>
          <p className="font-display text-sm font-bold text-[#171512] dark:text-[#F6F4EF]">
            No history logged yet
          </p>
          <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#645E54] dark:text-[#A1A1AA]">
            Your updates, milestones, and completions for {WISHLIST_GOAL_TEXT}{' '}
            will automatically appear here.
          </p>
          <button
            type="button"
            onClick={onStartTracking}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#9A7B2C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#82661E] dark:bg-[#D4AF37] dark:text-[#0A0B0E] dark:hover:bg-[#E4C357]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Log First Progress (+10%)</span>
          </button>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-black/6 dark:divide-white/8">
          {history.slice(0, 12).map((entry) => {
            const isCompleted = entry.type === 'completed';
            const isReset = entry.type === 'reset';

            return (
              <li
                key={entry.id}
                className="flex items-center justify-between gap-4 py-3.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isCompleted
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                        : isReset
                          ? 'bg-red-500/12 text-red-600 dark:text-red-400'
                          : 'bg-[#D4AF37]/14 text-[#9A7B2C] dark:text-[#F3D37A]'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    ) : isReset ? (
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#171512] dark:text-[#F6F4EF]">
                      {entry.summary}
                    </p>
                    <p className="mt-0.5 text-xs text-[#645E54] dark:text-[#A1A1AA]">
                      {WISHLIST_GOAL_TEXT} ·{' '}
                      {new Date(entry.timestamp).toLocaleString([], {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>

                <span className="font-mono-tabular shrink-0 text-sm font-bold text-[#9A7B2C] dark:text-[#F3D37A]">
                  {entry.percent}%
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
