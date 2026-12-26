import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Plus,
  Check,
  AlertTriangle,
  RefreshCw,
  Timer,
  ClipboardCheck,
  Wind,
} from 'lucide-react';
import type { ExerciseGuide } from '../types/gym';
import { EXERCISE_MAP } from '../data/punggolInventory';
import { BiomechanicalDemo } from './BiomechanicalDemo';
import { AnatomyDiagram } from './AnatomyDiagram';

interface ExerciseDetailDialogProps {
  exercise: ExerciseGuide | null;
  inWorkout: boolean;
  onClose: () => void;
  onToggleWorkout: (exercise: ExerciseGuide) => void;
  onSelectAlternative: (altId: string) => void;
}

/**
 * Native modal <dialog> following Modern Web Guidance:
 * - No role="dialog", no aria-modal, no manual focus trap or body scroll lock.
 * - Declarative closedby="any" with coordinate-bounds pointer fallback for browsers lacking closedBy.
 */
export const ExerciseDetailDialog: React.FC<ExerciseDetailDialogProps> = ({
  exercise,
  inWorkout,
  onClose,
  onToggleWorkout,
  onSelectAlternative,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setCheckedSteps({});
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (exercise) {
      if (!dialog.open) {
        dialog.showModal();
      }
      dialog.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [exercise]);

  // Fallback light-dismiss for browsers without native dialog closedby support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleCloseEvent = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    onClose();
  };

  const altStation = exercise ? EXERCISE_MAP[exercise.busyAlternativeId] : null;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="detail-dialog-title"
      onClose={handleCloseEvent}
      className="m-auto max-h-[90dvh] w-[min(94vw,42rem)] overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0f172a] p-0 text-slate-100 shadow-2xl"
    >
      {exercise && (
        <div className="flex flex-col">
          {/* Sticky Dialog Header */}
          <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-slate-800 bg-[#0f172a]/95 px-5 py-4 backdrop-blur">
            <div className="min-w-0">
              <div className="mb-1 flex flex-wrap items-center gap-1.5">
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  {exercise.category}
                </span>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                  {exercise.unitLabel ?? `${exercise.quantity}x at Punggol L2`}
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
                  <Timer className="h-3 w-3" aria-hidden="true" />
                  {exercise.directions.tempo}
                </span>
              </div>
              <h1 id="detail-dialog-title" className="text-lg font-extrabold leading-tight text-white">
                {exercise.name}
              </h1>
              <p className="text-xs text-slate-400">
                {exercise.stationName} · {exercise.zone}
              </p>
            </div>
            <form method="dialog">
              <button
                type="submit"
                value="close"
                aria-label="Close guide"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-200 transition hover:bg-slate-700"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Body Content */}
          <div className="space-y-5 px-5 py-5">
            {/* Motion Viewport */}
            <BiomechanicalDemo exercise={exercise} />

            {/* Target Muscles Anatomy Map */}
            <section className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
              <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                Target Muscle Activation
              </h2>
              <AnatomyDiagram
                primaryMuscles={exercise.primaryMuscles}
                secondaryMuscles={exercise.secondaryMuscles}
              />
              <div className="mt-2 flex items-center gap-4 text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Primary
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" aria-hidden="true" />
                  Secondary
                </span>
              </div>
            </section>

            {/* Interactive Equipment Setup Checklist */}
            <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h2 className="mb-2.5 flex items-center gap-1.5 text-sm font-bold text-white">
                <ClipboardCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
                Equipment Setup Checklist
              </h2>
              <ul className="space-y-2">
                {exercise.setupChecklist.map((step, idx) => {
                  const checked = !!checkedSteps[idx];
                  return (
                    <li key={idx}>
                      <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-200">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className="mt-0.5 h-4 w-4 rounded accent-emerald-500"
                        />
                        <span className={checked ? 'text-slate-500 line-through' : ''}>
                          {step}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Step-by-Step Directions */}
            <section className="space-y-2.5">
              <h2 className="text-sm font-bold text-white">Step-by-Step Directions</h2>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed">
                <p className="mb-1 font-bold text-sky-300">1. Setup &amp; Bracing</p>
                <p className="text-slate-200">{exercise.directions.setupAndBracing}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed">
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold text-amber-300">2. Eccentric Phase (Lowering / Stretch)</p>
                  <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                    Tempo {exercise.directions.tempo}
                  </span>
                </div>
                <p className="text-slate-200">{exercise.directions.eccentricPhase}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3.5 text-xs leading-relaxed">
                <p className="mb-1 font-bold text-emerald-300">3. Concentric Phase (Drive / Contraction)</p>
                <p className="text-slate-200">{exercise.directions.concentricPhase}</p>
                <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-slate-950/60 px-2.5 py-2 text-slate-300">
                  <Wind className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{exercise.directions.breathingAndSqueeze}</span>
                </p>
              </div>
            </section>

            {/* Common Errors & Fixes */}
            <section className="space-y-2">
              <h2 className="flex items-center gap-1.5 text-sm font-bold text-white">
                <AlertTriangle className="h-4 w-4 text-rose-400" aria-hidden="true" />
                Common Errors &amp; Biomechanical Fixes
              </h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {exercise.commonErrors.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-3 text-xs leading-relaxed"
                  >
                    <p className="font-bold text-rose-300">Avoid: {item.error}</p>
                    <p className="mt-1 text-slate-200">
                      <span className="font-semibold text-emerald-300">Fix: </span>
                      {item.fix}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Busy Gym Alternative */}
            {altStation && (
              <section className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      Busy Gym Alternative (Punggol Inventory)
                    </h2>
                    <p className="mt-1 text-xs text-slate-200">
                      {exercise.busyAlternativeNote}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectAlternative(altStation.id)}
                    className="rounded-xl border border-amber-500/40 bg-amber-500/15 px-3.5 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-500/25"
                  >
                    Open {altStation.stationName}
                  </button>
                </div>
              </section>
            )}

            {/* Footer Action Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
              <div className="text-xs text-slate-400">
                Suggested:{' '}
                <strong className="text-slate-200">
                  {exercise.defaultPrescription.sets} sets × {exercise.defaultPrescription.reps}
                </strong>
                {exercise.defaultPrescription.restSeconds > 0
                  ? ` · ${exercise.defaultPrescription.restSeconds}s rest`
                  : ''}
              </div>
              <div className="flex items-center gap-2">
                <form method="dialog">
                  <button
                    type="submit"
                    value="done"
                    className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-200 hover:bg-slate-700"
                  >
                    Done
                  </button>
                </form>
                <button
                  type="button"
                  onClick={() => onToggleWorkout(exercise)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                    inWorkout
                      ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                      : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                  }`}
                >
                  {inWorkout ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      In Workout Plan
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add to Workout
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
