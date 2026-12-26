import { useEffect, useMemo, useState } from 'react';
import {
  Dumbbell,
  Search,
  MapPin,
  ClipboardList,
  BookOpen,
  X,
  Timer,
} from 'lucide-react';
import {
  CATEGORY_ORDER,
  MUSCLE_LABELS,
  type ExerciseGuide,
  type WorkoutItem,
  type WorkoutTemplate,
} from './types/gym';
import {
  EXERCISE_MAP,
  PUNGGOL_EXERCISES,
  TOTAL_EQUIPMENT_UNITS,
} from './data/punggolInventory';
import { CategoryTabs, type ActiveTab } from './components/CategoryTabs';
import { ExerciseCard } from './components/ExerciseCard';
import { ExerciseDetailDialog } from './components/ExerciseDetailDialog';
import { WorkoutPlanner } from './components/WorkoutPlanner';

const STORAGE_KEY = 'punggol_activesg_workout_v1';

function loadInitialWorkout(): WorkoutItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && typeof item.exerciseId === 'string' && EXERCISE_MAP[item.exerciseId]);
  } catch {
    return [];
  }
}

export function App() {
  const [view, setView] = useState<'guide' | 'workout'>('guide');
  const [activeTab, setActiveTab] = useState<ActiveTab>('All');
  const [query, setQuery] = useState('');
  const [selectedExercise, setSelectedExercise] = useState<ExerciseGuide | null>(null);
  const [workoutItems, setWorkoutItems] = useState<WorkoutItem[]>(() => loadInitialWorkout());
  const [restRemaining, setRestRemaining] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workoutItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [workoutItems]);

  useEffect(() => {
    if (restRemaining <= 0) return;
    const id = window.setInterval(() => {
      setRestRemaining((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [restRemaining > 0]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(id);
  }, [toast]);

  const showToast = (msg: string) => setToast(msg);

  const tabCounts = useMemo(() => {
    const counts = { All: PUNGGOL_EXERCISES.length } as Record<ActiveTab, number>;
    for (const cat of CATEGORY_ORDER) {
      counts[cat] = PUNGGOL_EXERCISES.filter(
        (ex) => ex.category === cat || ex.secondaryCategories?.includes(cat),
      ).length;
    }
    return counts;
  }, []);

  const filteredExercises = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUNGGOL_EXERCISES.filter((ex) => {
      const matchesTab =
        activeTab === 'All' ||
        ex.category === activeTab ||
        ex.secondaryCategories?.includes(activeTab);
      if (!matchesTab) return false;
      if (!q) return true;
      const muscleText = [...ex.primaryMuscles, ...ex.secondaryMuscles]
        .map((m) => MUSCLE_LABELS[m])
        .join(' ')
        .toLowerCase();
      return (
        ex.name.toLowerCase().includes(q) ||
        ex.stationName.toLowerCase().includes(q) ||
        ex.category.toLowerCase().includes(q) ||
        ex.zone.toLowerCase().includes(q) ||
        muscleText.includes(q) ||
        ex.setupChecklist.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [activeTab, query]);

  const workoutIds = useMemo(
    () => new Set(workoutItems.map((i) => i.exerciseId)),
    [workoutItems],
  );

  const handleToggleWorkout = (exercise: ExerciseGuide) => {
    setWorkoutItems((prev) => {
      const exists = prev.some((i) => i.exerciseId === exercise.id);
      if (exists) {
        showToast(`Removed ${exercise.stationName}`);
        return prev.filter((i) => i.exerciseId !== exercise.id);
      }
      showToast(`Added ${exercise.stationName}`);
      return [
        ...prev,
        {
          instanceId: `${exercise.id}-${Date.now().toString(36)}`,
          exerciseId: exercise.id,
          sets: exercise.defaultPrescription.sets,
          reps: exercise.defaultPrescription.reps,
          weightKg: 0,
          restSeconds: exercise.defaultPrescription.restSeconds,
          completedSets: Array(exercise.defaultPrescription.sets).fill(false),
        },
      ];
    });
  };

  const handleLoadTemplate = (template: WorkoutTemplate) => {
    const next: WorkoutItem[] = template.items
      .filter((i) => Boolean(EXERCISE_MAP[i.exerciseId]))
      .map((i, idx) => ({
        instanceId: `${template.id}-${i.exerciseId}-${idx}-${Date.now().toString(36)}`,
        exerciseId: i.exerciseId,
        sets: i.sets,
        reps: i.reps,
        weightKg: i.weightKg,
        restSeconds: i.restSeconds,
        completedSets: Array(i.sets).fill(false),
      }));
    setWorkoutItems(next);
    showToast(`Loaded ${template.name} workout (${next.length} stations)`);
  };

  const handleUpdateItem = (instanceId: string, patch: Partial<WorkoutItem>) => {
    setWorkoutItems((prev) =>
      prev.map((item) => (item.instanceId === instanceId ? { ...item, ...patch } : item)),
    );
  };

  const handleRemoveItem = (instanceId: string) => {
    setWorkoutItems((prev) => prev.filter((item) => item.instanceId !== instanceId));
  };

  const handleMoveItem = (index: number, direction: -1 | 1) => {
    setWorkoutItems((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const handleSwapBusy = (instanceId: string, altExerciseId: string) => {
    const alt = EXERCISE_MAP[altExerciseId];
    if (!alt) return;
    setWorkoutItems((prev) =>
      prev.map((item) =>
        item.instanceId === instanceId
          ? {
              ...item,
              exerciseId: alt.id,
              completedSets: Array(item.sets).fill(false),
            }
          : item,
      ),
    );
    showToast(`Swapped to ${alt.stationName}`);
  };

  const handleToggleSet = (instanceId: string, setIndex: number, restSeconds: number) => {
    const target = workoutItems.find((item) => item.instanceId === instanceId);
    const becomingDone = target ? !target.completedSets[setIndex] : false;
    setWorkoutItems((prev) =>
      prev.map((item) => {
        if (item.instanceId !== instanceId) return item;
        const nextDone = [...item.completedSets];
        nextDone[setIndex] = !nextDone[setIndex];
        return { ...item, completedSets: nextDone };
      }),
    );
    if (becomingDone && restSeconds > 0) {
      setRestRemaining(restSeconds);
    }
  };

  const handleJumpToAlternative = (altId: string) => {
    const alt = EXERCISE_MAP[altId];
    if (!alt) return;
    setSelectedExercise(alt);
  };

  const formatTimer = (sec: number) =>
    `${Math.floor(sec / 60)}:${(sec % 60).toString().padStart(2, '0')}`;

  return (
    <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-3 pb-24 sm:px-6 sm:pb-12">
      {/* Top Semantic Header */}
      <header className="sticky top-0 z-20 -mx-3 mb-4 border-b border-slate-800/90 bg-[#0b1120]/90 px-3 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-slate-950 shadow-lg shadow-emerald-900/40">
              <Dumbbell className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-base font-extrabold leading-tight tracking-tight text-white sm:text-lg">
                Punggol ActiveSG Gym
              </h1>
              <p className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
                <MapPin className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                Level 2 Punggol Sport Centre · {PUNGGOL_EXERCISES.length} Stations ({TOTAL_EQUIPMENT_UNITS}+ Units)
              </p>
            </div>
          </div>

          <nav aria-label="Primary view" className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 p-1">
            <button
              type="button"
              onClick={() => setView('guide')}
              aria-pressed={view === 'guide'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                view === 'guide'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Guide
            </button>
            <button
              type="button"
              onClick={() => setView('workout')}
              aria-pressed={view === 'workout'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                view === 'workout'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Workout ({workoutItems.length})</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 space-y-4">
        {view === 'guide' ? (
          <>
            {/* Live Search Landmark */}
            <search className="block">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="relative"
              >
                <label htmlFor="equipment-search" className="sr-only">
                  Search Punggol ActiveSG machines, target muscles, or setup cues
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="equipment-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search machines, muscles (glutes, lats), or setup cues..."
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 py-2.5 pl-10 pr-10 text-sm text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </form>
            </search>

            {/* Horizontal Category Tabs */}
            <CategoryTabs
              activeTab={activeTab}
              onSelect={setActiveTab}
              counts={tabCounts}
            />

            {/* Results Counter */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>
                Showing <strong className="text-white">{filteredExercises.length}</strong>{' '}
                {filteredExercises.length === 1 ? 'station' : 'stations'}
                {activeTab !== 'All' ? ` in ${activeTab}` : ''}
                {query.trim() ? ` matching “${query.trim()}”` : ''}
              </span>
              {(activeTab !== 'All' || query.trim()) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('All');
                    setQuery('');
                  }}
                  className="font-semibold text-emerald-400 hover:text-emerald-300"
                >
                  Reset filters
                </button>
              )}
            </div>

            {/* Exercise Cards Grid */}
            {filteredExercises.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-12 text-center">
                <p className="text-sm font-semibold text-slate-200">
                  No matching equipment found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Try searching for another machine name, muscle group (e.g., quads, chest, lats), or clear filters.
                </p>
              </div>
            ) : (
              <div
                role="tabpanel"
                aria-labelledby={`tab-${activeTab.toLowerCase().replace(/\s+/g, '-')}`}
                className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredExercises.map((exercise) => (
                  <ExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    inWorkout={workoutIds.has(exercise.id)}
                    onToggleWorkout={handleToggleWorkout}
                    onOpenDetail={setSelectedExercise}
                    onJumpToAlternative={handleJumpToAlternative}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <WorkoutPlanner
            items={workoutItems}
            onLoadTemplate={handleLoadTemplate}
            onClear={() => {
              setWorkoutItems([]);
              setRestRemaining(0);
              showToast('Cleared workout plan');
            }}
            onUpdateItem={handleUpdateItem}
            onRemoveItem={handleRemoveItem}
            onMoveItem={handleMoveItem}
            onSwapBusy={handleSwapBusy}
            onToggleSet={handleToggleSet}
            onOpenGuide={setSelectedExercise}
            restRemaining={restRemaining}
            onAdjustRest={(delta) => setRestRemaining((r) => Math.max(0, r + delta))}
            onClearRest={() => setRestRemaining(0)}
            onStartRest={(sec) => setRestRemaining(sec)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-800/80 pt-4 text-center text-[11px] text-slate-500">
        Punggol ActiveSG Gym Interactive Biomechanics Guide · Level 2 Punggol Sport Centre · Offline-ready Progressive Web App
      </footer>

      {/* Active Floating Rest Timer Bar (when running outside workout tab or scrolled) */}
      {restRemaining > 0 && view === 'guide' && (
        <div className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-sky-500/50 bg-slate-950/95 px-4 py-2 text-xs shadow-xl backdrop-blur">
          <Timer className="h-4 w-4 text-sky-400" aria-hidden="true" />
          <span className="font-mono font-bold text-white">{formatTimer(restRemaining)}</span>
          <button
            type="button"
            onClick={() => setView('workout')}
            className="font-semibold text-emerald-400 hover:text-emerald-300"
          >
            Workout
          </button>
          <button
            type="button"
            onClick={() => setRestRemaining(0)}
            className="font-semibold text-slate-400 hover:text-white"
          >
            Skip
          </button>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed left-1/2 z-40 -translate-x-1/2 rounded-xl border border-emerald-500/40 bg-slate-950/95 px-4 py-2.5 text-xs font-bold whitespace-nowrap text-emerald-300 shadow-2xl backdrop-blur ${
            restRemaining > 0 && view === 'guide' ? 'bottom-16' : 'bottom-4'
          }`}
        >
          {toast}
        </div>
      )}

      {/* Native Light-Dismiss Biomechanics Guide Dialog */}
      <ExerciseDetailDialog
        exercise={selectedExercise}
        inWorkout={selectedExercise ? workoutIds.has(selectedExercise.id) : false}
        onClose={() => setSelectedExercise(null)}
        onToggleWorkout={handleToggleWorkout}
        onSelectAlternative={(altId) => {
          const alt = EXERCISE_MAP[altId];
          if (alt) setSelectedExercise(alt);
        }}
      />
    </div>
  );
}

export default App;
