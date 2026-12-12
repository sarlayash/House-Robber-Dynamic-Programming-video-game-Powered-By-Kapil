import { CheckCircle2, Lock, Play } from 'lucide-react';
import { GAME_LEVELS, solveHouseRobber } from '../data/levels';
import { LearnerProfile } from '../types/game';

interface LevelMapViewProps {
  profile: LearnerProfile;
  onSelectLevel: (levelId: number) => void;
}

export function LevelMapView({ profile, onSelectLevel }: LevelMapViewProps) {
  const highestCompleted = Math.max(0, ...Object.keys(profile.completedLevels).map(Number));

  return (
    <section className="mx-auto w-full max-w-5xl py-6">
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="text-xs font-medium text-amber-700 dark:text-amber-400">
          5-Stage Dynamic Programming Campaign
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-50 sm:text-3xl">
          Heist Street Progression
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Master each neighborhood by finding the exact non-adjacent maximum loot to earn XP and placement insights.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GAME_LEVELS.map((level) => {
          const record = profile.completedLevels[level.id];
          const isCompleted = Boolean(record);
          const isUnlocked = level.id <= highestCompleted + 1 || level.id === 1;
          const isCurrent = profile.currentLevelId === level.id;
          const solution = solveHouseRobber(level.houses);

          return (
            <div
              key={level.id}
              className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                isCurrent
                  ? 'border-amber-500 bg-white dark:border-amber-500/80 dark:bg-slate-900'
                  : isCompleted
                    ? 'border-emerald-500/40 bg-white dark:border-emerald-500/30 dark:bg-slate-900'
                    : isUnlocked
                      ? 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                      : 'border-slate-200 bg-slate-50 opacity-75 dark:border-slate-800 dark:bg-slate-950'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    Level {level.id} · {level.difficulty}
                  </span>
                  <span className="font-mono-num font-semibold text-amber-700 dark:text-amber-400">
                    +{level.xpReward} XP
                  </span>
                </div>

                <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                  {level.name}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {level.neighborhood} · {level.houses.length} houses
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    Optimal Target:{' '}
                    <strong className="font-mono-num text-slate-900 dark:text-slate-100">
                      {isCompleted ? `$${solution.maxLoot}` : 'Find Max'}
                    </strong>
                  </span>
                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Solved
                    </span>
                  ) : isUnlocked ? (
                    <span className="font-medium text-amber-700 dark:text-amber-400">Unlocked</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      Locked
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                disabled={!isUnlocked}
                onClick={() => onSelectLevel(level.id)}
                className={`mt-4 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  isUnlocked
                    ? 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
                    : 'cursor-not-allowed bg-slate-200 text-slate-500 dark:bg-slate-800/60 dark:text-slate-500'
                }`}
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                {isCompleted ? 'Replay Street' : isUnlocked ? 'Play Street' : 'Complete Prior Level'}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
