import type { WorkoutTemplate } from '../types/gym';

export const WORKOUT_TEMPLATES: WorkoutTemplate[] = [
  {
    id: 'push',
    name: 'Push',
    subtitle: 'Chest, Shoulders & Triceps',
    durationMin: 45,
    items: [
      { exerciseId: 'technogym-adjustable-bench', sets: 4, reps: '8-12', weightKg: 18, restSeconds: 90 },
      { exerciseId: 'technogym-shoulder-press', sets: 4, reps: '8-12', weightKg: 30, restSeconds: 90 },
      { exerciseId: 'technogym-pec-deck-fly', sets: 3, reps: '12-15', weightKg: 35, restSeconds: 75 },
      { exerciseId: 'technogym-lateral-raise', sets: 4, reps: '12-15', weightKg: 15, restSeconds: 60 },
      { exerciseId: 'technogym-multi-station-cable', sets: 3, reps: '12-15', weightKg: 20, restSeconds: 60 },
    ],
  },
  {
    id: 'pull',
    name: 'Pull',
    subtitle: 'Lats, Mid-Back & Biceps',
    durationMin: 45,
    items: [
      { exerciseId: 'technogym-lat-pulldown', sets: 4, reps: '10-12', weightKg: 45, restSeconds: 90 },
      { exerciseId: 'technogym-tbar-row', sets: 4, reps: '8-12', weightKg: 30, restSeconds: 90 },
      { exerciseId: 'technogym-low-row', sets: 3, reps: '10-12', weightKg: 40, restSeconds: 75 },
      { exerciseId: 'technogym-dual-cable', sets: 3, reps: '12-15', weightKg: 15, restSeconds: 60 },
      { exerciseId: 'preacher-bench', sets: 3, reps: '10-12', weightKg: 20, restSeconds: 60 },
    ],
  },
  {
    id: 'legs',
    name: 'Legs',
    subtitle: 'Quads, Hamstrings & Glutes',
    durationMin: 50,
    items: [
      { exerciseId: 'plate-loaded-leg-press', sets: 4, reps: '8-12', weightKg: 80, restSeconds: 120 },
      { exerciseId: 'technogym-lying-leg-curl', sets: 3, reps: '10-12', weightKg: 30, restSeconds: 75 },
      { exerciseId: 'technogym-glute-kickback', sets: 3, reps: '12-15 / leg', weightKg: 25, restSeconds: 60 },
      { exerciseId: 'technogym-abductor-adductor', sets: 3, reps: '12-15', weightKg: 40, restSeconds: 60 },
      { exerciseId: 'back-extension', sets: 3, reps: '12-15', weightKg: 10, restSeconds: 60 },
    ],
  },
  {
    id: 'full-body',
    name: 'Full Body',
    subtitle: 'Strength & Conditioning Mix',
    durationMin: 55,
    items: [
      { exerciseId: 'power-rack', sets: 3, reps: '6-8', weightKg: 60, restSeconds: 120 },
      { exerciseId: 'technogym-flat-bench', sets: 3, reps: '8-12', weightKg: 18, restSeconds: 90 },
      { exerciseId: 'technogym-assisted-pullup', sets: 3, reps: '8-12', weightKg: 25, restSeconds: 90 },
      { exerciseId: 'technogym-seated-leg-press', sets: 3, reps: '10-12', weightKg: 60, restSeconds: 90 },
      { exerciseId: 'technogym-lateral-raise', sets: 3, reps: '12-15', weightKg: 12.5, restSeconds: 60 },
      { exerciseId: 'technogym-rower', sets: 1, reps: '1,000 m finisher', weightKg: 0, restSeconds: 0 },
    ],
  },
];
