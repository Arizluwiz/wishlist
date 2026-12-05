import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Moon,
  Music,
  Pencil,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ThemeMode, WISHLIST_GOAL_TEXT } from '../types/wishlist';

interface WelcomeBarProps {
  userName: string;
  onUpdateUserName: (name: string) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

function getGreeting(hour: number): string {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function WelcomeBar({
  userName,
  onUpdateUserName,
  soundEnabled,
  onToggleSound,
  musicEnabled,
  onToggleMusic,
  theme,
  onToggleTheme,
}: WelcomeBarProps) {
  const [now, setNow] = useState<Date>(() => new Date());
  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState(userName);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setDraftName(userName);
  }, [userName]);

  const timeString = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const dateString = now.toLocaleDateString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const handleSaveName = () => {
    const cleaned = draftName.trim().slice(0, 28) || 'Goal Getter';
    onUpdateUserName(cleaned);
    setIsEditingName(false);
  };

  return (
    <section
      aria-label="Personalized welcome and controls"
      className="rounded-2xl border border-black/8 bg-white/85 p-4 backdrop-blur-md dark:border-white/10 dark:bg-[#12141A]/85 sm:p-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Personalized Welcome */}
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#645E54] dark:text-[#A1A1AA]">
            <span>Single Goal Focus</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#9A7B2C] dark:text-[#F3D37A]">
              {WISHLIST_GOAL_TEXT}
            </span>
          </div>

          {isEditingName ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSaveName();
              }}
              className="flex flex-wrap items-center gap-2 pt-1"
            >
              <label htmlFor="welcome-name-input" className="sr-only">
                Your name
              </label>
              <input
                id="welcome-name-input"
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                maxLength={28}
                autoFocus
                placeholder="Enter your name"
                className="min-h-[44px] w-48 rounded-xl border border-[#D4AF37]/50 bg-[#F7F5F0] px-3 py-2 text-sm font-medium text-[#171512] focus:outline-2 focus:outline-[#D4AF37] dark:bg-[#0A0B0E] dark:text-[#F6F4EF]"
              />
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#9A7B2C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#82661E] dark:bg-[#D4AF37] dark:text-[#0A0B0E] dark:hover:bg-[#E4C357]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                Save
              </button>
            </form>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-lg font-bold tracking-tight text-[#171512] dark:text-[#F6F4EF] sm:text-xl">
                {getGreeting(now.getHours())}, {userName}
              </h1>
              <button
                type="button"
                onClick={() => setIsEditingName(true)}
                aria-label="Edit your display name"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#645E54] transition-colors hover:bg-black/5 hover:text-[#171512] focus-visible:outline-2 focus-visible:outline-[#D4AF37] dark:text-[#A1A1AA] dark:hover:bg-white/5 dark:hover:text-[#F6F4EF]"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Live Digital Clock + Audio & Theme Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Live Digital Clock */}
          <div
            aria-label="Live digital clock"
            className="flex min-h-[44px] items-center gap-2 rounded-xl border border-black/8 bg-[#F7F5F0] px-3.5 py-2 dark:border-white/10 dark:bg-[#181B22]"
          >
            <Clock
              className="h-4 w-4 shrink-0 text-[#9A7B2C] dark:text-[#F3D37A]"
              aria-hidden="true"
            />
            <div className="flex items-baseline gap-2">
              <span className="font-mono-tabular text-sm font-semibold text-[#171512] dark:text-[#F6F4EF]">
                {timeString}
              </span>
              <span className="hidden text-xs text-[#645E54] dark:text-[#A1A1AA] sm:inline">
                {dateString}
              </span>
            </div>
          </div>

          {/* Toggle Sound */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
              soundEnabled
                ? 'border-[#D4AF37]/45 bg-[#D4AF37]/12 text-[#82661E] dark:text-[#F3D37A]'
                : 'border-black/10 bg-[#F7F5F0] text-[#645E54] dark:border-white/10 dark:bg-[#181B22] dark:text-[#A1A1AA]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          {/* Toggle Ambient Music */}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicEnabled}
            className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
              musicEnabled
                ? 'border-[#D4AF37]/45 bg-[#D4AF37]/12 text-[#82661E] dark:text-[#F3D37A]'
                : 'border-black/10 bg-[#F7F5F0] text-[#645E54] dark:border-white/10 dark:bg-[#181B22] dark:text-[#A1A1AA]'
            }`}
          >
            <Music className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{musicEnabled ? 'Music On' : 'Music Off'}</span>
          </button>

          {/* Toggle Dark / Light Mode */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-black/10 bg-[#F7F5F0] px-3.5 py-2 text-xs font-semibold text-[#171512] transition-colors hover:border-[#D4AF37]/50 focus-visible:outline-2 focus-visible:outline-[#D4AF37] dark:border-white/10 dark:bg-[#181B22] dark:text-[#F6F4EF]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 shrink-0 text-[#F3D37A]" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 shrink-0 text-[#9A7B2C]" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
