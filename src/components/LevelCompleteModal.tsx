import { useEffect } from 'react';
import { ArrowRight, Award, Briefcase, CheckCircle2, RotateCcw, TrendingUp, X } from 'lucide-react';
import { DPSolution, GameLevel } from '../types/game';

interface LevelCompleteModalProps {
  level: GameLevel;
  dpSolution: DPSolution;
  playerLoot: number;
  xpEarnedThisRun: number;
  totalXp: number;
  isFinalLevel: boolean;
  onNextLevel: () => void;
  onOpenCertificate: () => void;
  onReplay: () => void;
  onClose: () => void;
}

export function LevelCompleteModal({
  level,
  dpSolution,
  playerLoot,
  xpEarnedThisRun,
  totalXp,
  isFinalLevel,
  onNextLevel,
  onOpenCertificate,
  onReplay,
  onClose
}: LevelCompleteModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-complete-heading"
    >
      <div className="pb-safe relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close summary"
          className="absolute right-5 top-5 rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header Summary */}
        <div className="pr-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Level {level.id} Complete</span>
            <span aria-hidden="true">·</span>
            <span>{level.name}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">
              {xpEarnedThisRun > 0 ? `+${xpEarnedThisRun} XP Earned` : `Mastered (${level.xpReward} XP)`}
            </span>
          </div>

          <h2
            id="level-complete-heading"
            className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-slate-50 sm:text-3xl"
          >
            Maximum Loot Secured: <span className="font-mono-num text-amber-600 dark:text-amber-400">${playerLoot}</span>
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Zero alarms triggered · Total Profile XP:{' '}
            <span className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">{totalXp} XP</span>
          </p>
        </div>

        {/* Dynamic Programming State Table */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Dynamic Programming Step-by-Step Solution
            </h3>
            <code className="font-mono-num text-xs text-amber-700 dark:text-amber-400">
              {level.placementInsight.recurrence}
            </code>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 pr-3 font-medium">House</th>
                  {dpSolution.dpSteps.map((step) => (
                    <th key={step.index} className="px-2 py-2 text-center font-mono-num font-semibold">
                      H{step.index + 1} (${step.houseValue})
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-600 dark:text-slate-300">Skip (dp[i-1])</td>
                  {dpSolution.dpSteps.map((step) => (
                    <td key={step.index} className="px-2 py-2 text-center font-mono-num text-slate-600 dark:text-slate-400">
                      ${step.skipValue}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-600 dark:text-slate-300">Rob (dp[i-2]+val)</td>
                  {dpSolution.dpSteps.map((step) => (
                    <td key={step.index} className="px-2 py-2 text-center font-mono-num text-slate-600 dark:text-slate-400">
                      ${step.robValue}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold text-slate-900 dark:text-slate-100">Best dp[i]</td>
                  {dpSolution.dpSteps.map((step) => {
                    const isOptimalPicked = dpSolution.optimalIndices.includes(step.index);
                    return (
                      <td
                        key={step.index}
                        className={`px-2 py-2 text-center font-mono-num font-bold ${
                          isOptimalPicked
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        ${step.bestAtIndex}
                        <span className="block text-[10px] font-medium">
                          {isOptimalPicked ? 'Picked' : step.decision === 'ROB' ? 'Superseded' : 'Skipped'}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Placement Readiness Card */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-400">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            <span>Placement Readiness: How Dynamic Programming Helps You</span>
          </div>

          <h4 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
            {level.placementInsight.conceptTitle}
          </h4>

          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {level.placementInsight.interviewTakeaway}
          </p>

          <div className="mt-4 grid gap-3 border-t border-slate-200 pt-4 text-xs dark:border-slate-800 sm:grid-cols-2">
            <div>
              <span className="font-semibold text-slate-900 dark:text-slate-100">Interview & Company Pattern</span>
              <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
                {level.placementInsight.companyPatterns}
              </p>
            </div>
            <div>
              <span className="flex items-center gap-1 font-semibold text-slate-900 dark:text-slate-100">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                Complexity Advantage
              </span>
              <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
                {level.placementInsight.complexityNote}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Replay Level
          </button>

          {isFinalLevel ? (
            <button
              type="button"
              onClick={onOpenCertificate}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            >
              <Award className="h-4 w-4" aria-hidden="true" />
              Claim PNG Certificate
            </button>
          ) : (
            <button
              type="button"
              onClick={onNextLevel}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            >
              Next Level
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
