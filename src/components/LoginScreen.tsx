import { FormEvent, useState } from 'react';
import { ArrowRight, Award, Moon, ShieldCheck, Sun, Volume2, VolumeX } from 'lucide-react';
import { ThemeMode } from '../types/game';
import { OfflineIndicator } from './OfflineIndicator';
import { PWAInstallButton } from './PWAInstallButton';

interface LoginScreenProps {
  savedProfiles: string[];
  theme: ThemeMode;
  soundEnabled: boolean;
  formattedNow: string;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onLogin: (name: string) => void;
}

export function LoginScreen({
  savedProfiles,
  theme,
  soundEnabled,
  formattedNow,
  onToggleTheme,
  onToggleSound,
  onLogin
}: LoginScreenProps) {
  const [nameInput, setNameInput] = useState(savedProfiles[0] ?? '');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (trimmed.length < 2) {
      setError('Please enter your name (at least 2 characters) for your PNG certificate.');
      return;
    }
    setError('');
    onLogin(trimmed);
  };

  return (
    <div className="flex min-h-[100dvh] flex-col justify-between bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <OfflineIndicator />

      {/* Top Minimal Utility Row */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
        <div className="font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          HeistDP
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
          <span className="hidden font-mono-num text-xs text-slate-500 dark:text-slate-400 md:inline">
            {formattedNow}
          </span>
          <PWAInstallButton />
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute game sounds' : 'Enable game sounds'}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 sm:px-3"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Muted'}</span>
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 sm:px-3"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </header>

      {/* Main Entry Grid */}
      <main className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-6 sm:gap-10 sm:px-6 sm:py-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
            Interactive Dynamic Programming Game · 5 Levels · Placement Readiness
          </p>
          <h1 className="mt-3 max-w-xl font-display text-4xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-50 sm:text-5xl">
            Outsmart the Street Alarms. Master Dynamic Programming.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Steer your robber down visual UI/UX streets stacked with coins, cash bundles, and 24k gold bars. Rob
            houses for maximum loot without ever touching two adjacent homes—then inspect how Dynamic Programming
            unlocks placement-ready optimization.
          </p>

          <div className="mt-8 grid max-w-xl gap-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-800 sm:grid-cols-3">
            <div>
              <div className="font-display font-bold text-slate-900 dark:text-slate-100">5 Visual Streets</div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Progressive neighborhoods from 5 to 10 houses with rising XP rewards.
              </p>
            </div>
            <div>
              <div className="font-display font-bold text-slate-900 dark:text-slate-100">DP Placement Lab</div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Step-by-step recurrence trace and real interview takeaways after every win.
              </p>
            </div>
            <div>
              <div className="font-display font-bold text-slate-900 dark:text-slate-100">PNG Certificate</div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Downloadable verified credential stamped with your name and live timestamp.
              </p>
            </div>
          </div>
        </div>

        {/* Learner Sign-In Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <Award className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <span>Learner Sign-In</span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Your name appears on your completion progress and final downloadable PNG certificate.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="learner-name"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Learner Full Name
                </label>
                <input
                  id="learner-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="e.g., Aarav Sharma"
                  maxLength={48}
                  autoComplete="name"
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
                {error && <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.99] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
              >
                Start Heist Campaign
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {savedProfiles.length > 0 && (
              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Quick Resume Local Profile
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {savedProfiles.map((savedName) => (
                    <button
                      key={savedName}
                      type="button"
                      onClick={() => onLogin(savedName)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-amber-500 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-amber-400"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      {savedName}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer with Powered By Kapil Branding */}
      <footer className="border-t border-slate-200 bg-white/70 py-4 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-6 text-xs text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-900 dark:text-slate-100">Powered By Kapil</span>
          <span>House Robber · Dynamic Programming Placement Studio</span>
        </div>
      </footer>
    </div>
  );
}
