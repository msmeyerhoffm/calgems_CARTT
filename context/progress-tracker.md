# Progress Tracker — CARTT Platform

## Current Phase
Phase 3 — Verified & Ready for Field Testing (Multi-Participant & Onboarding Capabilities Active)

## Current Goal
Provide multi-participant classroom onboarding, persona switching, and instructor management.

## Completed
- [x] Initial requirement clarification (AR camera passthrough, CalGEM 14 CCR protocols, 3 levels of control, Lora/Roboto fonts, 10-color palette).
- [x] Generated 7 high-fidelity prototype visualizations and embedded them into `/src/assets/images/` and `/public/assets/images/`.
- [x] Initialized Six-File Context System:
  - `context/project-overview.md`
  - `context/architecture-context.md`
  - `context/code-standards.md`
  - `context/ai-workflow-rules.md`
  - `context/ui-context.md`
  - `context/progress-tracker.md`
- [x] Created all visual equipment feature specs in `context/feature-specs/` (BOPE, Wellbore Abandonment, Wellhead, Environmental, UIC).
- [x] Created root `AGENTS.md` entry point.
- [x] Implemented `src/types/cartt.ts` with strict TypeScript types for all spatial modes, equipment twins, lessons, and QA/QC forms.
- [x] Implemented Web Audio procedural synthesizer `src/utils/audioSynth.ts` (ram slams, hissing, pumps, alerts).
- [x] Constructed procedural 3D BOPE stack (`BOPStackModel.ts`) matching user's schematic.
- [x] Constructed procedural 3D Koomey accumulator skid (`KoomeySkidModel.ts`) with 16 bottles, cutaway bladder, triplex pump, and 4-way valve levers.
- [x] Constructed procedural 3D Subsurface Wellbore Abandonment model (`WellAbandonmentModel.ts`) with geological strata, casing strings, Class G cement plugs, and 3,000 lb tag weight indicator.
- [x] Implemented cross-platform WebXR & Desktop Camera AR canvas (`ThreeCanvas.tsx`) supporting 3D Studio, Desktop Webcam AR, WebXR AR, and Immersive VR with 360° rig floor.
- [x] Built interactive 5-step 2-minute accumulator drawdown drill (`AccumulatorTestPanel.tsx`) and Boyle's Law adiabatic physics calculator.
- [x] Built Trainer Authoring Engine & Fault Injection modal (`LessonAuthoringModal.tsx`) with JSON curriculum export/import.
- [x] Built official CalGEM Field Engineer QA/QC Review Checklist modal (`QAQCChecklistModal.tsx`) supporting the FCP SOP with WellSTAR ID tracking, scoring, and JSON export.
- [x] Built in-app Prototype Concept Gallery modal (`PrototypeGalleryModal.tsx`) showcasing all 7 high-resolution renders.
- [x] Built pluggable Equipment Toolbox drawer (`ToolboxDrawer.tsx`) supporting ultrasonic gauges, digital transducers, and new sensor registration.
- [x] **Added Participant vs. Trainer Role Modes (`Header.tsx` and `LessonContext.tsx`)**: Instant toggle between Trainee Participant View and Trainer Console.
- [x] **Added Classroom Session & Attendee Manager (`ClassroomSessionModal.tsx`)**:
  - Live attendee roster displaying spatial viewport mode, lesson step, drawdown test status, and telemetry.
  - "View As Attendee" persona switcher allowing anyone to preview any student's screen in AR/VR/Studio.
  - "Add Single Attendee" (Name, State Email, Role, CalGEM District).
  - "Bulk Import Roster" via CSV paste.
  - "Classroom Broadcast" to send immediate supervisory alerts across student screens.
  - "Force Step Sync" to synchronize all students to a target drill step.
- [x] **Added Participant Mode Floating Banner (`ParticipantBanner.tsx`)**:
  - Shows active attendee identity, district badge, session code, and quick persona switcher.
  - Displays real-time instructor broadcast banners with dismissal.
- [x] **Added Interactive BOPE Nipple-Up (Wellhead Installation) Sandbox**:
  - Procedural 3D model `BOPNippleUpModel.ts` with rig traveling block, 4-leg wire rope slings, casinghead spool (11" 5,000 psi API 6BX), and 4 vertical alignment guide pins.
  - Interactive freeform sandbox controls `NippleUpControlDock.tsx`: traveling block hoist winch slider (0–12 ft), lateral displacement (X & Z), and angular tilt (pitch & roll).
  - API BX-154 octagonal steel ring gasket inspection and groove dry-seating verification.
  - 12-stud API cross-star pattern torque sequence ($1 \rightarrow 7 \rightarrow 4 \rightarrow 10 \rightarrow 2 \rightarrow 8 \rightarrow 5 \rightarrow 11 \rightarrow 3 \rightarrow 9 \rightarrow 6 \rightarrow 12$) to 1,450 ft-lbs with digital torque wrench readout.
  - Drill-pipe retrievable BOPE test plug placement inside casinghead bowl.
  - CalGEM 14 CCR § 1722.5 initial connection pressure test witnessing (250 psi low / 5,000 psi high).
  - Pre-loaded lesson `lesson_bope_nipple_up` added to `defaultLessons.ts`.
  - Feature spec `context/feature-specs/06-bope-nipple-up-installation.md` created.
- [x] **Added Mobile Phone Preview & AR Suite**:
  - `MobileQRModal.tsx` in top header: instant high-contrast SVG QR code pointing to live preview URL (`https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app`) with 1-click link copy and classroom session passkey sync.
  - Mobile touch gestures (1-finger orbit, 2-finger pinch zoom, 2-finger pan) enabled in `ThreeCanvas.tsx`.
  - DeviceOrientation gyroscopic look-around mode ("Gyro Look" toggle) with iOS Safari `requestPermission` support for 360° walkaround equipment inspection on smartphones.
- [x] Clean compilation verified with `compile_applet` and `lint_applet` (`tsc --noEmit`).

## Session Notes
- Application runs at port 3000.
- All controls verified and responsive across mouse, touch, mobile gyro, and spatial XR inputs.
