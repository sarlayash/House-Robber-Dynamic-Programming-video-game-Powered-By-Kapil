import { useEffect, useMemo, useRef } from 'react';
import { Award, Download, Lock, Play } from 'lucide-react';
import { GAME_LEVELS, TOTAL_POSSIBLE_XP } from '../data/levels';
import { LearnerProfile } from '../types/game';
import { downloadCertificatePng, renderCertificateToCanvas } from '../utils/certificateCanvas';
import { soundFX } from '../utils/sound';

interface CertificateViewProps {
  profile: LearnerProfile;
  formattedNow: string;
  onBackToPlay: () => void;
}

export function CertificateView({ profile, formattedNow, onBackToPlay }: CertificateViewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const completedCount = Object.keys(profile.completedLevels).length;
  const allCompleted = completedCount === GAME_LEVELS.length;

  const certificateId = useMemo(() => {
    const clean = profile.name.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 4) || 'HDP';
    return `KPL-${clean}-${completedCount}05`;
  }, [profile.name, completedCount]);

  const payload = useMemo(
    () => ({
      learnerName: profile.name,
      totalXp: profile.totalXp,
      levelsCompleted: completedCount,
      totalLevels: GAME_LEVELS.length,
      issuedDateTime: formattedNow,
      certificateId
    }),
    [profile.name, profile.totalXp, completedCount, formattedNow, certificateId]
  );

  useEffect(() => {
    if (!canvasRef.current || !allCompleted) return;
    renderCertificateToCanvas(canvasRef.current, payload);

    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active && canvasRef.current) {
          renderCertificateToCanvas(canvasRef.current, payload);
        }
      });
    }
    return () => {
      active = false;
    };
  }, [allCompleted, payload]);

  const handleDownload = () => {
    soundFX.playCertificate();
    downloadCertificatePng(payload);
  };

  return (
    <section className="mx-auto w-full max-w-5xl py-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <div className="text-xs font-medium text-amber-700 dark:text-amber-400">
            Official Credential · Powered By Kapil
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-50 sm:text-3xl">
            Placement Readiness Certificate
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Issued with real-time timestamp verification upon mastering all 5 Dynamic Programming streets.
          </p>
        </div>

        {allCompleted && (
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download PNG Certificate
          </button>
        )}
      </div>

      {allCompleted ? (
        <div className="mt-6 space-y-4">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-slate-900">
            <canvas
              ref={canvasRef}
              aria-label={`Certificate of Completion for ${profile.name}`}
              className="block h-auto w-full"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
            <span>
              Recipient: <strong className="text-slate-900 dark:text-slate-100">{profile.name}</strong> · Total XP:{' '}
              <strong className="font-mono-num text-slate-900 dark:text-slate-100">
                {profile.totalXp} / {TOTAL_POSSIBLE_XP} XP
              </strong>
            </span>
            <span className="font-mono-num">Live Timestamp: {formattedNow}</span>
          </div>
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <Lock className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
            Complete All 5 Levels to Unlock Your PNG Certificate
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600 dark:text-slate-400">
            You have mastered <span className="font-mono-num font-semibold">{completedCount}</span> of{' '}
            <span className="font-mono-num font-semibold">{GAME_LEVELS.length}</span> streets and earned{' '}
            <span className="font-mono-num font-semibold">{profile.totalXp} XP</span>. Conquer every level with optimal
            Dynamic Programming loot to generate your signed certificate.
          </p>

          <div className="mx-auto mt-6 grid max-w-xl grid-cols-5 gap-2">
            {GAME_LEVELS.map((lvl) => {
              const done = Boolean(profile.completedLevels[lvl.id]);
              return (
                <div
                  key={lvl.id}
                  className={`rounded-lg border p-2.5 text-xs ${
                    done
                      ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                      : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400'
                  }`}
                >
                  <div className="font-mono-num font-bold">L{lvl.id}</div>
                  <div className="mt-0.5 text-[11px]">{done ? 'Done' : 'Locked'}</div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onBackToPlay}
            className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            Return to Street
          </button>
        </div>
      )}

      {/* Certificate Authenticity Footer Note */}
      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Award className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
        <span>PNG export renders at 1600 × 1120 resolution with live date, time, XP, and Powered By Kapil seal.</span>
      </div>
    </section>
  );
}
