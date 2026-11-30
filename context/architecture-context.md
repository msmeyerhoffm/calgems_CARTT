# Architecture Context — CARTT Platform

## Technology Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Framework** | React 19 + TypeScript + Vite | Modular UI component tree, hooks, and build pipeline |
| **Server** | Node.js + Express + tsx | Production-ready server hosting and development middleware |
| **Spatial 3D Engine** | Three.js (r160+) | Procedural PBR geometry, lighting rigs, raycasting, kinematics |
| **Spatial XR Bridge** | W3C WebXR Device API | Stereoscopic immersive sessions (`immersive-ar`, `immersive-vr`) |
| **Desktop AR Passthrough**| WebRTC `getUserMedia` | Live webcam background feed with planar perspective projection |
| **Styling & Design System**| Tailwind CSS (v4) | CalGEM 10-color system, typography tokens, layout math |
| **Audio Synthesis** | Web Audio API | Zero-dependency procedural hydraulic pump, hiss, and ram audio |
| **State & Persistence** | React Context + `localStorage` | Unidirectional lesson state, custom authoring, JSON export/import |

## System Boundaries & Directory Responsibilities

- `context/` — Master system documentation, architecture invariants, UI tokens, and visual app feature specs.
- `src/components/` — React UI components (Top Bar, Collapsible Bottom Dock, Modals, Telemetry HUD).
- `src/components/models/` — Dedicated procedural 3D Three.js geometry generators for each visual equipment twin (`BOPStackModel.ts`, `KoomeySkidModel.ts`, `WellAbandonmentModel.ts`, `WellheadTreeModel.ts`).
- `src/context/` — `LessonContext.tsx` providing global state for active lesson, spatial mode, equipment twin, authoring changes, and tool registry.
- `src/data/` — Authoritative regulatory data (`calgemProtocols.ts`, `defaultLessons.ts`, `qaqcChecklistData.ts`).
- `src/types/` — Strict TypeScript definitions (`cartt.ts`).
- `src/utils/` — Web Audio synthesizer (`audioSynth.ts`) and math helpers (Boyle's Law adiabatic expansion, accumulator drawdown).

## Spatial Subsystem & Viewport Pipeline

CARTT solves cross-platform compatibility (Mac, PC, mobile, headsets) through a 4-mode unified rendering pipeline:
```
                       ┌─────────────────────────┐
                       │   ThreeCanvas Component │
                       └────────────┬────────────┘
                                    │
           ┌────────────────────────┼────────────────────────┐
           │                        │                        │
┌──────────▼──────────┐  ┌──────────▼──────────┐  ┌──────────▼──────────┐
│ 1. 3D Studio Mode   │  │ 2. Desktop AR Mode  │  │ 3/4. WebXR AR / VR  │
│ - OrbitControls     │  │ - WebRTC Video Tag  │  │ - navigator.xr      │
│ - Studio Lighting   │  │ - Transparent GL    │  │ - 6DOF Controller   │
│ - Caliper Overlay   │  │ - Tabletop Reticle  │  │ - Rig Environment   │
└─────────────────────┘  └─────────────────────┘  └─────────────────────┘
```

## Storage Model & Data Flow
1. **Local State**: All active lesson progress, user QA/QC checklist entries, and simulated equipment configurations persist to browser `localStorage`.
2. **Portability**: The Trainer Authoring Engine includes full JSON Export / Import, enabling district supervisors to email lesson packages and custom tools to other trainers with zero cloud dependencies.
3. **Immutability of Core Assets**: Default CalGEM reference lessons and 3D schematics are hardcoded as immutable templates that can be cloned and modified into custom district drills.

## Invariants
1. **Zero External 3D/Audio Asset Dependencies**: All 3D meshes and sound effects must be procedurally generated in code to ensure 100% uptime with zero 404 broken asset risks.
2. **Decoupled Kinematics**: 3D equipment models must never depend on the active spatial mode (Studio, AR, or VR)—the same valves, rams, and levers respond to mouse, touch, or VR controller raycast events identically.
3. **CalGEM Regulatory Fidelity**: All pre-loaded pressure values, test intervals, tag weights (3,000 lbs), and plug tolerances (5%) must match California Title 14 CCR and DOGGR Manual M07 verbatim.
4. **Unobstructed 3D Viewport**: All UI overlays must conform to the Collapsible Bottom Dock contract, preserving a 100% clean view of the 3D machinery.
