import { useEffect, useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuide]);

  // Hide when already running inside installed standalone mobile/desktop app
  if (isInstalled) {
    return null;
  }

  const handleTrigger = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) return;
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleTrigger}
        className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-500/50 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 active:scale-[0.98] dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-300 dark:hover:bg-amber-900/50"
      >
        {isInstallable ? (
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
        <span>{isInstallable ? 'Install App' : isIOS ? 'Install on iOS' : 'Mobile App'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/65 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div className="relative w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 pb-8 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:rounded-2xl sm:pb-6">
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700 sm:hidden" />

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              aria-label="Close mobile install guide"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <WifiOff className="h-4 w-4" aria-hidden="true" />
              <span>Offline-Playable Mobile App</span>
            </div>

            <h3
              id="pwa-guide-title"
              className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-slate-50"
            >
              Install HeistDP on Your Phone
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Add HeistDP to your home screen to launch full-screen like a native app and play all 5 levels offline
              without internet.
            </p>

            <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950">
              {isIOS ? (
                <ol className="list-inside list-decimal space-y-2 text-slate-700 dark:text-slate-300">
                  <li>
                    Tap the <strong>Share</strong> button in Safari&apos;s toolbar.
                  </li>
                  <li>
                    Scroll down and tap <strong>Add to Home Screen</strong>.
                  </li>
                  <li>
                    Tap <strong>Add</strong> — launch HeistDP from your home screen anytime, even offline.
                  </li>
                </ol>
              ) : (
                <ol className="list-inside list-decimal space-y-2 text-slate-700 dark:text-slate-300">
                  <li>
                    <strong>Android (Chrome / Edge):</strong> Tap the browser menu (<strong>⋮</strong>) and choose{' '}
                    <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                  </li>
                  <li>
                    <strong>iPhone / iPad (Safari):</strong> Tap <strong>Share</strong> then{' '}
                    <strong>Add to Home Screen</strong>.
                  </li>
                  <li>
                    <strong>Desktop:</strong> Click the install icon in your address bar to save as a standalone app.
                  </li>
                </ol>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
}
