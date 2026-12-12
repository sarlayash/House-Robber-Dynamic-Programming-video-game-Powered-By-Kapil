import { Check, Lock, ShieldAlert } from 'lucide-react';
import { getLootTier } from '../data/levels';
import { LootTier } from '../types/game';

interface HouseCardProps {
  index: number;
  amount: number;
  isRobbed: boolean;
  isAdjacentLocked: boolean;
  isAlarmShaking: boolean;
  isHinted: boolean;
  justLooted: boolean;
  isRobberHere?: boolean;
  onSelect: (index: number) => void;
}

function LootIllustration({ tier, robbed }: { tier: LootTier; robbed: boolean }) {
  if (robbed) {
    return (
      <svg viewBox="0 0 64 40" className="h-9 w-14" aria-hidden="true">
        <rect
          x="10"
          y="6"
          width="44"
          height="28"
          rx="4"
          className="fill-emerald-950/20 stroke-emerald-600 dark:fill-emerald-900/40 dark:stroke-emerald-400"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <path
          d="M23 20 L29 26 L42 13"
          fill="none"
          className="stroke-emerald-600 dark:stroke-emerald-400"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (tier === 'gold') {
    // 24k Gold Bullion Bars + Diamond Spark
    return (
      <svg viewBox="0 0 64 40" className="h-9 w-14 drop-shadow-sm" aria-hidden="true">
        {/* Bottom gold bars */}
        <polygon points="8,34 14,23 32,23 28,34" fill="#D97706" stroke="#92400E" strokeWidth="1.2" />
        <polygon points="14,23 32,23 35,26 17,26" fill="#FCD34D" />
        <polygon points="30,34 36,23 54,23 50,34" fill="#B45309" stroke="#78350F" strokeWidth="1.2" />
        <polygon points="36,23 54,23 57,26 39,26" fill="#FDE68A" />
        {/* Top gold bar */}
        <polygon points="19,23 25,12 43,12 39,23" fill="#F59E0B" stroke="#92400E" strokeWidth="1.2" />
        <polygon points="25,12 43,12 46,15 28,15" fill="#FEF3C7" />
        {/* Gem accent */}
        <polygon points="50,8 55,13 50,18 45,13" fill="#38BDF8" stroke="#0284C7" strokeWidth="1" />
      </svg>
    );
  }

  if (tier === 'cash') {
    // Crisp Money Cash Stacks
    return (
      <svg viewBox="0 0 64 40" className="h-9 w-14 drop-shadow-sm" aria-hidden="true">
        {/* Lower stack */}
        <rect x="10" y="21" width="38" height="14" rx="2" fill="#15803D" stroke="#14532D" strokeWidth="1.2" />
        <rect x="10" y="18" width="38" height="14" rx="2" fill="#22C55E" stroke="#166534" strokeWidth="1.2" />
        <rect x="24" y="18" width="10" height="14" fill="#FEF08A" />
        {/* Upper tilted stack */}
        <g transform="rotate(-6 34 15)">
          <rect x="16" y="8" width="36" height="13" rx="2" fill="#4ADE80" stroke="#166534" strokeWidth="1.2" />
          <rect x="29" y="8" width="10" height="13" fill="#FEF9C3" />
          <circle cx="23" cy="14.5" r="2.2" fill="#15803D" />
          <circle cx="45" cy="14.5" r="2.2" fill="#15803D" />
        </g>
      </svg>
    );
  }

  // Gold Coins Stack
  return (
    <svg viewBox="0 0 64 40" className="h-9 w-14 drop-shadow-sm" aria-hidden="true">
      {/* Left short stack */}
      <ellipse cx="22" cy="31" rx="9" ry="3.5" fill="#B45309" />
      <ellipse cx="22" cy="27" rx="9" ry="3.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
      <ellipse cx="22" cy="23" rx="9" ry="3.5" fill="#FCD34D" stroke="#D97706" strokeWidth="1" />
      {/* Right taller stack */}
      <ellipse cx="41" cy="31" rx="9.5" ry="3.5" fill="#B45309" />
      <ellipse cx="41" cy="27" rx="9.5" ry="3.5" fill="#D97706" />
      <ellipse cx="41" cy="23" rx="9.5" ry="3.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
      <ellipse cx="41" cy="19" rx="9.5" ry="3.5" fill="#FBBF24" stroke="#B45309" strokeWidth="1" />
      <ellipse cx="41" cy="15" rx="9.5" ry="3.5" fill="#FDE68A" stroke="#D97706" strokeWidth="1" />
    </svg>
  );
}

export function HouseCard({
  index,
  amount,
  isRobbed,
  isAdjacentLocked,
  isAlarmShaking,
  isHinted,
  justLooted,
  isRobberHere = false,
  onSelect
}: HouseCardProps) {
  const tier = getLootTier(amount);

  const roofColorClass = isRobbed
    ? 'fill-emerald-700 dark:fill-emerald-600'
    : isAdjacentLocked
      ? 'fill-rose-800/80 dark:fill-rose-900/90'
      : tier === 'gold'
        ? 'fill-amber-700 dark:fill-amber-600'
        : tier === 'cash'
          ? 'fill-slate-700 dark:fill-slate-600'
          : 'fill-stone-600 dark:fill-slate-700';

  const wallColorClass = isRobbed
    ? 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-500'
    : isAdjacentLocked
      ? 'fill-rose-50/90 stroke-rose-400 dark:fill-rose-950/40 dark:stroke-rose-700'
      : 'fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600';

  const tierLabel = tier === 'gold' ? 'Gold' : tier === 'cash' ? 'Cash' : 'Coins';

  return (
    <div className={`relative flex w-full flex-col items-center select-none ${isAlarmShaking ? 'animate-alarm-shake' : ''}`}>
      {/* Floating +Loot Animation */}
      {justLooted && (
        <div
          aria-hidden="true"
          className="animate-float-loot pointer-events-none absolute -top-6 z-30 font-mono-num text-base font-bold text-emerald-600 dark:text-emerald-400"
        >
          +${amount}
        </div>
      )}

      {/* Interactive House Button */}
      <button
        type="button"
        onClick={() => onSelect(index)}
        aria-label={`House ${index + 1}, loot value $${amount} (${tierLabel}). ${
          isRobbed ? 'Looted. Click to undo.' : isAdjacentLocked ? 'Locked by adjacent house alarm.' : 'Click to rob.'
        }`}
        className={`group relative flex min-h-[44px] w-full max-w-[180px] flex-col items-center rounded-xl p-1.5 transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:p-2 ${
          isRobbed
            ? '-translate-y-0.5 bg-emerald-500/10 ring-2 ring-emerald-500 dark:bg-emerald-500/15'
            : isAdjacentLocked
              ? 'cursor-not-allowed bg-rose-500/5 opacity-85 ring-1 ring-rose-400/70 dark:ring-rose-700'
              : isHinted
                ? '-translate-y-0.5 bg-amber-500/10 ring-2 ring-amber-500 hover:-translate-y-1.5'
                : 'cursor-pointer hover:-translate-y-1'
        }`}
      >
        {/* Top House Identifier */}
        <div className="mb-1 flex w-full items-center justify-between px-1 text-xs font-medium text-slate-600 dark:text-slate-400">
          <span className="font-mono-num font-semibold">H{index + 1}</span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {isRobberHere ? 'Robber' : tierLabel}
          </span>
        </div>

        {/* Architectural House SVG */}
        <div className="relative w-full">
          <svg viewBox="0 0 140 124" className="h-auto w-full overflow-visible" aria-hidden="true">
            {/* Chimney */}
            <rect
              x="98"
              y="14"
              width="14"
              height="24"
              rx="1.5"
              className="fill-slate-500 dark:fill-slate-600"
            />
            {/* House Body */}
            <path
              d="M20 52 L120 52 L120 116 L20 116 Z"
              className={`${wallColorClass} transition-colors duration-200`}
              strokeWidth="2.5"
            />
            {/* Roof */}
            <path
              d="M8 54 L70 10 L132 54 L123 58 L70 19 L17 58 Z"
              className={`${roofColorClass} transition-colors duration-200`}
            />
            <polygon points="15,54 70,15 125,54" className={`${roofColorClass} opacity-90`} />
            {/* Attic round window */}
            <circle
              cx="70"
              cy="37"
              r="7.5"
              className={
                isRobbed
                  ? 'fill-slate-700 stroke-emerald-300'
                  : 'fill-amber-200 stroke-amber-900/40 dark:fill-amber-300 dark:stroke-amber-950'
              }
              strokeWidth="1.8"
            />
            {/* Vault / Main Window Frame */}
            <rect
              x="29"
              y="62"
              width="54"
              height="42"
              rx="4"
              className="fill-slate-100 stroke-slate-300 dark:fill-slate-900/90 dark:stroke-slate-700"
              strokeWidth="1.8"
            />
            {/* Front Door */}
            <rect
              x="91"
              y="69"
              width="21"
              height="47"
              rx="2.5"
              className={
                isRobbed
                  ? 'fill-slate-900 stroke-emerald-500'
                  : 'fill-amber-900/85 stroke-amber-950/60 dark:fill-amber-950 dark:stroke-amber-800'
              }
              strokeWidth="1.5"
            />
            <circle cx="96" cy="94" r="2" className="fill-amber-400" />
            {/* Porch Base */}
            <rect
              x="14"
              y="114"
              width="112"
              height="7"
              rx="2"
              className="fill-slate-300 dark:fill-slate-700"
            />

            {/* Red Security Laser Overlay if Adjacent Locked */}
            {isAdjacentLocked && (
              <g className="opacity-90">
                <line x1="18" y1="64" x2="122" y2="108" stroke="#EF4444" strokeWidth="2.4" strokeDasharray="5 3" />
                <line x1="122" y1="64" x2="18" y2="108" stroke="#EF4444" strokeWidth="2.4" strokeDasharray="5 3" />
              </g>
            )}
          </svg>

          {/* Loot Graphic Inside the Vault Window */}
          <div className="pointer-events-none absolute left-[22%] top-[51%] flex h-[32%] w-[38%] items-center justify-center">
            <LootIllustration tier={tier} robbed={isRobbed} />
          </div>
        </div>

        {/* Loot Plaque & Explicit State Text (Non-hue-only) */}
        <div className="mt-1.5 flex w-full items-center justify-between gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-900">
          <span className="font-mono-num text-sm font-bold text-slate-900 dark:text-slate-100">
            ${amount}
          </span>

          {isRobbed ? (
            <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Looted
            </span>
          ) : isAdjacentLocked ? (
            <span className="flex items-center gap-1 text-[11px] font-semibold text-rose-700 dark:text-rose-400">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Alarm
            </span>
          ) : isHinted ? (
            <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
              <ShieldAlert className="h-3 w-3" aria-hidden="true" />
              Hint
            </span>
          ) : (
            <span className="text-[11px] font-medium text-slate-500 group-hover:text-amber-600 dark:text-slate-400 dark:group-hover:text-amber-400">
              Rob
            </span>
          )}
        </div>
      </button>
    </div>
  );
}
