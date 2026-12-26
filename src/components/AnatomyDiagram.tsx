import React from 'react';
import type { MuscleId } from '../types/gym';
import { MUSCLE_LABELS } from '../types/gym';

interface AnatomyDiagramProps {
  primaryMuscles: MuscleId[];
  secondaryMuscles: MuscleId[];
  compact?: boolean;
}

/**
 * Clean Anterior (Front) & Posterior (Back) SVG muscle highlight diagram.
 * Primary muscles render in emerald (#10b981); secondary in amber (#f59e0b).
 */
export const AnatomyDiagram: React.FC<AnatomyDiagramProps> = ({
  primaryMuscles,
  secondaryMuscles,
  compact = false,
}) => {
  const fillFor = (ids: MuscleId[], fallback = '#1e293b') => {
    if (ids.some((id) => primaryMuscles.includes(id))) return '#10b981';
    if (ids.some((id) => secondaryMuscles.includes(id))) return '#f59e0b';
    return fallback;
  };

  const hasCardio =
    primaryMuscles.includes('cardio_system') || secondaryMuscles.includes('cardio_system');
  const cardioColor = primaryMuscles.includes('cardio_system') ? '#38bdf8' : '#0ea5e9';

  const labelText = [
    `Primary targets: ${primaryMuscles.map((m) => MUSCLE_LABELS[m]).join(', ')}`,
    secondaryMuscles.length
      ? `Secondary targets: ${secondaryMuscles.map((m) => MUSCLE_LABELS[m]).join(', ')}`
      : null,
  ]
    .filter(Boolean)
    .join('. ');

  return (
    <div className="flex items-center gap-3">
      <svg
        viewBox="0 0 180 148"
        className={compact ? 'h-24 w-28 shrink-0' : 'h-32 w-40 shrink-0'}
        role="img"
        aria-label={labelText}
      >
        {/* Subtle titles */}
        <text x="45" y="12" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="700" letterSpacing="1">
          FRONT
        </text>
        <text x="135" y="12" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="700" letterSpacing="1">
          BACK
        </text>

        {/* ======= ANTERIOR (FRONT) SILHOUETTE ======= */}
        <g transform="translate(0, 4)">
          {/* Head & neck */}
          <circle cx="45" cy="21" r="8.5" fill="#334155" />
          <path d="M37 18 Q45 10 53 18 Q52 14 45 12 Q38 14 37 18 Z" fill="#0f172a" />
          <rect x="41.5" y="29" width="7" height="6" rx="2" fill="#334155" />

          {/* Traps */}
          <path d="M33 36 L41.5 32 L48.5 32 L57 36 L53 40 L37 40 Z" fill={fillFor(['traps'])} />

          {/* Front/Side Delts */}
          <ellipse cx="29" cy="42" rx="6" ry="6.5" fill={fillFor(['front_delts', 'side_delts'])} />
          <ellipse cx="61" cy="42" rx="6" ry="6.5" fill={fillFor(['front_delts', 'side_delts'])} />

          {/* Upper Chest & Pectorals */}
          <path d="M34 38 L44.5 39 L44.5 45 L33 44 Z" fill={fillFor(['upper_chest', 'chest'])} />
          <path d="M56 38 L45.5 39 L45.5 45 L57 44 Z" fill={fillFor(['upper_chest', 'chest'])} />
          <path d="M33 45 L44.5 45.5 L44 54 L34.5 52.5 Z" fill={fillFor(['chest'])} />
          <path d="M57 45 L45.5 45.5 L46 54 L55.5 52.5 Z" fill={fillFor(['chest'])} />

          {/* Cardio Heart/Lung Badge if applicable */}
          {hasCardio && (
            <circle
              cx="49"
              cy="46"
              r="4.2"
              fill={cardioColor}
              stroke="#0b1120"
              strokeWidth="1"
              opacity="0.95"
            />
          )}

          {/* Core / Abs */}
          <rect x="37" y="55" width="7.2" height="19" rx="2" fill={fillFor(['core'])} />
          <rect x="45.8" y="55" width="7.2" height="19" rx="2" fill={fillFor(['core'])} />

          {/* Biceps & Forearms */}
          <rect x="23" y="48" width="6.5" height="16" rx="3" transform="rotate(8 26 56)" fill={fillFor(['biceps'])} />
          <rect x="60.5" y="48" width="6.5" height="16" rx="3" transform="rotate(-8 64 56)" fill={fillFor(['biceps'])} />
          <rect x="20" y="65" width="5.5" height="17" rx="2.6" transform="rotate(10 22.5 73)" fill={fillFor(['forearms'])} />
          <rect x="64.5" y="65" width="5.5" height="17" rx="2.6" transform="rotate(-10 67.5 73)" fill={fillFor(['forearms'])} />

          {/* Shorts band (neutral dark base around pelvis) */}
          <path d="M34 75 L56 75 L58 84 L45 86 L32 84 Z" fill="#0f172a" stroke="#334155" strokeWidth="0.8" />

          {/* Adductors (inner thigh) */}
          <path d="M40.5 85 L44.5 86 L43.5 104 L39.5 102 Z" fill={fillFor(['adductors'])} />
          <path d="M49.5 85 L45.5 86 L46.5 104 L50.5 102 Z" fill={fillFor(['adductors'])} />

          {/* Quads */}
          <path d="M33 84 L40 85 L40 107 L34.5 106 Z" fill={fillFor(['quads'])} />
          <path d="M57 84 L50 85 L50 107 L55.5 106 Z" fill={fillFor(['quads'])} />

          {/* Shins / Calves (anterior hint) */}
          <rect x="34.5" y="109" width="6.5" height="24" rx="3" fill={fillFor(['calves'], '#334155')} />
          <rect x="49" y="109" width="6.5" height="24" rx="3" fill={fillFor(['calves'], '#334155')} />
          <rect x="33" y="134" width="9" height="4.5" rx="2" fill="#475569" />
          <rect x="48" y="134" width="9" height="4.5" rx="2" fill="#475569" />
        </g>

        {/* Divider */}
        <line x1="90" y1="18" x2="90" y2="140" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />

        {/* ======= POSTERIOR (BACK) SILHOUETTE ======= */}
        <g transform="translate(90, 4)">
          {/* Head & neck */}
          <circle cx="45" cy="21" r="8.5" fill="#1e293b" />
          <path d="M37 20 Q37 12 45 12 Q53 12 53 20 Q49 23 45 23 Q41 23 37 20 Z" fill="#0f172a" />
          <rect x="41.5" y="29" width="7" height="6" rx="2" fill="#334155" />

          {/* Traps & Upper Mid-Back */}
          <path d="M32 36 L41.5 32 L48.5 32 L58 36 L51 49 L39 49 Z" fill={fillFor(['traps', 'mid_back'])} />

          {/* Rear & Side Delts */}
          <ellipse cx="29" cy="42" rx="6" ry="6.5" fill={fillFor(['rear_delts', 'side_delts'])} />
          <ellipse cx="61" cy="42" rx="6" ry="6.5" fill={fillFor(['rear_delts', 'side_delts'])} />

          {/* Lats */}
          <path d="M33 43 L40 49 L38 64 L32 54 Z" fill={fillFor(['lats'])} />
          <path d="M57 43 L50 49 L52 64 L58 54 Z" fill={fillFor(['lats'])} />

          {/* Lower Back / Erectors */}
          <rect x="39" y="51" width="12" height="19" rx="3" fill={fillFor(['lower_back', 'mid_back'])} />

          {/* Triceps & Forearms */}
          <rect x="23" y="48" width="6.5" height="16" rx="3" transform="rotate(8 26 56)" fill={fillFor(['triceps'])} />
          <rect x="60.5" y="48" width="6.5" height="16" rx="3" transform="rotate(-8 64 56)" fill={fillFor(['triceps'])} />
          <rect x="20" y="65" width="5.5" height="17" rx="2.6" transform="rotate(10 22.5 73)" fill={fillFor(['forearms'])} />
          <rect x="64.5" y="65" width="5.5" height="17" rx="2.6" transform="rotate(-10 67.5 73)" fill={fillFor(['forearms'])} />

          {/* Glutes & Abductors */}
          <path d="M33 72 L44.5 72 L44.5 85 L32 82 Z" fill={fillFor(['glutes'])} />
          <path d="M57 72 L45.5 72 L45.5 85 L58 82 Z" fill={fillFor(['glutes'])} />
          <ellipse cx="32.5" cy="79" rx="3.2" ry="5.5" fill={fillFor(['abductors', 'glutes'])} />
          <ellipse cx="57.5" cy="79" rx="3.2" ry="5.5" fill={fillFor(['abductors', 'glutes'])} />

          {/* Hamstrings */}
          <path d="M33.5 85 L43 86 L42 108 L34.5 107 Z" fill={fillFor(['hamstrings'])} />
          <path d="M56.5 85 L47 86 L48 108 L55.5 107 Z" fill={fillFor(['hamstrings'])} />

          {/* Calves */}
          <rect x="34.5" y="110" width="6.8" height="23" rx="3.3" fill={fillFor(['calves'], '#334155')} />
          <rect x="48.7" y="110" width="6.8" height="23" rx="3.3" fill={fillFor(['calves'], '#334155')} />
          <rect x="33" y="134" width="9" height="4.5" rx="2" fill="#475569" />
          <rect x="48" y="134" width="9" height="4.5" rx="2" fill="#475569" />
        </g>
      </svg>

      {/* Muscle text pills */}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap gap-1">
          {primaryMuscles.map((id) => (
            <span
              key={id}
              className="inline-flex items-center gap-1 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              {MUSCLE_LABELS[id]}
            </span>
          ))}
        </div>
        {secondaryMuscles.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {secondaryMuscles.slice(0, compact ? 3 : 6).map((id) => (
              <span
                key={id}
                className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                {MUSCLE_LABELS[id]}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
