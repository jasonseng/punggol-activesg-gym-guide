import React, { useEffect, useState } from 'react';
import { Play, Pause, ArrowRight } from 'lucide-react';
import type { BiomechTemplate, ExerciseGuide } from '../types/gym';

interface BiomechanicalDemoProps {
  exercise: ExerciseGuide;
  compact?: boolean;
}

interface FrameSvgProps {
  template: BiomechTemplate;
  phase: 'start' | 'end';
  uid: string;
}

/**
 * Shared modest, full-coverage athletic figure styling:
 * Fit East Asian male athlete in his 20s wearing a standard full-coverage black athletic singlet,
 * dark knee-length athletic shorts, and cross-training sneakers.
 */
const SKIN = '#e0b896';
const HAIR = '#111827';
const SINGLET = '#172030';
const SINGLET_EDGE = '#334155';
const SHORTS = '#0f172a';
const SHOE = '#334155';
const SOLE = '#cbd5e1';

const AthleteHead: React.FC<{ cx: number; cy: number; r?: number; faceRight?: boolean }> = ({
  cx,
  cy,
  r = 9.5,
  faceRight = true,
}) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={SKIN} />
    {/* Short athletic dark hair */}
    <path
      d={
        faceRight
          ? `M ${cx - r} ${cy - 1} A ${r} ${r} 0 0 1 ${cx + r * 0.9} ${cy - 3} Q ${cx + 2} ${cy - r - 2} ${cx - r * 0.8} ${cy - 3} Z`
          : `M ${cx + r} ${cy - 1} A ${r} ${r} 0 0 0 ${cx - r * 0.9} ${cy - 3} Q ${cx - 2} ${cy - r - 2} ${cx + r * 0.8} ${cy - 3} Z`
      }
      fill={HAIR}
    />
    {/* Subtle profile brow/eye */}
    <circle cx={cx + (faceRight ? r * 0.48 : -r * 0.48)} cy={cy - 1} r="1.2" fill="#1e293b" />
  </g>
);

const MotionArrow: React.FC<{
  x1: number | string;
  y1: number | string;
  x2: number | string;
  y2: number | string;
  phase: 'start' | 'end';
  uid: string;
}> = ({ x1, y1, x2, y2, phase, uid }) => (
  <line
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
    stroke={phase === 'end' ? '#10b981' : '#38bdf8'}
    strokeWidth="2.8"
    strokeDasharray={phase === 'start' ? '4 3' : undefined}
    markerEnd={`url(#arrow-${uid}-${phase})`}
    strokeLinecap="round"
  />
);

const SceneSvg: React.FC<FrameSvgProps> = ({ template, phase, uid }) => {
  const isEnd = phase === 'end';
  const activeColor = isEnd ? '#10b981' : '#38bdf8';

  return (
    <svg
      viewBox="0 0 240 164"
      className="h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bg-${uid}-${phase}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#162235" />
        </linearGradient>
        <marker
          id={`arrow-${uid}-${phase}`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill={activeColor} />
        </marker>
      </defs>

      {/* Punggol ActiveSG Gym L2 subtle studio backdrop */}
      <rect width="240" height="164" fill={`url(#bg-${uid}-${phase})`} />
      <g stroke="#1e293b" strokeWidth="0.7" opacity="0.75">
        <line x1="0" y1="138" x2="240" y2="138" stroke="#334155" strokeWidth="1.5" />
        <line x1="48" y1="14" x2="48" y2="138" strokeDasharray="3 4" />
        <line x1="120" y1="14" x2="120" y2="138" strokeDasharray="3 4" />
        <line x1="192" y1="14" x2="192" y2="138" strokeDasharray="3 4" />
        {/* Window bay accent */}
        <rect x="16" y="16" width="208" height="3" rx="1.5" fill="#1e293b" opacity="0.6" />
      </g>

      {/* ========= 1. SEATED LEG PRESS ========= */}
      {template === 'seated-leg-press' && (
        <g>
          {/* Machine frame */}
          <path d="M 44 58 L 54 106 L 102 106 M 56 106 L 56 138 M 100 106 L 100 138 M 120 132 L 194 132 M 186 58 L 186 138" stroke="#475569" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="54" cy="108" r="3" fill="#eab308" />
          {/* Sliding footplate */}
          <line x1={isEnd ? 174 : 146} y1="62" x2={isEnd ? 178 : 150} y2="108" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
          {/* Athlete */}
          <AthleteHead cx={58} cy={52} />
          {/* Torso in full-coverage black singlet */}
          <path d="M 55 62 L 73 66 L 82 99 L 62 100 Z" fill={SINGLET} stroke={SINGLET_EDGE} strokeWidth="1" />
          {/* Shorts & thigh */}
          <line x1="74" y1="98" x2={isEnd ? 122 : 108} y2={isEnd ? 92 : 76} stroke={SHORTS} strokeWidth="17" strokeLinecap="round" />
          {/* Calf */}
          <line x1={isEnd ? 122 : 108} y1={isEnd ? 92 : 76} x2={isEnd ? 168 : 142} y2={isEnd ? 84 : 84} stroke={SKIN} strokeWidth="11" strokeLinecap="round" />
          {/* Sneaker */}
          <rect x={isEnd ? 164 : 138} y="73" width="8" height="20" rx="3" fill={SHOE} />
          <rect x={isEnd ? 170 : 144} y="73" width="3" height="20" rx="1" fill={SOLE} />
          {/* Arm gripping side handle */}
          <line x1="65" y1="70" x2="88" y2="95" stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
          {/* Force ring on quad */}
          <circle cx={isEnd ? 112 : 95} cy={isEnd ? 94 : 84} r="5" fill={activeColor} opacity="0.28" />
          <MotionArrow x1={isEnd ? 132 : 168} y1="52" x2={isEnd ? 176 : 136} y2="52" phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 2. 45° ANGLED LEG PRESS ========= */}
      {template === 'angled-leg-press' && (
        <g>
          {/* 45 deg sled frame */}
          <line x1="48" y1="88" x2="178" y2="18" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <path d="M 48 138 L 48 92 L 96 116 M 112 122 L 112 138 M 170 28 L 170 138" stroke="#475569" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="94" cy="116" r="3" fill="#eab308" />
          {/* Footplate */}
          <line
            x1={isEnd ? 156 : 122}
            y1={isEnd ? 40 : 62}
            x2={isEnd ? 178 : 144}
            y2={isEnd ? 74 : 96}
            stroke="#64748b"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Weight plate */}
          <circle cx={isEnd ? 148 : 114} cy={isEnd ? 56 : 78} r="10" fill="#1e293b" stroke="#64748b" strokeWidth="2.5" />
          {/* Athlete */}
          <AthleteHead cx={60} cy={80} />
          <path d="M 62 90 L 96 106 L 90 119 L 54 102 Z" fill={SINGLET} stroke={SINGLET_EDGE} strokeWidth="1" />
          {/* Thigh (shorts) */}
          <line x1="90" y1="108" x2={isEnd ? 128 : 108} y2={isEnd ? 84 : 68} stroke={SHORTS} strokeWidth="16" strokeLinecap="round" />
          {/* Lower leg */}
          <line x1={isEnd ? 128 : 108} y1={isEnd ? 84 : 68} x2={isEnd ? 160 : 128} y2={isEnd ? 60 : 78} stroke={SKIN} strokeWidth="11" strokeLinecap="round" />
          {/* Sneaker */}
          <path d={`M ${isEnd ? 156 : 122} ${isEnd ? 52 : 70} l 14 14 l -4 5 l -14 -14 Z`} fill={SHOE} />
          {/* Arm on handle */}
          <line x1="72" y1="98" x2="94" y2="112" stroke={SKIN} strokeWidth="7" strokeLinecap="round" />
          <MotionArrow x1={isEnd ? 124 : 152} y1={isEnd ? 48 : 28} x2={isEnd ? 156 : 122} y2={isEnd ? 26 : 48} phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 3. GHD HINGE / 4. BACK EXTENSION / CORE BENCH ========= */}
      {(template === 'ghd-hinge' || template === 'core-bench') && (
        <g>
          {/* Roman Chair / GHD Frame */}
          <line x1="56" y1="138" x2="180" y2="138" stroke="#475569" strokeWidth="5" />
          <line x1="68" y1="138" x2="68" y2="82" stroke="#475569" strokeWidth="5" />
          <line x1="134" y1="138" x2="118" y2="74" stroke="#475569" strokeWidth="5" />
          {/* Ankle roller */}
          <circle cx="64" cy="94" r="6" fill="#334155" stroke="#64748b" strokeWidth="2" />
          {/* Crescent thigh pad */}
          <ellipse cx="118" cy="74" rx="13" ry="9" fill="#334155" stroke="#eab308" strokeWidth="1.5" />
          {/* Legs */}
          <line x1="64" y1="100" x2="118" y2="78" stroke={SKIN} strokeWidth="11" strokeLinecap="round" />
          <line x1="92" y1="88" x2="124" y2="74" stroke={SHORTS} strokeWidth="16" strokeLinecap="round" />
          {/* Torso hinging up/down */}
          <line
            x1="124"
            y1="72"
            x2={isEnd ? 168 : 154}
            y2={isEnd ? 64 : 112}
            stroke={SINGLET}
            strokeWidth="19"
            strokeLinecap="round"
          />
          <AthleteHead cx={isEnd ? 178 : 159} cy={isEnd ? 60 : 122} />
          {/* Arms crossed on chest */}
          <line
            x1={isEnd ? 156 : 144}
            y1={isEnd ? 68 : 100}
            x2={isEnd ? 136 : 132}
            y2={isEnd ? 76 : 92}
            stroke={SKIN}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <MotionArrow x1="186" y1={isEnd ? 104 : 60} x2="186" y2={isEnd ? 60 : 104} phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 4. GLUTE KICKBACK ========= */}
      {template === 'glute-kickback' && (
        <g>
          <path d="M 60 138 L 60 66 L 106 82 M 60 138 L 190 138" stroke="#475569" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Chest pad */}
          <rect x="92" y="66" width="16" height="28" rx="6" transform="rotate(-18 100 80)" fill="#334155" stroke="#eab308" strokeWidth="1.5" />
          {/* Athlete leaning forward */}
          <AthleteHead cx={94} cy={48} />
          <line x1="94" y1="59" x2="118" y2="86" stroke={SINGLET} strokeWidth="18" strokeLinecap="round" />
          <line x1="88" y1="62" x2="72" y2="74" stroke={SKIN} strokeWidth="7" strokeLinecap="round" />
          {/* Standing leg */}
          <line x1="118" y1="86" x2="118" y2="114" stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          <line x1="118" y1="112" x2="118" y2="132" stroke={SKIN} strokeWidth="9.5" strokeLinecap="round" />
          <rect x="112" y="130" width="18" height="7" rx="3" fill={SHOE} />
          {/* Kicking leg */}
          <line x1="122" y1="86" x2={isEnd ? 168 : 132} y2={isEnd ? 76 : 112} stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          <line x1={isEnd ? 168 : 132} y1={isEnd ? 76 : 112} x2={isEnd ? 190 : 126} y2={isEnd ? 84 : 130} stroke={SKIN} strokeWidth="10" strokeLinecap="round" />
          {/* Moving footpad */}
          <rect x={isEnd ? 186 : 120} y={isEnd ? 80 : 122} width="12" height="8" rx="3" fill="#64748b" />
          <MotionArrow x1={isEnd ? 148 : 186} y1={isEnd ? 108 : 66} x2={isEnd ? 186 : 148} y2={isEnd ? 66 : 108} phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 5. LYING LEG CURL ========= */}
      {template === 'lying-leg-curl' && (
        <g>
          {/* Prone angled bench */}
          <path d="M 48 138 L 62 96 L 122 86 L 154 96 L 166 138" stroke="#475569" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="136" cy="96" r="4" fill="#eab308" />
          {/* Torso lying prone */}
          <AthleteHead cx={60} cy={76} faceRight={false} />
          <line x1="68" y1="84" x2="112" y2="79" stroke={SINGLET} strokeWidth="18" strokeLinecap="round" />
          {/* Grip arm */}
          <line x1="72" y1="86" x2="54" y2="106" stroke={SKIN} strokeWidth="7" strokeLinecap="round" />
          {/* Thighs */}
          <line x1="112" y1="79" x2="142" y2="90" stroke={SHORTS} strokeWidth="15" strokeLinecap="round" />
          {/* Lower leg curling up */}
          <line x1="142" y1="90" x2={isEnd ? 128 : 184} y2={isEnd ? 46 : 94} stroke={SKIN} strokeWidth="11" strokeLinecap="round" />
          {/* Ankle roller */}
          <circle cx={isEnd ? 132 : 184} cy={isEnd ? 56 : 86} r="6.5" fill="#64748b" />
          <MotionArrow x1={isEnd ? 176 : 146} y1={isEnd ? 76 : 44} x2={isEnd ? 146 : 176} y2={isEnd ? 44 : 76} phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 6. ABDUCTOR / ADDUCTOR (Front View) ========= */}
      {template === 'hip-ab-adductor' && (
        <g>
          {/* Backrest & seat */}
          <rect x="94" y="34" width="52" height="58" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="3" />
          <rect x="86" y="88" width="68" height="14" rx="5" fill="#334155" />
          <line x1="120" y1="102" x2="120" y2="138" stroke="#475569" strokeWidth="7" />
          {/* Athlete front */}
          <AthleteHead cx={120} cy={30} />
          <path d="M 96 42 L 144 42 L 140 84 L 100 84 Z" fill={SINGLET} stroke={SINGLET_EDGE} strokeWidth="1" />
          {/* Gripping side handles */}
          <line x1="94" y1="48" x2="82" y2="86" stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
          <line x1="146" y1="48" x2="158" y2="86" stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
          {/* Legs opening/closing */}
          <line x1="108" y1="88" x2={isEnd ? 70 : 106} y2="112" stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          <line x1="132" y1="88" x2={isEnd ? 170 : 134} y2="112" stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          {/* Calves/shoes */}
          <line x1={isEnd ? 70 : 106} y1="112" x2={isEnd ? 64 : 106} y2="134" stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          <line x1={isEnd ? 170 : 134} y1="112" x2={isEnd ? 176 : 134} y2="134" stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          {/* Knee pads */}
          <rect x={isEnd ? 62 : 95} y="102" width="7" height="14" rx="2.5" fill="#eab308" />
          <rect x={isEnd ? 171 : 138} y="102" width="7" height="14" rx="2.5" fill="#eab308" />
          <MotionArrow x1={isEnd ? 92 : 66} y1="122" x2={isEnd ? 60 : 94} y2="122" phase={phase} uid={uid} />
          <MotionArrow x1={isEnd ? 148 : 174} y1="122" x2={isEnd ? 180 : 146} y2="122" phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 7. PEC DECK FLY (Front View) ========= */}
      {template === 'pec-deck' && (
        <g>
          {/* Machine upright column */}
          <rect x="108" y="18" width="24" height="120" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
          <rect x="98" y="34" width="44" height="60" rx="7" fill="#273449" stroke="#475569" strokeWidth="2" />
          <rect x="92" y="92" width="56" height="12" rx="4" fill="#334155" />
          {/* Athlete */}
          <AthleteHead cx={120} cy={30} />
          <path d="M 96 42 L 144 42 L 140 86 L 100 86 Z" fill={SINGLET} stroke={SINGLET_EDGE} strokeWidth="1" />
          <line x1="106" y1="90" x2="104" y2="132" stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          <line x1="134" y1="90" x2="136" y2="132" stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          {/* Pivoting fly handles */}
          <line x1="112" y1="22" x2={isEnd ? 110 : 58} y2="60" stroke="#64748b" strokeWidth="4" />
          <line x1="128" y1="22" x2={isEnd ? 130 : 182} y2="60" stroke="#64748b" strokeWidth="4" />
          {/* Arms open vs closed */}
          <line x1="96" y1="48" x2={isEnd ? 110 : 60} y2={isEnd ? 56 : 58} stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          <line x1="144" y1="48" x2={isEnd ? 130 : 180} y2={isEnd ? 56 : 58} stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          <MotionArrow x1={isEnd ? 64 : 106} y1="74" x2={isEnd ? 104 : 66} y2="74" phase={phase} uid={uid} />
          <MotionArrow x1={isEnd ? 176 : 134} y1="74" x2={isEnd ? 136 : 174} y2="74" phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 8. T-BAR ROW & LOW ROW ========= */}
      {(template === 'tbar-row' || template === 'low-row') && (
        <g>
          <path d="M 52 138 L 194 138 M 148 138 L 148 68 M 96 138 L 96 98 L 122 98" stroke="#475569" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Chest pad */}
          <rect x="134" y="66" width="14" height="30" rx="5" fill="#334155" stroke="#eab308" strokeWidth="1.5" />
          {/* Athlete */}
          <AthleteHead cx={116} cy={52} />
          <line x1="112" y1="64" x2={template === 'low-row' ? 98 : 102} y2="96" stroke={SINGLET} strokeWidth="19" strokeLinecap="round" />
          <line x1="98" y1="98" x2="132" y2="114" stroke={SHORTS} strokeWidth="15" strokeLinecap="round" />
          <line x1="132" y1="114" x2="146" y2="132" stroke={SKIN} strokeWidth="10" strokeLinecap="round" />
          {/* Row lever bar */}
          <line x1="168" y1="126" x2={isEnd ? 112 : 162} y2={isEnd ? 78 : 74} stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
          {/* Arm pulling back */}
          <line x1="112" y1="68" x2={isEnd ? 84 : 140} y2={isEnd ? 80 : 76} stroke={SKIN} strokeWidth="8.5" strokeLinecap="round" />
          <line x1={isEnd ? 84 : 140} y1={isEnd ? 80 : 76} x2={isEnd ? 112 : 162} y2={isEnd ? 78 : 74} stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
          <MotionArrow x1={isEnd ? 158 : 104} y1="44" x2={isEnd ? 104 : 158} y2="44" phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 9. LAT PULLDOWN & 10. ASSISTED PULL-UP ========= */}
      {(template === 'lat-pulldown' || template === 'assisted-pullup') && (
        <g>
          {/* Tower frame */}
          <path d="M 60 138 L 180 138 M 162 138 L 162 18 L 116 18" stroke="#475569" strokeWidth="5" fill="none" strokeLinecap="round" />
          <line x1="116" y1="18" x2="116" y2={isEnd ? 56 : 32} stroke="#94a3b8" strokeWidth="2" />
          {/* Bar / Handles */}
          <line x1="88" y1={isEnd ? 56 : 32} x2="144" y2={isEnd ? 56 : 32} stroke="#cbd5e1" strokeWidth="4.5" strokeLinecap="round" />
          {template === 'lat-pulldown' ? (
            <>
              <rect x="86" y="96" width="52" height="11" rx="4" fill="#334155" />
              <rect x="112" y="80" width="22" height="8" rx="4" fill="#eab308" />
              <AthleteHead cx={112} cy={isEnd ? 46 : 44} />
              <path d="M 96 58 L 128 58 L 124 96 L 100 96 Z" fill={SINGLET} stroke={SINGLET_EDGE} strokeWidth="1" />
              <line x1="112" y1="98" x2="132" y2="112" stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
              <line x1="132" y1="112" x2="132" y2="134" stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
            </>
          ) : (
            <>
              {/* Assisted knee pad */}
              <rect x="96" y={isEnd ? 78 : 108} width="40" height="8" rx="4" fill="#eab308" />
              <AthleteHead cx={116} cy={isEnd ? 28 : 54} />
              <path d={`M 100 ${isEnd ? 39 : 65} L 132 ${isEnd ? 39 : 65} L 128 ${isEnd ? 74 : 100} L 104 ${isEnd ? 74 : 100} Z`} fill={SINGLET} stroke={SINGLET_EDGE} strokeWidth="1" />
              <line x1="116" y1={isEnd ? 74 : 100} x2="116" y2={isEnd ? 84 : 112} stroke={SHORTS} strokeWidth="16" strokeLinecap="round" />
            </>
          )}
          {/* Arms */}
          <line x1="98" y1={isEnd ? 60 : 58} x2={isEnd ? 82 : 90} y2={isEnd ? 74 : 36} stroke={SKIN} strokeWidth="8" strokeLinecap="round" />
          <line x1={isEnd ? 82 : 90} y1={isEnd ? 74 : 36} x2={isEnd ? 92 : 90} y2={isEnd ? 56 : 32} stroke={SKIN} strokeWidth="7" strokeLinecap="round" />
          <line x1="126" y1={isEnd ? 60 : 58} x2={isEnd ? 142 : 142} y2={isEnd ? 74 : 36} stroke={SKIN} strokeWidth="8" strokeLinecap="round" />
          <line x1={isEnd ? 142 : 142} y1={isEnd ? 74 : 36} x2={isEnd ? 138 : 142} y2={isEnd ? 56 : 32} stroke={SKIN} strokeWidth="7" strokeLinecap="round" />
          <MotionArrow x1="64" y1={isEnd ? 34 : 68} x2="64" y2={isEnd ? 68 : 34} phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 11. LATERAL RAISE MACHINE (Front View) ========= */}
      {template === 'lateral-raise' && (
        <g>
          <rect x="96" y="42" width="48" height="54" rx="7" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
          <rect x="90" y="92" width="60" height="12" rx="4" fill="#334155" />
          <AthleteHead cx={120} cy={34} />
          <path d="M 96 46 L 144 46 L 140 88 L 100 88 Z" fill={SINGLET} stroke={SINGLET_EDGE} strokeWidth="1" />
          <line x1="106" y1="92" x2="104" y2="134" stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          <line x1="134" y1="92" x2="136" y2="134" stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          {/* Arms + yellow elbow pads */}
          <line x1="96" y1="52" x2={isEnd ? 52 : 76} y2={isEnd ? 50 : 86} stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          <line x1="144" y1="52" x2={isEnd ? 188 : 164} y2={isEnd ? 50 : 86} stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          <circle cx={isEnd ? 66 : 82} cy={isEnd ? 52 : 78} r="5" fill="#eab308" />
          <circle cx={isEnd ? 174 : 158} cy={isEnd ? 52 : 78} r="5" fill="#eab308" />
          <MotionArrow x1={isEnd ? 58 : 48} y1={isEnd ? 84 : 44} x2={isEnd ? 48 : 58} y2={isEnd ? 44 : 84} phase={phase} uid={uid} />
          <MotionArrow x1={isEnd ? 182 : 192} y1={isEnd ? 84 : 44} x2={isEnd ? 192 : 182} y2={isEnd ? 44 : 84} phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 12. SHOULDER PRESS (Front View) ========= */}
      {template === 'shoulder-press' && (
        <g>
          <rect x="96" y="46" width="48" height="52" rx="7" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
          <rect x="90" y="92" width="60" height="12" rx="4" fill="#334155" />
          <AthleteHead cx={120} cy={38} />
          <path d="M 96 50 L 144 50 L 140 88 L 100 88 Z" fill={SINGLET} stroke={SINGLET_EDGE} strokeWidth="1" />
          <line x1="106" y1="92" x2="104" y2="134" stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          <line x1="134" y1="92" x2="136" y2="134" stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          {/* Arms pressing overhead */}
          <line x1="94" y1="54" x2={isEnd ? 84 : 74} y2={isEnd ? 34 : 58} stroke={SKIN} strokeWidth="8.5" strokeLinecap="round" />
          <line x1={isEnd ? 84 : 74} y1={isEnd ? 34 : 58} x2={isEnd ? 96 : 74} y2={isEnd ? 16 : 42} stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
          <line x1="146" y1="54" x2={isEnd ? 156 : 166} y2={isEnd ? 34 : 58} stroke={SKIN} strokeWidth="8.5" strokeLinecap="round" />
          <line x1={isEnd ? 156 : 166} y1={isEnd ? 34 : 58} x2={isEnd ? 144 : 166} y2={isEnd ? 16 : 42} stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
          <line x1={isEnd ? 86 : 64} y1={isEnd ? 16 : 40} x2={isEnd ? 104 : 84} y2={isEnd ? 16 : 40} stroke="#eab308" strokeWidth="5" strokeLinecap="round" />
          <line x1={isEnd ? 136 : 156} y1={isEnd ? 16 : 40} x2={isEnd ? 154 : 176} y2={isEnd ? 16 : 40} stroke="#eab308" strokeWidth="5" strokeLinecap="round" />
          <MotionArrow x1="56" y1={isEnd ? 48 : 22} x2="56" y2={isEnd ? 22 : 48} phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 13. CABLE STATION ========= */}
      {template === 'cable-station' && (
        <g>
          <rect x="46" y="16" width="16" height="122" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
          <circle cx="62" cy="54" r="5" fill="#eab308" />
          {/* Cable line */}
          <line x1="62" y1="54" x2={isEnd ? 168 : 112} y2={isEnd ? 64 : 60} stroke="#94a3b8" strokeWidth="2.5" />
          {/* Athlete */}
          <AthleteHead cx={116} cy={38} />
          <path d="M 102 50 L 130 50 L 126 88 L 106 88 Z" fill={SINGLET} stroke={SINGLET_EDGE} strokeWidth="1" />
          <line x1="112" y1="88" x2="100" y2="132" stroke={SHORTS} strokeWidth="13" strokeLinecap="round" />
          <line x1="122" y1="88" x2="136" y2="132" stroke={SHORTS} strokeWidth="13" strokeLinecap="round" />
          <line x1="100" y1="118" x2="98" y2="132" stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          <line x1="134" y1="118" x2="138" y2="132" stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          {/* Arm sweeping */}
          <line x1="118" y1="56" x2={isEnd ? 168 : 112} y2={isEnd ? 64 : 60} stroke={SKIN} strokeWidth="8.5" strokeLinecap="round" />
          <MotionArrow x1={isEnd ? 116 : 168} y1="36" x2={isEnd ? 168 : 116} y2="36" phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 14. POWER RACK SQUAT ========= */}
      {template === 'power-rack-squat' && (
        <g>
          {/* Power rack uprights & safety bars */}
          <line x1="66" y1="14" x2="66" y2="138" stroke="#475569" strokeWidth="5" />
          <line x1="174" y1="14" x2="174" y2="138" stroke="#475569" strokeWidth="5" />
          <line x1="66" y1="98" x2="174" y2="98" stroke="#eab308" strokeWidth="3.5" strokeDasharray="6 3" />
          {/* Athlete squatting */}
          <AthleteHead cx={isEnd ? 120 : 124} cy={isEnd ? 34 : 58} />
          {/* Bar across shoulders */}
          <line x1="88" y1={isEnd ? 46 : 70} x2="152" y2={isEnd ? 46 : 70} stroke="#cbd5e1" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="88" cy={isEnd ? 46 : 70} r="10" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" />
          <circle cx="152" cy={isEnd ? 46 : 70} r="10" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" />
          <line x1={isEnd ? 120 : 124} y1={isEnd ? 46 : 70} x2={isEnd ? 118 : 108} y2={isEnd ? 84 : 100} stroke={SINGLET} strokeWidth="20" strokeLinecap="round" />
          <line x1={isEnd ? 118 : 108} y1={isEnd ? 84 : 100} x2={isEnd ? 120 : 136} y2={isEnd ? 108 : 102} stroke={SHORTS} strokeWidth="15" strokeLinecap="round" />
          <line x1={isEnd ? 120 : 136} y1={isEnd ? 108 : 102} x2="122" y2="133" stroke={SKIN} strokeWidth="10" strokeLinecap="round" />
          <MotionArrow x1="48" y1={isEnd ? 76 : 42} x2="48" y2={isEnd ? 42 : 76} phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 15. PREACHER CURL ========= */}
      {template === 'preacher-curl' && (
        <g>
          <path d="M 60 138 L 160 138 M 82 138 L 82 100 L 106 100 M 134 138 L 122 72" stroke="#475569" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Angled preacher pad */}
          <line x1="112" y1="62" x2="146" y2="96" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
          <AthleteHead cx={94} cy={46} />
          <line x1="94" y1="58" x2="94" y2="96" stroke={SINGLET} strokeWidth="18" strokeLinecap="round" />
          <line x1="96" y1="98" x2="128" y2="112" stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          <line x1="128" y1="112" x2="132" y2="134" stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          {/* Upper arm glued to pad */}
          <line x1="104" y1="64" x2="134" y2="92" stroke={SKIN} strokeWidth="8.5" strokeLinecap="round" />
          {/* Forearm curling up */}
          <line x1="134" y1="92" x2={isEnd ? 116 : 162} y2={isEnd ? 58 : 108} stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
          <circle cx={isEnd ? 116 : 162} cy={isEnd ? 58 : 108} r="5.5" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
          <MotionArrow x1={isEnd ? 168 : 128} y1={isEnd ? 92 : 52} x2={isEnd ? 132 : 168} y2={isEnd ? 54 : 92} phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 16. BENCH PRESS ========= */}
      {template === 'bench-press' && (
        <g>
          <path d="M 52 138 L 52 104 L 180 104 M 168 104 L 168 138" stroke="#475569" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Back cushion slight incline */}
          <line x1="60" y1="90" x2="126" y2="100" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
          <AthleteHead cx={66} cy={78} />
          <line x1="74" y1="88" x2="122" y2="95" stroke={SINGLET} strokeWidth="18" strokeLinecap="round" />
          <line x1="122" y1="96" x2="152" y2="102" stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          <line x1="152" y1="102" x2="156" y2="132" stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          {/* Arm pressing up */}
          <line x1="90" y1="86" x2={isEnd ? 94 : 112} y2={isEnd ? 40 : 78} stroke={SKIN} strokeWidth="8.5" strokeLinecap="round" />
          {/* Dumbbell */}
          <rect x={isEnd ? 84 : 102} y={isEnd ? 34 : 72} width="20" height="10" rx="3" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
          <MotionArrow x1={isEnd ? 132 : 132} y1={isEnd ? 78 : 34} x2={isEnd ? 132 : 132} y2={isEnd ? 34 : 78} phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 17. FREE WEIGHT HINGE / LIFT ========= */}
      {template === 'free-weight-lift' && (
        <g>
          <AthleteHead cx={isEnd ? 120 : 148} cy={isEnd ? 34 : 56} />
          <line x1={isEnd ? 120 : 142} y1={isEnd ? 46 : 66} x2={isEnd ? 118 : 100} y2={isEnd ? 82 : 84} stroke={SINGLET} strokeWidth="20" strokeLinecap="round" />
          <line x1={isEnd ? 118 : 100} y1={isEnd ? 82 : 84} x2="116" y2="110" stroke={SHORTS} strokeWidth="15" strokeLinecap="round" />
          <line x1="116" y1="110" x2="120" y2="133" stroke={SKIN} strokeWidth="10" strokeLinecap="round" />
          <line x1={isEnd ? 120 : 136} y1={isEnd ? 54 : 70} x2={isEnd ? 132 : 134} y2={isEnd ? 86 : 116} stroke={SKIN} strokeWidth="8" strokeLinecap="round" />
          {/* Barbell / Kettlebell plate */}
          <circle cx={isEnd ? 132 : 134} cy={isEnd ? 92 : 122} r="10" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" />
          <MotionArrow x1="176" y1={isEnd ? 94 : 48} x2="176" y2={isEnd ? 48 : 94} phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 18. SLED PUSH ========= */}
      {template === 'sled-push' && (
        <g>
          {/* Green turf stripe */}
          <rect x="0" y="132" width="240" height="8" fill="#064e3b" opacity="0.65" />
          {/* Sled base & poles */}
          <path d={`M ${isEnd ? 148 : 118} 130 L ${isEnd ? 204 : 174} 130 M ${isEnd ? 156 : 126} 130 L ${isEnd ? 156 : 126} 68`} stroke="#475569" strokeWidth="6" fill="none" strokeLinecap="round" />
          <rect x={isEnd ? 168 : 138} y="114" width="24" height="12" rx="2" fill="#0f172a" stroke="#eab308" strokeWidth="2" />
          {/* Athlete leaning 45 deg pushing */}
          <AthleteHead cx={isEnd ? 114 : 84} cy={62} />
          <line x1={isEnd ? 112 : 82} y1="74" x2={isEnd ? 84 : 54} y2="100" stroke={SINGLET} strokeWidth="18" strokeLinecap="round" />
          <line x1={isEnd ? 114 : 84} y1="74" x2={isEnd ? 154 : 124} y2="82" stroke={SKIN} strokeWidth="8" strokeLinecap="round" />
          <line x1={isEnd ? 84 : 54} y1="100" x2={isEnd ? 64 : 48} y2="132" stroke={SHORTS} strokeWidth="13" strokeLinecap="round" />
          <line x1={isEnd ? 88 : 58} y1="100" x2={isEnd ? 108 : 74} y2="128" stroke={SKIN} strokeWidth="9.5" strokeLinecap="round" />
          <MotionArrow x1="118" y1="36" x2="188" y2="36" phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 19. CARDIO ROWER ========= */}
      {template === 'cardio-rower' && (
        <g>
          {/* Flywheel & rail */}
          <circle cx="176" cy="96" r="20" fill="#1e293b" stroke="#475569" strokeWidth="4" />
          <line x1="48" y1="120" x2="176" y2="108" stroke="#64748b" strokeWidth="5" />
          <line x1="172" y1="112" x2="184" y2="136" stroke="#475569" strokeWidth="4" />
          {/* Seat */}
          <rect x={isEnd ? 68 : 114} y="108" width="18" height="6" rx="2" fill="#eab308" />
          {/* Athlete */}
          <AthleteHead cx={isEnd ? 70 : 126} cy={58} />
          <line x1={isEnd ? 74 : 122} y1="68" x2={isEnd ? 78 : 120} y2="104" stroke={SINGLET} strokeWidth="18" strokeLinecap="round" />
          {/* Legs bent (start) vs flat (end) */}
          <line x1={isEnd ? 80 : 120} y1="106" x2={isEnd ? 148 : 152} y2={isEnd ? 108 : 96} stroke={SHORTS} strokeWidth="13" strokeLinecap="round" />
          <line x1="150" y1={isEnd ? 108 : 96} x2="154" y2="114" stroke={SKIN} strokeWidth="8" strokeLinecap="round" />
          {/* Arms & chain */}
          <line x1={isEnd ? 76 : 122} y1="74" x2={isEnd ? 92 : 162} y2={isEnd ? 84 : 88} stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
          <line x1={isEnd ? 92 : 162} y1={isEnd ? 84 : 88} x2="172" y2="88" stroke="#94a3b8" strokeWidth="2" />
          <MotionArrow x1={isEnd ? 130 : 72} y1="36" x2={isEnd ? 72 : 130} y2="36" phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 20. CARDIO TREADMILL / STAIRMASTER ========= */}
      {template === 'cardio-treadmill-stair' && (
        <g>
          {/* Console & deck */}
          <path d="M 52 134 L 180 120 L 186 58 L 160 48" stroke="#475569" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="148" y="42" width="22" height="10" rx="3" transform="rotate(-18 159 47)" fill="#334155" stroke="#38bdf8" strokeWidth="1.5" />
          {/* Athlete striding */}
          <AthleteHead cx={116} cy={38} />
          <line x1="114" y1="50" x2="108" y2="86" stroke={SINGLET} strokeWidth="18" strokeLinecap="round" />
          <line x1="108" y1="86" x2={isEnd ? 132 : 90} y2="114" stroke={SHORTS} strokeWidth="13" strokeLinecap="round" />
          <line x1="108" y1="86" x2={isEnd ? 88 : 132} y2="114" stroke={SHORTS} strokeWidth="13" strokeLinecap="round" />
          <line x1={isEnd ? 132 : 90} y1="114" x2={isEnd ? 138 : 82} y2="128" stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          <line x1={isEnd ? 88 : 132} y1="114" x2={isEnd ? 80 : 138} y2="128" stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          <line x1="114" y1="58" x2={isEnd ? 132 : 100} y2="78" stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
          <MotionArrow x1="60" y1="78" x2="60" y2="38" phase={phase} uid={uid} />
        </g>
      )}

      {/* ========= 21. CARDIO BIKE / ELLIPTICAL ========= */}
      {template === 'cardio-bike-elliptical' && (
        <g>
          {/* Flywheel & frame */}
          <circle cx="152" cy="112" r="22" fill="#1e293b" stroke="#475569" strokeWidth="4" />
          <path d="M 88 134 L 152 112 L 156 64 L 140 56 M 88 134 L 96 90" stroke="#475569" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="82" y="84" width="24" height="6" rx="3" fill="#eab308" />
          {/* Athlete */}
          <AthleteHead cx={110} cy={38} />
          <line x1="108" y1="50" x2="94" y2="82" stroke={SINGLET} strokeWidth="18" strokeLinecap="round" />
          <line x1="108" y1="54" x2="146" y2="62" stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
          <line x1="94" y1="84" x2={isEnd ? 124 : 114} y2={isEnd ? 96 : 108} stroke={SHORTS} strokeWidth="14" strokeLinecap="round" />
          <line x1={isEnd ? 124 : 114} y1={isEnd ? 96 : 108} x2={isEnd ? 122 : 108} y2={isEnd ? 128 : 114} stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          {/* Pedal crank */}
          <circle cx="116" cy="114" r="14" fill="none" stroke={activeColor} strokeWidth="2.5" strokeDasharray="4 4" />
        </g>
      )}

      {/* ========= 22. FUNCTIONAL RIG / PLYO / ROPE / BALL ========= */}
      {template === 'functional-rig-acc' && (
        <g>
          {/* Rig frame or box silhouette */}
          <rect x="148" y="92" width="44" height="46" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="3" />
          <path d="M 46 138 L 46 28 L 106 28" stroke="#475569" strokeWidth="4" fill="none" opacity="0.55" />
          {/* Dynamic Athlete */}
          <AthleteHead cx={isEnd ? 168 : 98} cy={isEnd ? 32 : 52} />
          <line x1={isEnd ? 166 : 98} y1={isEnd ? 44 : 64} x2={isEnd ? 166 : 92} y2={isEnd ? 72 : 98} stroke={SINGLET} strokeWidth="18" strokeLinecap="round" />
          <line x1={isEnd ? 166 : 92} y1={isEnd ? 72 : 98} x2={isEnd ? 166 : 104} y2={isEnd ? 92 : 132} stroke={SHORTS} strokeWidth="13" strokeLinecap="round" />
          <line x1={isEnd ? 166 : 104} y1={isEnd ? 78 : 118} x2={isEnd ? 166 : 106} y2={isEnd ? 92 : 132} stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
          <line x1={isEnd ? 166 : 98} y1={isEnd ? 50 : 68} x2={isEnd ? 186 : 128} y2={isEnd ? 36 : 82} stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" />
          <MotionArrow x1={isEnd ? 104 : 158} y1={isEnd ? 76 : 48} x2={isEnd ? 158 : 104} y2={isEnd ? 48 : 76} phase={phase} uid={uid} />
        </g>
      )}
    </svg>
  );
};

export const BiomechanicalDemo: React.FC<BiomechanicalDemoProps> = ({
  exercise,
  compact = false,
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [activePhase, setActivePhase] = useState<'start' | 'end'>('start');

  useEffect(() => {
    if (!isAnimating) return;
    const timer = window.setInterval(() => {
      setActivePhase((prev) => (prev === 'start' ? 'end' : 'start'));
    }, 1350);
    return () => window.clearInterval(timer);
  }, [isAnimating]);

  const uid = exercise.id.replace(/[^a-z0-9]/gi, '');

  return (
    <div className="relative flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-slate-400">
          {exercise.directions.tempo} tempo · Punggol L2 Demo
        </span>
        <button
          type="button"
          onClick={() => setIsAnimating((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
            isAnimating
              ? 'bg-emerald-500 text-slate-950'
              : 'border border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700'
          }`}
          aria-pressed={isAnimating}
        >
          {isAnimating ? (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              Pause
            </>
          ) : (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              Animate
            </>
          )}
        </button>
      </div>

      {isAnimating ? (
        <div
          className={`relative overflow-hidden rounded-xl border border-emerald-500/40 bg-slate-950 ${
            compact ? 'h-40' : 'h-48'
          }`}
        >
          <SceneSvg template={exercise.template} phase={activePhase} uid={`${uid}-anim`} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/90 to-transparent px-3 pb-2 pt-6">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                activePhase === 'start'
                  ? 'bg-sky-500/25 text-sky-300'
                  : 'bg-emerald-500/25 text-emerald-300'
              }`}
            >
              {activePhase === 'start' ? '1. Start Position' : '2. Top Contraction'}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-1.5">
          <figure className="relative flex-1 overflow-hidden rounded-xl border border-sky-500/25 bg-slate-950">
            <div className={compact ? 'h-28' : 'h-36'}>
              <SceneSvg template={exercise.template} phase="start" uid={`${uid}-s`} />
            </div>
            <figcaption className="border-t border-slate-800/80 bg-slate-900/90 px-2 py-1 text-center text-[10px] font-bold tracking-wide text-sky-300">
              1. Start
            </figcaption>
          </figure>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
          <figure className="relative flex-1 overflow-hidden rounded-xl border border-emerald-500/30 bg-slate-950">
            <div className={compact ? 'h-28' : 'h-36'}>
              <SceneSvg template={exercise.template} phase="end" uid={`${uid}-e`} />
            </div>
            <figcaption className="border-t border-slate-800/80 bg-slate-900/90 px-2 py-1 text-center text-[10px] font-bold tracking-wide text-emerald-300">
              2. Peak
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
};
