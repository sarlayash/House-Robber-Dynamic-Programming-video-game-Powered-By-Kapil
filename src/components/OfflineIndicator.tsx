import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto flex max-w-sm items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-amber-300 shadow-xl sm:left-auto sm:right-4"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
      <span>Offline Mode · Playing locally with cached data</span>
    </div>
  );
}
