import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowDown,
  Trash2,
  RefreshCw,
  Copy,
  Check,
  Timer,
  Play,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import type { WorkoutItem, WorkoutTemplate, ExerciseGuide } from '../types/gym';
import { EXERCISE_MAP } from '../data/punggolInventory';
import { WORKOUT_TEMPLATES } from '../data/workoutTemplates';

interface WorkoutPlannerProps {
  items: WorkoutItem[];
  onLoadTemplate: (template: WorkoutTemplate) => void;
  onClear: () => void;
  onUpdateItem: (instanceId: string, patch: Partial<WorkoutItem>) => void;
  onRemoveItem: (instanceId: string) => void;
  onMoveItem: (index: number, direction: -1 | 1) => void;
  onSwapBusy: (instanceId: string, altExerciseId: string) => void;
  onToggleSet: (instanceId: string, setIndex: number, restSeconds: number) => void;
  onOpenGuide: (exercise: ExerciseGuide) => void;
  restRemaining: number;
  onAdjustRest: (delta: number) => void;
  onClearRest: () => void;
  onStartRest: (seconds: number) => void;
}

export const WorkoutPlanner: React.FC<WorkoutPlannerProps> = ({
  items,
  onLoadTemplate,
  onClear,
  onUpdateItem,
  onRemoveItem,
  onMoveItem,
  onSwapBusy,
  onToggleSet,
  onOpenGuide,
  restRemaining,
  onAdjustRest,
  onClearRest,
  onStartRest,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const totalSets = items.reduce((sum, item) => sum + item.sets, 0);
  const completedCount = items.reduce(
    (sum, item) => sum + item.completedSets.filter(Boolean).length,
    0,
  );

  const handleCopySummary = async () => {
    const lines = [
      'Punggol ActiveSG Gym Workout Plan (L2 Punggol Sport Centre)',
      '------------------------------------------------------------',
      ...items.map((item, idx) => {
        const ex = EXERCISE_MAP[item.exerciseId];
        if (!ex) return '';
        const done = item.completedSets.filter(Boolean).length;
        const load = item.weightKg > 0 ? ` @ ${item.weightKg}kg` : '';
        return `${idx + 1}. ${ex.stationName} — ${item.sets}×${item.reps}${load} [${done}/${item.sets} done]`;
      }),
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
    } catch {
      // Fallback silent ignore if clipboard API unavailable
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <section aria-label="Workout Planner" className="space-y-5">
      {/* Templates Row */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-white">1-Tap Punggol Templates</h2>
            <p className="text-xs text-slate-400">
              Load a balanced split mapped to exact Punggol ActiveSG L2 stations.
            </p>
          </div>
          {items.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy Plan
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClear}
                className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Clear
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {WORKOUT_TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onLoadTemplate(tpl)}
              className="flex flex-col items-start rounded-xl border border-slate-700/80 bg-slate-950/70 p-3 text-left transition hover:border-emerald-500/50 hover:bg-slate-800/80"
            >
              <span className="text-sm font-extrabold text-emerald-300">{tpl.name}</span>
              <span className="mt-0.5 text-[11px] text-slate-300">{tpl.subtitle}</span>
              <span className="mt-1.5 text-[10px] font-semibold text-slate-400">
                {tpl.items.length} stations · ~{tpl.durationMin}m
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Live Rest Timer Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-500/30 bg-sky-500/5 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <Timer className="h-5 w-5 text-sky-400" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Rest Timer
            </p>
            <p className="font-mono text-lg font-extrabold text-white">
              {restRemaining > 0 ? formatTimer(restRemaining) : 'Ready'}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {[60, 90, 120].map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => onStartRest(sec)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-700"
            >
              <Play className="h-3 w-3 text-emerald-400" aria-hidden="true" />
              {sec}s
            </button>
          ))}
          {restRemaining > 0 && (
            <>
              <button
                type="button"
                onClick={() => onAdjustRest(15)}
                className="rounded-lg bg-sky-500/20 px-2.5 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-500/30"
              >
                +15s
              </button>
              <button
                type="button"
                onClick={onClearRest}
                className="rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-slate-300 hover:bg-slate-700"
              >
                Skip
              </button>
            </>
          )}
        </div>
      </div>

      {/* Progress Summary */}
      {items.length > 0 && (
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>
            <strong className="text-white">{items.length}</strong> stations queued
          </span>
          <span>
            Completed:{' '}
            <strong className="text-emerald-300">
              {completedCount} / {totalSets}
            </strong>{' '}
            sets
          </span>
        </div>
      )}

      {/* Selected Exercises List */}
      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-12 text-center">
          <p className="text-sm font-semibold text-slate-300">No stations queued yet</p>
          <p className="mt-1 text-xs text-slate-400">
            Pick a template above or tap <strong>+ Workout</strong> on any card in the Guide tab.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {items.map((item, idx) => {
            const ex = EXERCISE_MAP[item.exerciseId];
            if (!ex) return null;
            const altEx = EXERCISE_MAP[ex.busyAlternativeId];
            return (
              <li
                key={item.instanceId}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                      #{idx + 1} · {ex.zone}
                    </span>
                    <h3 className="text-sm font-bold text-white">{ex.name}</h3>
                    <p className="text-xs text-slate-400">{ex.stationName}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => onMoveItem(idx, -1)}
                      aria-label={`Move ${ex.name} up`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 disabled:opacity-35"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === items.length - 1}
                      onClick={() => onMoveItem(idx, 1)}
                      aria-label={`Move ${ex.name} down`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 disabled:opacity-35"
                    >
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.instanceId)}
                      aria-label={`Remove ${ex.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Editable Targets */}
                <div className="mt-3 grid grid-cols-4 gap-2 text-xs">
                  <label className="flex flex-col gap-1 text-slate-400">
                    <span>Sets</span>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={item.sets}
                      onChange={(e) => {
                        const nextSets = Math.max(1, Math.min(10, Number(e.target.value) || 1));
                        const nextDone = Array.from(
                          { length: nextSets },
                          (_, i) => item.completedSets[i] ?? false,
                        );
                        onUpdateItem(item.instanceId, { sets: nextSets, completedSets: nextDone });
                      }}
                      className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 font-semibold text-white"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-slate-400">
                    <span>Reps</span>
                    <input
                      type="text"
                      value={item.reps}
                      onChange={(e) => onUpdateItem(item.instanceId, { reps: e.target.value })}
                      className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 font-semibold text-white"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-slate-400">
                    <span>Load (kg)</span>
                    <input
                      type="number"
                      min={0}
                      step={2.5}
                      value={item.weightKg}
                      onChange={(e) =>
                        onUpdateItem(item.instanceId, { weightKg: Math.max(0, Number(e.target.value) || 0) })
                      }
                      className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 font-semibold text-white"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-slate-400">
                    <span>Rest (s)</span>
                    <input
                      type="number"
                      min={0}
                      step={15}
                      value={item.restSeconds}
                      onChange={(e) =>
                        onUpdateItem(item.instanceId, {
                          restSeconds: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 font-semibold text-white"
                    />
                  </label>
                </div>

                {/* Live Set Check Pills */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {Array.from({ length: item.sets }, (_, sIdx) => {
                    const done = !!item.completedSets[sIdx];
                    return (
                      <button
                        key={sIdx}
                        type="button"
                        onClick={() => onToggleSet(item.instanceId, sIdx, item.restSeconds)}
                        aria-pressed={done}
                        className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                          done
                            ? 'bg-emerald-500 text-slate-950'
                            : 'border border-slate-700 bg-slate-950 text-slate-300 hover:border-emerald-500/50'
                        }`}
                      >
                        {done ? '✓ ' : ''}Set {sIdx + 1}
                      </button>
                    );
                  })}
                </div>

                {/* Quick Utility Row */}
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenGuide(ex)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 hover:bg-slate-700"
                  >
                    <BookOpen className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                    Form Guide
                  </button>
                  {altEx && (
                    <button
                      type="button"
                      onClick={() => onSwapBusy(item.instanceId, altEx.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-amber-200 hover:bg-amber-500/20"
                    >
                      <RefreshCw className="h-3 w-3" aria-hidden="true" />
                      Busy? Swap → {altEx.stationName}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};
