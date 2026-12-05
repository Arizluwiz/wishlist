import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Banknote,
  CheckCircle2,
  PartyPopper,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  getCompletionStatusLabel,
  getEstimatedPesoRange,
} from '../data/wishlistData';
import { WISHLIST_GOAL_TEXT } from '../types/wishlist';

interface MainWishlistCardProps {
  progress: number;
  completionCount: number;
  lastUpdated: string | null;
  celebratingCard: boolean;
  onUpdateProgress: (nextPercent: number, note?: string) => void;
  onMarkCompleted: () => void;
  onRequestReset: () => void;
  onReplayCelebration: () => void;
  trackerRef: React.RefObject<HTMLDivElement | null>;
}

function useAnimatedNumber(target: number, durationMs = 420): number {
  const [display, setDisplay] = useState<number>(target);
  const currentRef = useRef<number>(target);

  useEffect(() => {
    const startVal = currentRef.current;
    if (startVal === target) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      currentRef.current = target;
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // cubic-out ease
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(startVal + (target - startVal) * eased);
      currentRef.current = next;
      setDisplay(next);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return display;
}

export function MainWishlistCard({
  progress,
  completionCount,
  lastUpdated,
  celebratingCard,
  onUpdateProgress,
  onMarkCompleted,
  onRequestReset,
  onReplayCelebration,
  trackerRef,
}: MainWishlistCardProps) {
  const animatedPercent = useAnimatedNumber(progress, 480);
  const [draftPercent, setDraftPercent] = useState<number>(progress);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setDraftPercent(progress);
  }, [progress]);

  const isCompleted = progress >= 100;
  const statusLabel = getCompletionStatusLabel(progress);
  const estimatedRange = getEstimatedPesoRange(animatedPercent);

  // SVG circular completion indicator math
  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (animatedPercent / 100) * ringCircumference;

  const formattedLastUpdate = lastUpdated
    ? new Date(lastUpdated).toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Not updated yet';

  return (
    <section
      id="wishlist-goal"
      aria-label="Primary cash wishlist card"
      className={`relative rounded-[26px] p-[1.5px] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] transition-transform duration-300 ${
        isCompleted ? 'gold-border-completed' : 'gold-border-animated'
      } ${celebratingCard ? 'animate-card-celebrate' : ''}`}
    >
      <div className="overflow-hidden rounded-[24.5px] bg-white dark:bg-[#12141A]">
        {/* Top Layout: Illustration + Goal Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
          {/* Premium Cash-Themed Illustration */}
          <div className="relative min-h-[220px] overflow-hidden bg-[#111216] sm:min-h-[270px] lg:col-span-6 lg:min-h-[340px]">
            {!imageFailed ? (
              <img
                src="/src/assets/images/cash_vault_illustration_1796474057549.jpg"
                alt="Premium cash and gold illustration representing ₱1,500–₱2,000 CASH"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1C1912] via-[#101115] to-[#0A0B0E] p-8 text-center">
                <Banknote
                  className="mb-3 h-12 w-12 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <p className="font-display text-xl font-bold text-[#F3D37A]">
                  {WISHLIST_GOAL_TEXT}
                </p>
              </div>
            )}

            {/* Measured Scrim for WCAG contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0E]/90 via-[#0A0B0E]/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#0A0B0E]/20 lg:to-[#12141A]/90"
            />

            {/* Completion indicator ring overlay on illustration corner */}
            <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0A0B0E]/80 px-3.5 py-2.5 text-[#F6F4EF] backdrop-blur-md">
              <div className="relative flex h-12 w-12 items-center justify-center">
                <svg
                  className="h-12 w-12 -rotate-90"
                  viewBox="0 0 88 88"
                  aria-hidden="true"
                >
                  <circle
                    cx="44"
                    cy="44"
                    r={ringRadius}
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="7"
                  />
                  <circle
                    cx="44"
                    cy="44"
                    r={ringRadius}
                    fill="none"
                    stroke="#F3D37A"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    className="transition-[stroke-dashoffset] duration-500 ease-out"
                  />
                </svg>
                <span className="font-mono-tabular absolute text-[11px] font-bold text-[#F3D37A]">
                  {animatedPercent}%
                </span>
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#A1A1AA]">
                  Wishlist Indicator
                </p>
                <p className="text-xs font-semibold text-[#F6F4EF]">
                  {statusLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Prominent Goal Details & Interactive Tracker */}
          <div
            ref={trackerRef}
            className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-6 lg:p-8"
          >
            <div className="space-y-4">
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#645E54] dark:text-[#A1A1AA]">
                <span>Dedicated Cash Goal</span>
                <span aria-hidden="true">·</span>
                <span>Completions: {completionCount}</span>
                <span aria-hidden="true">·</span>
                <span>Updated: {formattedLastUpdate}</span>
              </div>

              {/* Exact Goal Title */}
              <div>
                <h2 className="font-display text-[clamp(1.75rem,3.6vw,2.65rem)] font-extrabold tracking-tight text-[#171512] dark:text-[#F6F4EF]">
                  {WISHLIST_GOAL_TEXT}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#645E54] dark:text-[#A1A1AA]">
                  Estimated progress value:{' '}
                  <span className="font-mono-tabular font-semibold text-[#171512] dark:text-[#F3D37A]">
                    {estimatedRange}
                  </span>{' '}
                  toward{' '}
                  <span className="font-semibold text-[#171512] dark:text-[#F6F4EF]">
                    {WISHLIST_GOAL_TEXT}
                  </span>
                </p>
              </div>

              {/* Prominent Completion Status & Animated Percentage */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-y border-black/8 py-4 dark:border-white/10">
                <div className="flex items-center gap-2.5">
                  {isCompleted ? (
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <Award
                      className="h-5 w-5 shrink-0 text-[#9A7B2C] dark:text-[#F3D37A]"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p className="text-xs text-[#645E54] dark:text-[#A1A1AA]">
                      Completion Status
                    </p>
                    <p
                      className={`text-sm font-bold ${
                        isCompleted
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-[#171512] dark:text-[#F6F4EF]'
                      }`}
                    >
                      {statusLabel}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xs text-[#645E54] dark:text-[#A1A1AA]">
                    Completion
                  </p>
                  <p className="font-mono-tabular text-3xl font-bold tracking-tight text-[#9A7B2C] dark:text-[#F3D37A]">
                    {animatedPercent}%
                  </p>
                </div>
              </div>

              {/* Interactive Progress Bar */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between text-xs font-medium text-[#645E54] dark:text-[#A1A1AA]">
                  <span>0%</span>
                  <span>25%</span>
                  <span>50%</span>
                  <span>75%</span>
                  <span>100%</span>
                </div>

                {/* Visual Animated Bar */}
                <div
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Progress toward ${WISHLIST_GOAL_TEXT}`}
                  className="relative h-3.5 w-full overflow-hidden rounded-full bg-black/8 dark:bg-white/10"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#9A7B2C] via-[#D4AF37] to-[#F7E29C] transition-[width] duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Tactile Slider for direct scrubbing */}
                <div className="pt-1">
                  <label htmlFor="progress-slider" className="sr-only">
                    Adjust progress percentage toward {WISHLIST_GOAL_TEXT}
                  </label>
                  <input
                    id="progress-slider"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={draftPercent}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setDraftPercent(val);
                    }}
                    onMouseUp={() => {
                      if (draftPercent !== progress) {
                        onUpdateProgress(
                          draftPercent,
                          `Adjusted slider to ${draftPercent}%`
                        );
                      }
                    }}
                    onTouchEnd={() => {
                      if (draftPercent !== progress) {
                        onUpdateProgress(
                          draftPercent,
                          `Adjusted slider to ${draftPercent}%`
                        );
                      }
                    }}
                    style={{
                      background: `linear-gradient(to right, #D4AF37 0%, #D4AF37 ${draftPercent}%, rgba(148,163,184,0.22) ${draftPercent}%, rgba(148,163,184,0.22) 100%)`,
                      borderRadius: '9999px',
                      height: '10px',
                    }}
                    className="gold-slider w-full"
                  />
                </div>

                {/* Quick Step Buttons */}
                <div className="grid grid-cols-4 gap-2 pt-1">
                  {[5, 10, 25].map((step) => (
                    <button
                      key={step}
                      type="button"
                      onClick={() => {
                        const next = Math.min(100, progress + step);
                        onUpdateProgress(next, `Added +${step}% progress`);
                      }}
                      disabled={progress >= 100}
                      className="min-h-[44px] rounded-xl border border-black/10 bg-[#F7F5F0] px-2 py-2 font-mono-tabular text-xs font-semibold text-[#171512] transition-all hover:border-[#D4AF37] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/10 dark:bg-[#181B22] dark:text-[#F6F4EF] dark:hover:border-[#D4AF37]"
                    >
                      +{step}%
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateProgress(
                        draftPercent,
                        `Updated progress to ${draftPercent}%`
                      );
                    }}
                    className="min-h-[44px] rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-2 py-2 text-xs font-semibold text-[#82661E] transition-all hover:bg-[#D4AF37]/25 active:scale-[0.97] dark:text-[#F3D37A]"
                  >
                    Apply {draftPercent}%
                  </button>
                </div>
              </div>
            </div>

            {/* Primary Interactive Action Row */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  const next =
                    draftPercent !== progress
                      ? draftPercent
                      : Math.min(100, progress + 10);
                  onUpdateProgress(next, `Updated progress to ${next}%`);
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#9A7B2C] px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-[#82661E] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#D4AF37] dark:bg-[#D4AF37] dark:text-[#0A0B0E] dark:hover:bg-[#E4C357]"
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Update Progress</span>
              </button>

              <button
                type="button"
                onClick={onMarkCompleted}
                disabled={isCompleted}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/55 bg-[#D4AF37]/12 px-4 py-3 text-sm font-semibold text-[#82661E] transition-all hover:bg-[#D4AF37]/22 active:scale-[0.98] disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-[#D4AF37] dark:text-[#F3D37A]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {isCompleted ? '100% Completed' : 'Mark as Completed'}
                </span>
              </button>

              <button
                type="button"
                onClick={onReplayCelebration}
                disabled={!isCompleted && completionCount === 0}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-black/10 bg-[#F7F5F0] px-4 py-2.5 text-xs font-semibold text-[#171512] transition-all hover:border-[#D4AF37]/50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-[#D4AF37] dark:border-white/10 dark:bg-[#181B22] dark:text-[#F6F4EF]"
              >
                <PartyPopper className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Replay Celebration</span>
              </button>

              <button
                type="button"
                onClick={onRequestReset}
                disabled={progress === 0}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-black/10 bg-[#F7F5F0] px-4 py-2.5 text-xs font-semibold text-[#645E54] transition-all hover:border-red-500/40 hover:text-red-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-[#D4AF37] dark:border-white/10 dark:bg-[#181B22] dark:text-[#A1A1AA] dark:hover:text-red-400"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Reset Progress</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
