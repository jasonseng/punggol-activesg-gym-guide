export type EquipmentCategory =
  | 'Legs'
  | 'Chest'
  | 'Back'
  | 'Shoulders'
  | 'Free Weights'
  | 'Cables'
  | 'Cardio'
  | 'Accessories';

export const CATEGORY_ORDER: EquipmentCategory[] = [
  'Legs',
  'Chest',
  'Back',
  'Shoulders',
  'Free Weights',
  'Cables',
  'Cardio',
  'Accessories',
];

export type MuscleId =
  | 'quads'
  | 'hamstrings'
  | 'glutes'
  | 'adductors'
  | 'abductors'
  | 'calves'
  | 'chest'
  | 'upper_chest'
  | 'lats'
  | 'mid_back'
  | 'lower_back'
  | 'traps'
  | 'front_delts'
  | 'side_delts'
  | 'rear_delts'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'core'
  | 'cardio_system';

export const MUSCLE_LABELS: Record<MuscleId, string> = {
  quads: 'Quads',
  hamstrings: 'Hamstrings',
  glutes: 'Glutes',
  adductors: 'Adductors',
  abductors: 'Abductors',
  calves: 'Calves',
  chest: 'Pectorals',
  upper_chest: 'Upper Chest',
  lats: 'Lats',
  mid_back: 'Mid-Back',
  lower_back: 'Spinal Erectors',
  traps: 'Traps',
  front_delts: 'Front Delts',
  side_delts: 'Side Delts',
  rear_delts: 'Rear Delts',
  biceps: 'Biceps',
  triceps: 'Triceps',
  forearms: 'Forearms',
  core: 'Core',
  cardio_system: 'Cardio Engine',
};

export type BiomechTemplate =
  | 'seated-leg-press'
  | 'angled-leg-press'
  | 'ghd-hinge'
  | 'glute-kickback'
  | 'lying-leg-curl'
  | 'hip-ab-adductor'
  | 'pec-deck'
  | 'tbar-row'
  | 'assisted-pullup'
  | 'low-row'
  | 'lat-pulldown'
  | 'lateral-raise'
  | 'shoulder-press'
  | 'cable-station'
  | 'power-rack-squat'
  | 'preacher-curl'
  | 'free-weight-lift'
  | 'bench-press'
  | 'sled-push'
  | 'core-bench'
  | 'cardio-rower'
  | 'cardio-treadmill-stair'
  | 'cardio-bike-elliptical'
  | 'functional-rig-acc';

export interface ExerciseErrorFix {
  error: string;
  fix: string;
}

export interface ExerciseDirections {
  setupAndBracing: string;
  eccentricPhase: string;
  tempo: string;
  concentricPhase: string;
  breathingAndSqueeze: string;
}

export interface ExerciseGuide {
  id: string;
  name: string;
  stationName: string;
  quantity: number;
  unitLabel?: string;
  zone: string;
  category: EquipmentCategory;
  secondaryCategories?: EquipmentCategory[];
  template: BiomechTemplate;
  primaryMuscles: MuscleId[];
  secondaryMuscles: MuscleId[];
  setupChecklist: string[];
  directions: ExerciseDirections;
  commonErrors: [ExerciseErrorFix, ExerciseErrorFix];
  busyAlternativeId: string;
  busyAlternativeNote: string;
  defaultPrescription: {
    sets: number;
    reps: string;
    restSeconds: number;
  };
}

export interface WorkoutItem {
  instanceId: string;
  exerciseId: string;
  sets: number;
  reps: string;
  weightKg: number;
  restSeconds: number;
  completedSets: boolean[];
}

export interface WorkoutTemplate {
  id: string;
  name: string;
  subtitle: string;
  durationMin: number;
  items: Array<{
    exerciseId: string;
    sets: number;
    reps: string;
    weightKg: number;
    restSeconds: number;
  }>;
}
