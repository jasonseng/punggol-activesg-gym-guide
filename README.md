# Punggol ActiveSG Gym — Biomechanics Guide & Workout Planner

Mobile-optimized Progressive Web App (PWA) covering all **42 stations and equipment sets** at **Punggol ActiveSG Gym (Level 2, Punggol Sport Centre)**.

**Live App:** https://jasonseng.github.io/punggol-activesg-gym-guide/

## Features

- **Complete 42-Station Inventory:** Legs, Chest (plus compound bench/cable pairings), Back, Shoulders, Cables, Free Weights, Cardio, and Accessories / Functional tools with exact Punggol ActiveSG unit counts.
- **Interactive Biomechanical Demo Cards:** Side-by-side and tempo-animated `1. Start Position → 2. Top Contraction` vector demonstrations featuring a consistent athletic male athlete model in standard full-coverage black athletic singlet, dark knee-length gym shorts, and cross-training shoes, complete with eccentric/concentric motion arrows and active joint vectors.
- **Anterior & Posterior Muscle Map:** Every station highlights primary (`emerald`) and secondary (`amber`) target muscles on an accessible SVG anatomy diagram.
- **Detailed Biomechanics Dialog:** Native `<dialog>` guide with interactive floor **Equipment Setup Checklist**, 3-phase tempo-cued execution directions, 2 **Common Errors & Fixes**, and 1-tap **Busy Gym Alternative** jumps within Punggol ActiveSG's exact inventory.
- **Workout Planner & Live Rest Timer:** 1-tap Push, Pull, Legs, and Full Body templates, custom builder saved to `localStorage`, in-place busy-machine swapping, set completion tracking, rest timer countdown bar, and clipboard summary export.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
VITE_BASE_PATH=./ npm run build
npm run preview
```

Automatically deployed to GitHub Pages via `.github/workflows/deploy.yml` on every push to `main`.
