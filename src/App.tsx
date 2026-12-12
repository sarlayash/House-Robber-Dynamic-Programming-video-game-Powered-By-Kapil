import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Coins,
  HelpCircle,
  LogOut,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { CertificateView } from './components/CertificateView';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { HouseCard } from './components/HouseCard';
import { LevelCompleteModal } from './components/LevelCompleteModal';
import { LevelMapView } from './components/LevelMapView';
import { LoginScreen } from './components/LoginScreen';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { RobberSprite } from './components/RobberSprite';
import { GAME_LEVELS, TOTAL_POSSIBLE_XP, solveHouseRobber } from './data/levels';
import { AppView, LearnerProfile, ThemeMode } from './types/game';
import { soundFX } from './utils/sound';

const STORAGE_KEY = 'heistdp_app_storage_v1';

interface StoredAppState {
  activeLearnerName: string | null;
  profiles: Record<string, LearnerProfile>;
  theme: ThemeMode;
  soundEnabled: boolean;
}

function formatRealDateTime(date: Date): string {
  const datePart = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  }).format(date);
  const timePart = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }).format(date);
  return `${datePart} · ${timePart}`;
}

function createFreshProfile(name: string): LearnerProfile {
  return {
    name,
    completedLevels: {},
    currentLevelId: 1,
    totalXp: 0,
    createdAtIso: new Date().toISOString()
  };
}

function loadInitialState(): StoredAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredAppState>;
      return {
        activeLearnerName: parsed.activeLearnerName ?? null,
        profiles: parsed.profiles ?? {},
        theme: parsed.theme === 'light' ? 'light' : 'dark',
        soundEnabled: parsed.soundEnabled !== false
      };
    }
  } catch {
    // Fallback cleanly if storage is unavailable
  }
  return {
    activeLearnerName: null,
    profiles: {},
    theme: 'dark',
    soundEnabled: true
  };
}

export default function App() {
  const [appState, setAppState] = useState<StoredAppState>(loadInitialState);
  const [view, setView] = useState<AppView>('play');
  const [now, setNow] = useState<Date>(() => new Date());

  // Street play interaction state
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [lastVisitedIndex, setLastVisitedIndex] = useState<number | null>(null);
  const [justLootedIndex, setJustLootedIndex] = useState<number | null>(null);
  const [shakingHouseIndex, setShakingHouseIndex] = useState<number | null>(null);
  const [hintedIndex, setHintedIndex] = useState<number | null>(null);
  const [streetAlert, setStreetAlert] = useState<{
    type: 'alarm' | 'suboptimal' | 'hint' | 'reset';
    message: string;
  } | null>(null);

  // Modals & Confetti
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [winModalData, setWinModalData] = useState<{
    levelId: number;
    playerLoot: number;
    xpEarnedThisRun: number;
  } | null>(null);
  const [confirmingProfileReset, setConfirmingProfileReset] = useState(false);

  // Real-time ticking clock
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Sync Tailwind .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (appState.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [appState.theme]);

  // Sync sound engine state
  useEffect(() => {
    soundFX.setEnabled(appState.soundEnabled);
  }, [appState.soundEnabled]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch {
      // Ignore quota errors
    }
  }, [appState]);

  const formattedNow = useMemo(() => formatRealDateTime(now), [now]);

  const activeProfile: LearnerProfile | null = useMemo(() => {
    if (!appState.activeLearnerName) return null;
    return (
      appState.profiles[appState.activeLearnerName] ??
      createFreshProfile(appState.activeLearnerName)
    );
  }, [appState.activeLearnerName, appState.profiles]);

  const currentLevel = useMemo(() => {
    const id = activeProfile?.currentLevelId ?? 1;
    return GAME_LEVELS.find((lvl) => lvl.id === id) ?? GAME_LEVELS[0];
  }, [activeProfile?.currentLevelId]);

  const dpSolution = useMemo(() => solveHouseRobber(currentLevel.houses), [currentLevel]);

  const currentLoot = useMemo(() => {
    return selectedIndices.reduce((sum, idx) => sum + (currentLevel.houses[idx] ?? 0), 0);
  }, [selectedIndices, currentLevel]);

  const resetStreetPlay = () => {
    setSelectedIndices([]);
    setLastVisitedIndex(null);
    setJustLootedIndex(null);
    setShakingHouseIndex(null);
    setHintedIndex(null);
    setStreetAlert(null);
  };

  const handleLogin = (name: string) => {
    soundFX.playStep();
    setAppState((prev) => {
      const existing = prev.profiles[name];
      return {
        ...prev,
        activeLearnerName: name,
        profiles: {
          ...prev.profiles,
          [name]: existing ?? createFreshProfile(name)
        }
      };
    });
    setView('play');
    resetStreetPlay();
  };

  const handleLogOff = () => {
    soundFX.playUnloot();
    setWinModalData(null);
    setConfirmingProfileReset(false);
    resetStreetPlay();
    setAppState((prev) => ({
      ...prev,
      activeLearnerName: null
    }));
  };

  const handleResetProfile = () => {
    if (!activeProfile) return;
    soundFX.playUnloot();
    const fresh = createFreshProfile(activeProfile.name);
    setAppState((prev) => ({
      ...prev,
      profiles: {
        ...prev.profiles,
        [activeProfile.name]: fresh
      }
    }));
    setWinModalData(null);
    setConfirmingProfileReset(false);
    setView('play');
    resetStreetPlay();
    setStreetAlert({
      type: 'reset',
      message: 'Profile reset complete. All levels and XP returned to Level 1 · 0 XP.'
    });
  };

  const handleToggleTheme = () => {
    setAppState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark'
    }));
  };

  const handleToggleSound = () => {
    setAppState((prev) => {
      const next = !prev.soundEnabled;
      soundFX.setEnabled(next);
      if (next) soundFX.playStep();
      return { ...prev, soundEnabled: next };
    });
  };

  const handleHouseClick = (index: number) => {
    setStreetAlert(null);

    // Clicking an already looted house puts the loot back
    if (selectedIndices.includes(index)) {
      soundFX.playUnloot();
      setSelectedIndices((prev) => prev.filter((i) => i !== index));
      setLastVisitedIndex(index);
      return;
    }

    // Check adjacency security alarm constraint
    const conflictingNeighbor = selectedIndices.find((picked) => Math.abs(picked - index) === 1);
    if (conflictingNeighbor !== undefined) {
      soundFX.playAlarmBlocked();
      setShakingHouseIndex(index);
      window.setTimeout(() => setShakingHouseIndex(null), 400);
      setStreetAlert({
        type: 'alarm',
        message: `Security alarm blocked! House ${index + 1} is adjacent to looted House ${
          conflictingNeighbor + 1
        }. Choose a non-adjacent house.`
      });
      return;
    }

    // Valid loot!
    const val = currentLevel.houses[index];
    const tier = val >= 12 ? 'gold' : val >= 6 ? 'cash' : 'coins';
    soundFX.playCoinLoot(tier);
    setSelectedIndices((prev) => [...prev, index].sort((a, b) => a - b));
    setLastVisitedIndex(index);
    setJustLootedIndex(index);
    if (hintedIndex === index) {
      setHintedIndex(null);
    }
    window.setTimeout(() => {
      setJustLootedIndex((curr) => (curr === index ? null : curr));
    }, 850);
  };

  const handleHint = () => {
    soundFX.playStep();
    const unpickedOptimal = dpSolution.optimalIndices.find(
      (idx) =>
        !selectedIndices.includes(idx) &&
        !selectedIndices.some((picked) => Math.abs(picked - idx) === 1)
    );

    if (unpickedOptimal !== undefined) {
      setHintedIndex(unpickedOptimal);
      setStreetAlert({
        type: 'hint',
        message: `Tactical Hint: Consider House ${unpickedOptimal + 1} ($${
          currentLevel.houses[unpickedOptimal]
        }) — ${currentLevel.streetHint}`
      });
      return;
    }

    // If an optimal house is blocked by an adjacent suboptimal pick, point out which house to undo
    const blockedOptimal = dpSolution.optimalIndices.find((idx) => !selectedIndices.includes(idx));
    if (blockedOptimal !== undefined) {
      const blocker = selectedIndices.find((picked) => Math.abs(picked - blockedOptimal) === 1);
      if (blocker !== undefined) {
        setHintedIndex(blockedOptimal);
        setStreetAlert({
          type: 'hint',
          message: `Tactical Hint: House ${blocker + 1} ($${
            currentLevel.houses[blocker]
          }) is blocking optimal House ${blockedOptimal + 1} ($${
            currentLevel.houses[blockedOptimal]
          }). Click House ${blocker + 1} to put its loot back.`
        });
        return;
      }
    }

    setStreetAlert({
      type: 'hint',
      message: currentLevel.streetHint
    });
  };

  const handleCommitHeist = () => {
    if (!activeProfile) return;

    if (selectedIndices.length === 0) {
      soundFX.playAlarmBlocked();
      setStreetAlert({
        type: 'suboptimal',
        message: 'Your loot bag is empty! Click houses on the street to collect coins, cash, or gold first.'
      });
      return;
    }

    if (currentLoot < dpSolution.maxLoot) {
      soundFX.playSuboptimal();
      setStreetAlert({
        type: 'suboptimal',
        message: `You escaped cleanly with $${currentLoot}, but this street has a higher maximum loot of $${dpSolution.maxLoot}! Adjust your houses or use Hint to reach optimal DP loot.`
      });
      return;
    }

    // Exact DP Maximum achieved!
    soundFX.playLevelWin();
    setConfettiTrigger((c) => c + 1);

    const alreadyCompleted = Boolean(activeProfile.completedLevels[currentLevel.id]);
    const xpEarnedThisRun = alreadyCompleted ? 0 : currentLevel.xpReward;
    const completedAtFormatted = formatRealDateTime(new Date());

    setAppState((prev) => {
      const profile = prev.profiles[activeProfile.name] ?? activeProfile;
      const updatedCompleted = {
        ...profile.completedLevels,
        [currentLevel.id]: {
          levelId: currentLevel.id,
          bestLoot: currentLoot,
          xpEarned: currentLevel.xpReward,
          completedAtIso: new Date().toISOString(),
          completedAtFormatted,
          selectedIndices
        }
      };
      const newTotalXp = Object.values(updatedCompleted).reduce((acc, item) => acc + item.xpEarned, 0);

      return {
        ...prev,
        profiles: {
          ...prev.profiles,
          [activeProfile.name]: {
            ...profile,
            completedLevels: updatedCompleted,
            totalXp: newTotalXp
          }
        }
      };
    });

    setWinModalData({
      levelId: currentLevel.id,
      playerLoot: currentLoot,
      xpEarnedThisRun
    });
  };

  const handleJumpToLevel = (levelId: number) => {
    if (!activeProfile) return;
    soundFX.playStep();
    setAppState((prev) => ({
      ...prev,
      profiles: {
        ...prev.profiles,
        [activeProfile.name]: {
          ...(prev.profiles[activeProfile.name] ?? activeProfile),
          currentLevelId: levelId
        }
      }
    }));
    setWinModalData(null);
    setView('play');
    resetStreetPlay();
  };

  if (!activeProfile) {
    return (
      <LoginScreen
        savedProfiles={Object.keys(appState.profiles)}
        theme={appState.theme}
        soundEnabled={appState.soundEnabled}
        formattedNow={formattedNow}
        onToggleTheme={handleToggleTheme}
        onToggleSound={handleToggleSound}
        onLogin={handleLogin}
      />
    );
  }

  const completedCount = Object.keys(activeProfile.completedLevels).length;
  const highestCompleted = Math.max(0, ...Object.keys(activeProfile.completedLevels).map(Number));
  const isCurrentLevelSolved = Boolean(activeProfile.completedLevels[currentLevel.id]);

  return (
    <div className="flex min-h-[100dvh] flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <ConfettiCanvas trigger={confettiTrigger} />
      <OfflineIndicator />

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:gap-8 sm:px-6 sm:py-4">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setView('play')}
            className="whitespace-nowrap shrink-0 font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-xl"
          >
            HeistDP
          </button>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav className="flex items-center gap-3 text-xs font-medium sm:gap-6 sm:text-sm" aria-label="Main navigation">
            <button
              type="button"
              onClick={() => setView('play')}
              className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
                view === 'play'
                  ? 'border-amber-600 text-slate-900 dark:border-amber-400 dark:text-slate-50'
                  : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Play Street
            </button>
            <button
              type="button"
              onClick={() => setView('levels')}
              className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
                view === 'levels'
                  ? 'border-amber-600 text-slate-900 dark:border-amber-400 dark:text-slate-50'
                  : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              5 Levels
            </button>
            <button
              type="button"
              onClick={() => setView('certificate')}
              className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
                view === 'certificate'
                  ? 'border-amber-600 text-slate-900 dark:border-amber-400 dark:text-slate-50'
                  : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Certificate
            </button>
          </nav>

          {/* Zone 3: Primary Action (Log Off) */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleLogOff}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 sm:px-3.5 sm:py-2"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Log Off</span>
            </button>
          </div>
        </div>
      </header>

      {/* Workspace HUD & Live Telemetry Strip */}
      <div className="border-b border-slate-200 bg-slate-100/80 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:gap-4 sm:px-6">
          {/* Learner Profile, Level, XP & Real Date/Time */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-slate-600 dark:text-slate-300 sm:gap-x-3">
            <span className="font-semibold text-slate-900 dark:text-slate-100">{activeProfile.name}</span>
            <span aria-hidden="true">·</span>
            <span>
              Levels:{' '}
              <strong className="font-mono-num text-slate-900 dark:text-slate-100">
                {completedCount}/{GAME_LEVELS.length}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              XP:{' '}
              <strong className="font-mono-num text-amber-700 dark:text-amber-400">
                {activeProfile.totalXp} / {TOTAL_POSSIBLE_XP}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num text-slate-600 dark:text-slate-400">{formattedNow}</span>
          </div>

          {/* Utility Controls: Install App, Sound, Theme, Reset Profile */}
          <div className="flex flex-wrap items-center gap-2">
            <PWAInstallButton />

            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={appState.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {appState.soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{appState.soundEnabled ? 'Sound On' : 'Muted'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={appState.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {appState.theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">{appState.theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
            </button>

            {confirmingProfileReset ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleResetProfile}
                  className="min-h-[38px] whitespace-nowrap rounded-lg bg-rose-600 px-2.5 py-1.5 font-semibold text-white transition-colors hover:bg-rose-700"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingProfileReset(false)}
                  className="min-h-[38px] whitespace-nowrap rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingProfileReset(true)}
                className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-rose-700 transition-colors hover:border-rose-300 hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-800 dark:text-rose-400 dark:hover:bg-rose-950/40"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Profile</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-8 sm:px-6 sm:pb-10">
        {view === 'levels' && (
          <LevelMapView profile={activeProfile} onSelectLevel={handleJumpToLevel} />
        )}

        {view === 'certificate' && (
          <CertificateView
            profile={activeProfile}
            formattedNow={formattedNow}
            onBackToPlay={() => setView('play')}
          />
        )}

        {view === 'play' && (
          <div className="flex flex-1 flex-col pt-6">
            {/* Level Switcher & Context Header */}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-amber-700 dark:text-amber-400">
                    Level {currentLevel.id} of {GAME_LEVELS.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentLevel.neighborhood}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentLevel.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">Reward: +{currentLevel.xpReward} XP</span>
                </div>
                <h1 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 sm:text-3xl">
                  {currentLevel.name}
                </h1>
              </div>

              {/* Quick Level Selector Segmented Control */}
              <div
                className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"
                role="tablist"
                aria-label="Select game level"
              >
                {GAME_LEVELS.map((lvl) => {
                  const unlocked = lvl.id <= highestCompleted + 1 || lvl.id === 1;
                  const solved = Boolean(activeProfile.completedLevels[lvl.id]);
                  const active = lvl.id === currentLevel.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      disabled={!unlocked}
                      onClick={() => handleJumpToLevel(lvl.id)}
                      className={`whitespace-nowrap rounded-lg px-3 py-1.5 font-mono-num text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950'
                          : solved
                            ? 'text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40'
                            : unlocked
                              ? 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                              : 'cursor-not-allowed text-slate-400 opacity-50 dark:text-slate-600'
                      }`}
                    >
                      L{lvl.id}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Visual Street Game Arena */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-sky-100 via-sky-50 to-stone-200 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
              {/* Atmospheric Sky & Rule Banner */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 bg-white/60 px-5 py-3 text-xs backdrop-blur-xs dark:border-slate-800/80 dark:bg-slate-950/40">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Click houses to loot coins, cash & gold bars. Adjacent houses trigger police alarms.
                </span>
                <span className="font-mono-num text-slate-600 dark:text-slate-400">
                  {currentLevel.houses.length} Houses · {isCurrentLevelSolved ? 'Level Mastered' : 'Find Maximum Loot'}
                </span>
              </div>

              {/* Houses & Security Lasers Row */}
              <div className="relative px-4 pb-2 pt-8 sm:px-8">
                {/* Decorative Celestial Sky Cue (Sun in Light, Moon & Stars in Dark) */}
                <div className="pointer-events-none absolute right-6 top-3 opacity-80" aria-hidden="true">
                  {appState.theme === 'dark' ? (
                    <div className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-200/70" />
                      <span className="h-1 w-1 rounded-full bg-slate-300/60" />
                      <div className="h-6 w-6 rounded-full bg-amber-100 shadow-[0_0_18px_rgba(253,230,138,0.45)]" />
                    </div>
                  ) : (
                    <div className="h-7 w-7 rounded-full bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.5)]" />
                  )}
                </div>

                {/* Mobile & Tablet Zero-Crop Grid (< 1024px) */}
                <div className="grid grid-cols-2 gap-2.5 pb-3 sm:grid-cols-3 md:grid-cols-4 lg:hidden">
                  {currentLevel.houses.map((amount, idx) => {
                    const isRobbed = selectedIndices.includes(idx);
                    const isAdjacentLocked =
                      !isRobbed &&
                      selectedIndices.some((picked) => Math.abs(picked - idx) === 1);

                    return (
                      <div key={`mobile-${currentLevel.id}-${idx}`} className="flex justify-center">
                        <HouseCard
                          index={idx}
                          amount={amount}
                          isRobbed={isRobbed}
                          isAdjacentLocked={isAdjacentLocked}
                          isAlarmShaking={shakingHouseIndex === idx}
                          isHinted={hintedIndex === idx}
                          justLooted={justLootedIndex === idx}
                          isRobberHere={lastVisitedIndex === idx}
                          onSelect={handleHouseClick}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Desktop Panoramic Street Row (>= 1024px) */}
                <div className="hidden lg:block">
                  <div
                    className="grid items-end gap-2"
                    style={{
                      gridTemplateColumns: `repeat(${currentLevel.houses.length}, minmax(0, 1fr))`
                    }}
                  >
                    {currentLevel.houses.map((amount, idx) => {
                      const isRobbed = selectedIndices.includes(idx);
                      const isAdjacentLocked =
                        !isRobbed &&
                        selectedIndices.some((picked) => Math.abs(picked - idx) === 1);

                      return (
                        <HouseCard
                          key={`desktop-${currentLevel.id}-${idx}`}
                          index={idx}
                          amount={amount}
                          isRobbed={isRobbed}
                          isAdjacentLocked={isAdjacentLocked}
                          isAlarmShaking={shakingHouseIndex === idx}
                          isHinted={hintedIndex === idx}
                          justLooted={justLootedIndex === idx}
                          onSelect={handleHouseClick}
                        />
                      );
                    })}
                  </div>

                  <RobberSprite
                    currentLoot={currentLoot}
                    houseCount={currentLevel.houses.length}
                    activeHouseIndex={lastVisitedIndex}
                  />
                </div>
              </div>

              {/* Paved Road Surface */}
              <div className="border-t-4 border-stone-400 bg-slate-700 px-6 py-2.5 dark:border-slate-700 dark:bg-slate-950">
                <div className="mx-auto flex items-center justify-between gap-4">
                  <div className="hidden h-1 flex-1 border-b-2 border-dashed border-amber-300/60 sm:block" />
                  <span className="font-mono-num text-[11px] font-medium text-slate-200">
                    SELECTED ROUTE:{' '}
                    {selectedIndices.length > 0
                      ? selectedIndices.map((i) => `H${i + 1}($${currentLevel.houses[i]})`).join(' + ')
                      : 'None yet'}
                  </span>
                  <div className="hidden h-1 flex-1 border-b-2 border-dashed border-amber-300/60 sm:block" />
                </div>
              </div>
            </div>

            {/* Inline Street Feedback Banner (Alarm / Suboptimal / Hint) */}
            {streetAlert && (
              <div
                role="status"
                className={`mt-4 flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
                  streetAlert.type === 'alarm'
                    ? 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200'
                    : streetAlert.type === 'suboptimal'
                      ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                      : 'border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="leading-snug">{streetAlert.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStreetAlert(null)}
                  aria-label="Dismiss notice"
                  className="rounded p-1 opacity-70 transition-opacity hover:opacity-100"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Heist Bag & Control Deck */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Loot in Bag</div>
                  <div className="mt-0.5 flex items-center gap-1.5 font-mono-num text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                    <Coins className="h-5 w-5" aria-hidden="true" />
                    <span>${currentLoot}</span>
                  </div>
                </div>

                <div className="h-9 w-px bg-slate-200 dark:bg-slate-800" aria-hidden="true" />

                <div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Houses Robbed</div>
                  <div className="mt-0.5 font-mono-num text-lg font-bold text-slate-900 dark:text-slate-100">
                    {selectedIndices.length} / {currentLevel.houses.length}
                  </div>
                </div>

                <div className="hidden h-9 w-px bg-slate-200 dark:bg-slate-800 sm:block" aria-hidden="true" />

                <div className="hidden sm:block">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Alarm Status</div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Clear</span>
                  </div>
                </div>
              </div>

              <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playUnloot();
                    resetStreetPlay();
                  }}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:flex-initial"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Reset Street
                </button>

                <button
                  type="button"
                  onClick={handleHint}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:flex-initial"
                >
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  Hint
                </button>

                {isCurrentLevelSolved && currentLevel.id < GAME_LEVELS.length && (
                  <button
                    type="button"
                    onClick={() => handleJumpToLevel(currentLevel.id + 1)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-500/50 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 active:scale-[0.98] dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/50 sm:flex-initial"
                  >
                    Next Level
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCommitHeist}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 sm:w-auto"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Commit Heist
                </button>
              </div>
            </div>

            {/* Banner if all 5 levels are already conquered */}
            {completedCount === GAME_LEVELS.length && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-500/40 bg-emerald-50 px-5 py-4 dark:bg-emerald-950/30">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <div>
                    <div className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                      All 5 Levels Mastered · {activeProfile.totalXp} XP Earned
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Your verified PNG Placement Readiness Certificate is ready for download.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setView('certificate')}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <Award className="h-4 w-4" aria-hidden="true" />
                  Open PNG Certificate
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Level Complete Modal with DP Trace & Placement Insights */}
      {winModalData && (
        <LevelCompleteModal
          level={currentLevel}
          dpSolution={dpSolution}
          playerLoot={winModalData.playerLoot}
          xpEarnedThisRun={winModalData.xpEarnedThisRun}
          totalXp={activeProfile.totalXp}
          isFinalLevel={currentLevel.id === GAME_LEVELS.length}
          onNextLevel={() => handleJumpToLevel(Math.min(GAME_LEVELS.length, currentLevel.id + 1))}
          onOpenCertificate={() => {
            setWinModalData(null);
            setView('certificate');
          }}
          onReplay={() => {
            setWinModalData(null);
            resetStreetPlay();
          }}
          onClose={() => setWinModalData(null)}
        />
      )}

      {/* Clean Persistent Footer with Powered By Kapil Branding */}
      <footer className="pb-safe border-t border-slate-200 bg-white pt-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-slate-600 dark:text-slate-400 sm:px-6">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Powered By Kapil</span>
          <span className="font-mono-num">
            HeistDP · {completedCount}/5 Levels · {formattedNow}
          </span>
        </div>
      </footer>
    </div>
  );
}
