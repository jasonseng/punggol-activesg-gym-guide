import React from 'react';
import { Plus, Check, BookOpen, RefreshCw, ChevronDown } from 'lucide-react';
import type { ExerciseGuide } from '../types/gym';
import { EXERCISE_MAP } from '../data/punggolInventory';
import { BiomechanicalDemo } from './BiomechanicalDemo';
import { AnatomyDiagram } from './AnatomyDiagram';

interface ExerciseCardProps {
  exercise: ExerciseGuide;
  inWorkout: boolean;
  onToggleWorkout: (exercise: ExerciseGuide) => void;
  onOpenDetail: (exercise: ExerciseGuide) => void;
  onJumpToAlternative: (altId: string) => void;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  inWorkout,
  onToggleWorkout,
  onOpenDetail,
  onJumpToAlternative,
}) => {
  const altStation = EXERCISE_MAP[exercise.busyAlternativeId];
  const unitBadge = exercise.unitLabel ?? `${exercise.quantity}x Unit${exercise.quantity > 1 ? 's' : ''}`;

  return (
    <article
      id={`station-${exercise.id}`}
      className="flex flex-col gap-3 rounded-2xl border border-slate-800/90 bg-slate-900/75 p-4 shadow-lg shadow-black/25 transition hover:border-slate-700"
    >
      {/* Top Row: Name & Inventory Badges */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-1.5">
            <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
              {exercise.category}
            </span>
            <span className="rounded-md border border-slate-700 bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
              {unitBadge}
            </span>
            <span className="text-[11px] text-slate-400">{exercise.zone}</span>
          </div>
          <h2 className="text-base font-bold leading-snug text-white">
            {exercise.name}
          </h2>
          <p className="text-xs font-medium text-slate-400">{exercise.stationName}</p>
        </div>
      </div>

      {/* Visual Demo Viewport */}
      <BiomechanicalDemo exercise={exercise} compact />

      {/* Target Muscles Map */}
      <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 px-3 py-2">
        <AnatomyDiagram
          primaryMuscles={exercise.primaryMuscles}
          secondaryMuscles={exercise.secondaryMuscles}
          compact
        />
      </div>

      {/* Quick Inline Disclosure */}
      <details className="group rounded-xl border border-slate-800/80 bg-slate-950/40 px-3 py-2 text-xs">
        <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-300 select-none">
          <span>Quick Setup &amp; Form Cues</span>
          <ChevronDown
            className="h-4 w-4 text-slate-400 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="mt-2 space-y-2 border-t border-slate-800/70 pt-2 text-slate-300">
          <p>
            <strong className="text-sky-300">Setup:</strong> {exercise.setupChecklist[0]}
          </p>
          <p>
            <strong className="text-emerald-300">Drive:</strong>{' '}
            {exercise.directions.concentricPhase}
          </p>
          {altStation && (
            <button
              type="button"
              onClick={() => onJumpToAlternative(altStation.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-[11px] font-semibold text-amber-300 hover:bg-slate-700"
            >
              <RefreshCw className="h-3 w-3" aria-hidden="true" />
              Busy? Use {altStation.stationName}
            </button>
          )}
        </div>
      </details>

      {/* Action Buttons */}
      <div className="mt-auto flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => onOpenDetail(exercise)}
          className="flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 text-xs font-bold text-slate-100 transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-emerald-400"
        >
          <BookOpen className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          Full Biomechanics Guide
        </button>
        <button
          type="button"
          onClick={() => onToggleWorkout(exercise)}
          className={`flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-3.5 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-emerald-400 ${
            inWorkout
              ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
              : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
          }`}
          aria-pressed={inWorkout}
        >
          {inWorkout ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Added
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Workout
            </>
          )}
        </button>
      </div>
    </article>
  );
};
