# Code Standards — CARTT Platform

## General Principles
- **Modularity & Single Responsibility**: Each component, 3D model builder, and calculation utility must have a single clear purpose.
- **Root-Cause Resolution**: Fix issues at their root; never layer speculative CSS overrides or conditional monkey patches.
- **Anti-Slop Discipline**: Avoid AI clichés (no random purple gradients, no pill badge sandwiches, no fake telemetry tickers, no pulsating status dots).

## TypeScript Standards
- **Strict Typing Throughout**: Strict mode enabled. No `any` types; all equipment components, lesson steps, hotspots, and QA/QC records must use explicit interfaces defined in `src/types/cartt.ts`.
- **Standard Enums & Discriminated Unions**: State transitions (e.g. `SpatialMode = 'studio' | 'camera-ar' | 'webxr-ar' | 'webxr-vr'`, `RamState = 'open' | 'closed' | 'locked'`) must be modeled with clean discriminated unions.

## Three.js & Spatial Rendering Standards
- **Procedural PBR Materials**: Use `MeshStandardMaterial` or `MeshPhysicalMaterial` with calibrated `roughness` and `metalness`. High-contrast industrial safety red, cast iron steel, and brass fittings.
- **Resource Lifecycle Management**: Always dispose of geometries, materials, and canvas textures on unmount to prevent WebGL memory leaks.
- **Zero GC in Animation Loop**: Pre-allocate math helpers (`_vec3`, `_mat4`, `_raycaster`) at module scope. Never instantiate objects inside `requestAnimationFrame` or the render loop.
- **Universal Event Mapping**: Raycasting must target a designated interaction layer (`raycaster.layers`) so pointer events remain performant at 60+ FPS.

## Styling & Design System
- **Official Typography**:
  - Display & Section Headings: `font-serif` (`Lora`).
  - UI Prose, Buttons, & Labels: `font-sans` (`Roboto`).
  - Numbers, Gauges, & Telemetry: `font-mono tabular-nums` (`Roboto Mono`).
- **Official 10-Color CalGEM Palette**:
  - Dark Slate `#1D2731` (`--calgem-dark`), CalGEM Blue `#3B7EA1` (`--calgem-blue`), Pacific Cyan `#00B0DA` (`--calgem-cyan`), California Gold `#FDB515` (`--calgem-gold`), Safety Vermilion `#ED4E33` (`--calgem-orange`), Crimson Red `#BB2031` (`--calgem-red`), Flora Green `#779A3E` (`--calgem-green`), Slate Steel `#526370` (`--calgem-steel`), Light Mist `#EBF1F5` (`--calgem-mist`), Earth Khaki `#DDD5C7` (`--calgem-khaki`).
  - No hardcoded ad-hoc hex values; all components must use semantic tokens.

## File Organization
- `src/components/` — UI components (Dock, Header, Modals, Forms).
- `src/components/models/` — Procedural 3D model generators returning `THREE.Group`.
- `src/context/` — Global state contexts (`LessonContext.tsx`).
- `src/data/` — Regulatory protocols and default lesson configurations.
- `src/types/` — TypeScript type definitions.
- `src/utils/` — Web Audio synthesizer and physical calculation engines.
