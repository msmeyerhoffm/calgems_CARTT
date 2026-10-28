# AI Workflow Rules — CARTT Platform

## Approach
This project is built using the **AI-Driven Developer's Playbook** and the **Six-File Context System**. All implementation must strictly align with documented architecture, visual specs, and regulatory standards. Never invent speculative features, imaginary California code sections, or unrequested UI widgets.

## Scoping Rules
- Work in focused, verifiable units aligned with `context/feature-specs/`.
- Ensure each unit produces a testable, end-to-end working capability before advancing.
- Do not make speculative edits across unrelated system boundaries in a single turn.

## Verification Checklist Before Completing Work
1. Code compiles cleanly with zero TypeScript errors via `compile_applet`.
2. All interactive buttons, levers, tabs, and modals have working event handlers (no dead clicks).
3. 3D WebGL scenes render at 60 FPS with zero console warnings.
4. Lora and Roboto fonts are used consistently.
5. Official 10-color CalGEM palette is applied without rogue colors.
6. `context/progress-tracker.md` is updated with completed items and current state.

## Protected Files
- `context/` master files must only be updated when architectural decisions or scope changes occur.
- Never delete or corrupt generated image assets in `/src/assets/images/`.
