import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AchievementToast,
  ToastNotice,
} from './components/AchievementToast';
import { AchievementsSection } from './components/AchievementsSection';
import { CompletionHistory } from './components/CompletionHistory';
import { CompletionModal } from './components/CompletionModal';
import { ConfirmDialog } from './components/ConfirmDialog';
import { DailyMotivationCard } from './components/DailyMotivationCard';
import { GoldenParticlesCanvas } from './components/GoldenParticlesCanvas';
import { HeaderBar } from './components/HeaderBar';
import { MainWishlistCard } from './components/MainWishlistCard';
import { WelcomeBar } from './components/WelcomeBar';
import { WishlistTimeline } from './components/WishlistTimeline';
import {
  ACHIEVEMENTS,
  DAILY_MOTIVATIONS,
  STORAGE_KEY,
} from './data/wishlistData';
import {
  AchievementId,
  HistoryEntry,
  WISHLIST_GOAL_TEXT,
  WishlistPersistedState,
} from './types/wishlist';
import { audioEngine } from './utils/audio';

function getDayOfYearIndex(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay) % DAILY_MOTIVATIONS.length;
}

function getDefaultState(): WishlistPersistedState {
  return {
    progress: 0,
    userName: 'Achiever',
    soundEnabled: true,
    musicEnabled: false,
    theme: 'dark',
    unlockedAchievements: {},
    history: [],
    completionCount: 0,
    motivationIndex: getDayOfYearIndex(),
    lastUpdated: null,
  };
}

function loadInitialState(): WishlistPersistedState {
  const fallback = getDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<WishlistPersistedState>;
    return {
      progress:
        typeof parsed.progress === 'number'
          ? Math.max(0, Math.min(100, Math.round(parsed.progress)))
          : fallback.progress,
      userName:
        typeof parsed.userName === 'string' && parsed.userName.trim()
          ? parsed.userName.trim().slice(0, 28)
          : fallback.userName,
      soundEnabled:
        typeof parsed.soundEnabled === 'boolean'
          ? parsed.soundEnabled
          : fallback.soundEnabled,
      musicEnabled: false, // Require explicit user click per browser autoplay policy
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      unlockedAchievements:
        parsed.unlockedAchievements &&
        typeof parsed.unlockedAchievements === 'object'
          ? parsed.unlockedAchievements
          : {},
      history: Array.isArray(parsed.history) ? parsed.history : [],
      completionCount:
        typeof parsed.completionCount === 'number'
          ? Math.max(0, parsed.completionCount)
          : 0,
      motivationIndex:
        typeof parsed.motivationIndex === 'number'
          ? parsed.motivationIndex
          : fallback.motivationIndex,
      lastUpdated:
        typeof parsed.lastUpdated === 'string' ? parsed.lastUpdated : null,
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [state, setState] = useState<WishlistPersistedState>(loadInitialState);
  const [celebrationSignal, setCelebrationSignal] = useState(0);
  const [milestoneSignal, setMilestoneSignal] = useState(0);
  const [celebratingCard, setCelebratingCard] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [confirmClearHistoryOpen, setConfirmClearHistoryOpen] = useState(false);
  const [toastNotice, setToastNotice] = useState<ToastNotice | null>(null);

  const trackerRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const cardTimerRef = useRef<number | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Sync theme to document root
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  // Persist to localStorage automatically
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Cleanup ambient music & timers on unmount
  useEffect(() => {
    return () => {
      audioEngine.stopAmbientMusic();
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (cardTimerRef.current) clearTimeout(cardTimerRef.current);
    };
  }, []);

  const showToast = useCallback((title: string, message: string) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastNotice({
      id: `${Date.now()}-${Math.random()}`,
      title,
      message,
    });
    toastTimerRef.current = window.setTimeout(() => {
      setToastNotice(null);
    }, 4500);
  }, []);

  const triggerCardPulse = useCallback(() => {
    if (cardTimerRef.current) {
      clearTimeout(cardTimerRef.current);
    }
    setCelebratingCard(true);
    cardTimerRef.current = window.setTimeout(() => {
      setCelebratingCard(false);
    }, 700);
  }, []);

  const triggerCelebration = useCallback(
    (openModal: boolean) => {
      setCelebrationSignal((prev) => prev + 1);
      triggerCardPulse();
      audioEngine.playCompletionFanfare(stateRef.current.soundEnabled);
      if (openModal) {
        setShowCompletionModal(true);
      }
    },
    [triggerCardPulse]
  );

  const handleUpdateProgress = useCallback(
    (rawNextPercent: number, customNote?: string) => {
      const prev = stateRef.current;
      const nextPercent = Math.max(0, Math.min(100, Math.round(rawNextPercent)));
      const nowIso = new Date().toISOString();

      if (nextPercent === prev.progress && nextPercent !== 100) {
        return;
      }

      const nextUnlocked: Partial<Record<AchievementId, string>> = {
        ...prev.unlockedAchievements,
      };
      const newlyUnlockedTitles: string[] = [];

      for (const ach of ACHIEVEMENTS) {
        if (nextPercent >= ach.threshold && !nextUnlocked[ach.id]) {
          nextUnlocked[ach.id] = nowIso;
          newlyUnlockedTitles.push(ach.title);
        }
      }

      const isNowCompleted = nextPercent >= 100 && prev.progress < 100;

      const entryType: HistoryEntry['type'] =
        nextPercent >= 100
          ? 'completed'
          : newlyUnlockedTitles.length > 0
            ? 'milestone'
            : prev.progress === 0 && nextPercent > 0
              ? 'started'
              : 'progress';

      const summary =
        nextPercent >= 100
          ? `Completed ${WISHLIST_GOAL_TEXT}`
          : customNote || `Progress updated to ${nextPercent}%`;

      const newEntry: HistoryEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        type: entryType,
        percent: nextPercent,
        summary,
        timestamp: nowIso,
      };

      setState((curr) => ({
        ...curr,
        progress: nextPercent,
        unlockedAchievements: nextUnlocked,
        completionCount: isNowCompleted
          ? curr.completionCount + 1
          : curr.completionCount,
        lastUpdated: nowIso,
        history: [newEntry, ...curr.history].slice(0, 40),
      }));

      // Side effects triggered deterministically
      if (nextPercent >= 100) {
        triggerCelebration(true);
        showToast(
          'Wishlist Completed!',
          `100% achieved — ${WISHLIST_GOAL_TEXT}`
        );
      } else if (newlyUnlockedTitles.length > 0) {
        setMilestoneSignal((sig) => sig + 1);
        audioEngine.playAchievementChime(prev.soundEnabled);
        const latestTitle = newlyUnlockedTitles[newlyUnlockedTitles.length - 1];
        showToast(
          `Achievement: ${latestTitle}`,
          `Milestone reached at ${nextPercent}% for ${WISHLIST_GOAL_TEXT}`
        );
      } else {
        audioEngine.playProgressChime(nextPercent, prev.soundEnabled);
      }
    },
    [showToast, triggerCelebration]
  );

  const handleMarkCompleted = useCallback(() => {
    handleUpdateProgress(100, `Marked ${WISHLIST_GOAL_TEXT} as Completed`);
  }, [handleUpdateProgress]);

  const handleConfirmReset = useCallback(() => {
    const nowIso = new Date().toISOString();
    setConfirmResetOpen(false);
    setShowCompletionModal(false);
    audioEngine.playTap(state.soundEnabled);

    setState((prev) => {
      const resetEntry: HistoryEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        type: 'reset',
        percent: 0,
        summary: `Progress reset to 0%`,
        timestamp: nowIso,
      };
      return {
        ...prev,
        progress: 0,
        lastUpdated: nowIso,
        history: [resetEntry, ...prev.history].slice(0, 40),
      };
    });

    showToast('Progress Reset', `Tracker reset to 0% for ${WISHLIST_GOAL_TEXT}`);
  }, [showToast, state.soundEnabled]);

  const handleConfirmClearHistory = useCallback(() => {
    setConfirmClearHistoryOpen(false);
    audioEngine.playTap(state.soundEnabled);
    setState((prev) => ({
      ...prev,
      history: [],
    }));
  }, [state.soundEnabled]);

  const handleToggleSound = useCallback(() => {
    setState((prev) => {
      const next = !prev.soundEnabled;
      if (next) {
        audioEngine.playTap(true);
      }
      return { ...prev, soundEnabled: next };
    });
  }, []);

  const handleToggleMusic = useCallback(() => {
    setState((prev) => {
      const next = !prev.musicEnabled;
      if (next) {
        audioEngine.startAmbientMusic();
      } else {
        audioEngine.stopAmbientMusic();
      }
      return { ...prev, musicEnabled: next };
    });
  }, []);

  const handleToggleTheme = useCallback(() => {
    audioEngine.playTap(state.soundEnabled);
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, [state.soundEnabled]);

  const handleUpdateUserName = useCallback(
    (name: string) => {
      audioEngine.playTap(state.soundEnabled);
      setState((prev) => ({ ...prev, userName: name }));
    },
    [state.soundEnabled]
  );

  const handleNextMotivation = useCallback(() => {
    audioEngine.playTap(state.soundEnabled);
    setState((prev) => ({
      ...prev,
      motivationIndex: (prev.motivationIndex + 1) % DAILY_MOTIVATIONS.length,
    }));
  }, [state.soundEnabled]);

  const handleJumpToTracker = useCallback(() => {
    audioEngine.playTap(state.soundEnabled);
    trackerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [state.soundEnabled]);

  return (
    <div
      id="top"
      className="relative min-h-screen bg-[#F7F5F0] text-[#171512] transition-colors duration-300 dark:bg-[#0A0B0E] dark:text-[#F6F4EF]"
    >
      {/* Subtle Ambient Golden Background & Confetti Canvas */}
      <GoldenParticlesCanvas
        theme={state.theme}
        celebrationSignal={celebrationSignal}
        milestoneSignal={milestoneSignal}
      />

      {/* Top Navigation Bar */}
      <HeaderBar onJumpToTracker={handleJumpToTracker} />

      {/* Main Responsive Single-Column Priority Dashboard */}
      <main className="relative z-20 mx-auto max-w-6xl space-y-5 px-4 py-5 sm:space-y-6 sm:px-6 sm:py-8">
        <WelcomeBar
          userName={state.userName}
          onUpdateUserName={handleUpdateUserName}
          soundEnabled={state.soundEnabled}
          onToggleSound={handleToggleSound}
          musicEnabled={state.musicEnabled}
          onToggleMusic={handleToggleMusic}
          theme={state.theme}
          onToggleTheme={handleToggleTheme}
        />

        <MainWishlistCard
          progress={state.progress}
          completionCount={state.completionCount}
          lastUpdated={state.lastUpdated}
          celebratingCard={celebratingCard}
          onUpdateProgress={handleUpdateProgress}
          onMarkCompleted={handleMarkCompleted}
          onRequestReset={() => {
            audioEngine.playTap(state.soundEnabled);
            setConfirmResetOpen(true);
          }}
          onReplayCelebration={() => triggerCelebration(true)}
          trackerRef={trackerRef}
        />

        <DailyMotivationCard
          motivationIndex={state.motivationIndex}
          onNextMotivation={handleNextMotivation}
        />

        <AchievementsSection
          progress={state.progress}
          unlockedAchievements={state.unlockedAchievements}
          onJumpToThreshold={(threshold) =>
            handleUpdateProgress(
              threshold,
              `Updated to ${threshold}% milestone`
            )
          }
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          <WishlistTimeline
            progress={state.progress}
            onSelectStage={(percent) =>
              handleUpdateProgress(
                percent,
                `Selected timeline checkpoint (${percent}%)`
              )
            }
          />

          <CompletionHistory
            history={state.history}
            completionCount={state.completionCount}
            onStartTracking={() =>
              handleUpdateProgress(10, 'Logged initial +10% progress')
            }
            onRequestClearHistory={() => {
              audioEngine.playTap(state.soundEnabled);
              setConfirmClearHistoryOpen(true);
            }}
          />
        </div>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="relative z-20 border-t border-black/8 py-6 text-center text-xs text-[#645E54] dark:border-white/8 dark:text-[#A1A1AA]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <p className="font-semibold text-[#171512] dark:text-[#F3D37A]">
            {WISHLIST_GOAL_TEXT}
          </p>
          <a
            href="#top"
            className="transition-colors hover:text-[#171512] dark:hover:text-[#F6F4EF]"
          >
            Back to top
          </a>
        </div>
      </footer>

      {/* Notifications & Modals */}
      <AchievementToast
        notice={toastNotice}
        onDismiss={() => setToastNotice(null)}
      />

      <CompletionModal
        open={showCompletionModal}
        completionCount={state.completionCount}
        userName={state.userName}
        onReplayCelebration={() => triggerCelebration(true)}
        onClose={() => setShowCompletionModal(false)}
      />

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset Wishlist Progress?"
        description={`This will reset your current progress back to 0% for ${WISHLIST_GOAL_TEXT}. Your completion history count will remain saved.`}
        confirmLabel="Confirm Reset"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />

      <ConfirmDialog
        open={confirmClearHistoryOpen}
        title="Clear Activity History?"
        description={`This will clear the activity log entries for ${WISHLIST_GOAL_TEXT}.`}
        confirmLabel="Clear History"
        onConfirm={handleConfirmClearHistory}
        onCancel={() => setConfirmClearHistoryOpen(false)}
      />
    </div>
  );
}
