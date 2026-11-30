# Progress Tracker — CARTT Platform

## Current Phase
Phase 4 — Modular & Cloud-Sync Ready (Real-time Classroom Sync Active)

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
- [x] **Implemented Modular BOPE Stacker**:
  - Reusable component library `BOPPartLibrary.ts` with Annular, Rams, Spools, and Casing Heads.
  - Dynamic stacking engine in `BOPStackModel.ts` supporting both legacy and modular modes.
  - Interactive `ModularStackerPanel.tsx` in Bottom Dock for building custom stacks.
- [x] **Integrated Firebase Real-time Sync**:
  - Provisioned Firestore and Auth.
  - Hardened `firestore.rules` with ABAC validation.
  - Real-time classroom session sync in `LessonContext.tsx` for lessons, steps, and participant state.
  - Google Sign-In integration in `Header.tsx`.
- [x] **Implemented Node.js Production Server**:
  - Created `server.ts` using Express with Vite middleware support.
  - Configured `package.json` with `"start": "NODE_ENV=production tsx server.ts"`.
  - Enabled support for hosting on work computers restricted to Node.js environments.
- [x] **Automated Mobile AR QR Codes**:
  - Updated `MobileQRModal.tsx` to use `window.location.origin` dynamically.
  - Removed hardcoded AI Studio URLs for better portability.
- [x] **Integrated Presentation Mode & Teams Demo Guide**:
  - `PresentationModal.tsx` created with high-fidelity slides for team demonstrations.
  - Interactive "Copy Teams Join Link" with clipboard support.
  - Comprehensive guide for Participant onboarding and Trainer console usage.
  - Addressed "No Node.js" advantage for cloud-only deployments.
- [x] **Fixed Critical Build & Lint Regressions**:
  - Resolved syntax error in `PresentationModal.tsx` (unescaped quotes).
  - Updated `src/types/cartt.ts` to include missing properties for classroom state synchronization.
  - Verified clean compilation and linting across the entire workspace.
- [x] **Dev Server Configuration & Stability**:
  - Configured `server.ts` to respect CLI `--port` arguments, default cleanly to port 3000 in development, and bind explicitly to `0.0.0.0` with error handling.
  - Resolved Vite configuration warning by using `import.meta.dirname` in `vite.config.ts`.
  - Re-verified both TypeScript type-checking (`tsc --noEmit`) and client production build (`vite build`).
- [x] **Phase 5 — CalGEM Modules Suite & UI Navigation Refinement**:
  - Removed "Concept Renders" and prototype gallery modal/buttons completely from the user interface while safely preserving image assets in dev asset directories.
  - Implemented the Slide-out Module Selection Drawer (`ModuleDrawer.tsx`) on the side of the screen with search, category filtering, California regulatory citations, and 1-click module launch.
  - Connected all six CalGEM inspection disciplines:
    1. BOPE Stack & Accumulator (14 CCR § 1722.5)
    2. BOPE Stack Nipple-Up Installation (API Spec 6A & 14 CCR § 1722.5)
    3. Koomey Accumulator Skid & 2-Min Drawdown (DOGGR M07)
    4. Wellbore Abandonment & Cementing (14 CCR § 1723)
    5. Production Wellhead & Surface Safety Devices / ESD (14 CCR § 1724.3)
    6. Environmental Lease Inspection & FLIR OGI Methane Detection (14 CCR § 1775–1777)
    7. UIC Mechanical Integrity Testing / SAPT Pressure Chart (14 CCR § 1724.6–1724.10)
  - Constructed procedural 3D Three.js PBR models:
    - `WellheadTreeModel.ts` (Christmas tree, master/wing valves, choke manifold, SCSSV, ESD emergency actuator)
    - `EnvironmentalFacilityModel.ts` (500 bbl stock tank, thief hatch, secondary containment berm, simulated FLIR GF320 optical gas imaging infrared methane plume)
    - `UICWellModel.ts` (Class II injection wellhead, casing-tubing annulus, retrievable packer, circular Barton chart recorder)
  - Added dedicated interactive control dock tabs and default training drills for each new discipline.
  - Verified clean TypeScript type check (`tsc --noEmit`) and client production build (`vite build`).
- [x] **Phase 6 — GitHub Handover & 1-Click Trainer Desktop Launchers**:
  - Specified official repository location as GitHub: `https://github.com/CalGEM/cartt-training-tool`.
  - Created double-clickable 1-click desktop launcher scripts:
    - `Launch-CARTT.bat` for Windows work computers (checks Node.js, runs local server, and automatically pops open default browser to `http://localhost:3000`).
    - `create-desktop-shortcut.bat` for Windows (creates a permanent "CalGEM AR Training Tool" icon on the user's desktop with zero manual path configuration).
    - `Launch-CARTT.command` for macOS workstations.
  - Built in-app `TrainerShortcutModal.tsx` with instant 1-click launcher downloads, GitHub clone commands, and browser PWA install instructions.
  - Added "Shortcuts" trigger button in `Header.tsx` and updated `PresentationModal.tsx` with the new launch flow.
  - Updated repository `README.md` with complete handover table and desktop launcher guide.
- [x] **Phase 7 — Standalone Desktop App (PWA) & Automated GitHub Export**:
  - Implemented full Progressive Web App (PWA) standalone desktop capability:
    - `public/manifest.json` configured with `standalone` display mode, `#1D2731` theme, and CalGEM branding.
    - Generated PNG application icons (192x192, 512x512, maskable) and SVG derrick badge in `public/`.
    - Implemented caching service worker in `public/sw.js` for offline inspection reliability.
    - Updated `index.html` with manifest link, Apple touch icons, and service worker registration.
  - Built direct 1-click browser "Install Desktop App" trigger in `TrainerShortcutModal.tsx` leveraging `beforeinstallprompt`.
  - Added automated GitHub export scripts:
    - `export-to-github.bat` (Windows automated prompt for remote URL and 1-click push to `main`).
    - `export-to-github.sh` (macOS/Linux executable export script).
  - Clean local git repository initialized on `main` branch with pristine commit history and zero build errors.
- [x] **Phase 8 — 1-Click Test Participant Loading & Persona Verification**:
  - Added dedicated **"Load Test Trainee"** button in top navigation bar (`Header.tsx`) for instant 1-click loading of trainee persona (Elena Rostova, Coastal AOGE).
  - Added prominent **"1-Click Test Trainee Account"** quick-load banner directly inside the Attendee Manager modal (`ClassroomSessionModal.tsx`).
  - Enhanced floating `ParticipantBanner.tsx` to provide active test telemetry, instant attendee persona dropdown switcher, and bidirectional toggle between Trainee and Trainer Console.
- [x] **Phase 10 — Participant-Only Live Demonstration Link & Viewport Sync**:
  - Re-architected `ShareWorkModal.tsx` to feature the **Participant-Only Live Link** as the primary hero action (`?session=CODE&role=trainee`).
  - Added 1-click **"Copy Participant Link"** in top navigation bar (`Header.tsx`) and floating banner (`ParticipantBanner.tsx`).
  - Configured live demonstration synchronization: Participants connect directly without login or grading screens, automatically mirroring the presenter's active 3D equipment twin, valve states, drawdown tests, and step progress in real time.
  - Added live QR code generator tailored specifically for mobile phone participants to scan and watch directly on iPhone/Android.
- [x] **Phase 11 — Public Publishing & Interactive Sandbox Sharing Center**:
  - Transformed `ShareWorkModal.tsx` into the official public publishing center with three dedicated, 1-click shareable URLs:
    1. **Interactive Participant Sandbox (`?role=trainee`)**: 100% interactive free-play mode where any visitor can click valves, actuate rams, torque casing studs, and run drills independently without passive locking.
    2. **Trainer Console (`?role=trainer`)**: Full instructor suite for telemetry monitoring, fault injection (hydraulic leaks, nitrogen drop), and lesson authoring.
    3. **Live Synchronized Session (`?session=FIELD-KERN-2026&role=trainee`)**: Real-time collaborative room with sub-second Firestore state mirroring between instructor and attendees.
  - Added visual 4-step guide **"How It Works for the Participant in Real Time"** (Instant Browser Access, Full Hands-On Interactivity, Live Cloud Syncing, Self-Paced Sandbox).
  - Added interactive QR Code target switcher (Participant vs Trainer vs Co-Op room).
  - Enhanced `ParticipantBanner.tsx` with clear "Interactive Sandbox (Click any valve or ram to play!)" indicator and quick 1-click switch to Trainer View.
- [x] **Phase 12 — Firestore Security Rules Hardening & Unauthenticated Session Sync**:
  - Resolved `Missing or insufficient permissions` error on `sessions/FIELD-KERN-2026` and `sessions/FIELD-KERN-2026/participants`:
    - Updated `firestore.rules` so `allow get` on `sessions/{sessionId}` and `allow list` on `participants` are permitted for any valid session ID (`isValidId(sessionId)`), while continuing to deny public collection listing (`match /{document=**} { allow read, write: if false; }`).
    - Deployed new rules to Firebase project via `deploy_firebase`.
    - Removed failing anonymous auth fallback in `LessonContext.tsx` to align with Google-only provisioned auth, attaching real-time snapshot listeners directly.
- [x] **Phase 13 — Complete Shipping Handover Kit, Vector Brand Logos & Authoring Templates**:
  - Prepared vector brand logos in `public/` and `shipping-handover-kit/assets/`:
    - `calgem-cartt-logo-mark.svg` (512x512 square app icon with California shield, derrick, and cyan tech rim).
    - `calgem-cartt-logo-horizontal.svg` (1200x320 wide banner with Department of Conservation & CalGEM wordmarks).
    - `calgem-cartt-logo-light.svg` (light-mode vector logo optimized for PDF export and whitepaper printing).
  - Created complete distribution shipping folder `/shipping-handover-kit/` containing:
    - `README.md` (Master distribution manifest and quick links).
    - `TRAINER_MANUAL.md` (Comprehensive trainer guide, custom module authoring with JSON, fault injection, and roster management).
    - `PARTICIPANT_ONBOARDING_GUIDE.md` (Clean 1-page printable or emailable trainee onboarding handout).
    - `CARTT_WHITEPAPER_EXECUTIVE_SUMMARY.md` (California regulatory basis under 14 CCR § 1722.5, DOGGR M07, Three.js WebXR architecture).
    - `EXPORT_AND_DEPLOYMENT_GUIDE.md` (GitHub automated export, 1-click Windows desktop shortcut, and standalone PWA desktop app).
    - `assets/sample-custom-lesson.json` (Ready-to-import template module JSON file).
  - Enhanced in-app `TrainerShortcutModal.tsx` with 1-click downloads for all logos, manuals, module templates, and automated export scripts.
  - Verified clean compilation (`compile_applet`) and linting (`lint_applet`).

- [x] **Phase 14 — Two-Link Architecture & Participant Waiting Room Gating**:
  - Implemented the user's exact two-link operational flow:
    1. **Link 1: Trainer Application & Authoring Suite (`?role=trainer`)**: Complete standalone instructor cockpit where any user can load/author custom modules, inspect all 7 equipment twins, trigger hydraulic leaks & kicks, audit QA/QC checklists, and launch live equipment rooms with 1-click.
    2. **Link 2: Participant Live Room Link (`?session=FIELD-KERN-2026&role=trainee`)**: Works strictly through live sessions that trainers open.
  - Built `ParticipantWaitingRoom.tsx` gating lobby:
    - Trainees joining the link when the room is on standby (`!session.isLive`) are safely held in the CalGEM lobby with a real-time Firestore listener and active roster display.
    - The instant the trainer clicks **"Open Live Room"**, Firestore triggers an automatic unlock across all participant screens directly into the interactive 3D twin with synchronized state.
  - Added live room status indicator & 1-click toggle button (`🟢 Live Room Open` vs `🔴 Open Live Room`) in `Header.tsx` for trainers and directly within `ShareWorkModal.tsx`.
  - Updated `App.tsx` to conditionally gate trainee view with `ParticipantWaitingRoom` when `userRole === 'trainee' && !isRoomLive`.
- [x] **Phase 15 — Unified Single-Link Trainer Suite, Giant Participant QR Broadcast & Git Publishing**:
  - Established the definitive **One Link for Any Trainer**:
    - Root URL (`https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app`) defaults directly to the complete Trainer Cockpit for any user.
    - Added 1-click **"🚀 Launch Session & QR"** button in both `Header.tsx` (Zone 1 and Zone 3) and `ControlDock.tsx`.
    - Clicking the button dynamically generates a brand-new unique session code (e.g. `CALGEM-5821`), registers it live in Firestore, and opens the broadcast modal.
  - Rebuilt `ShareWorkModal.tsx` as the **Participant QR Broadcast Center**:
    - High-contrast 220px QR Code center-stage for projection on screens or direct scanning by trainees with iPhone/Android.
    - Direct copyable participant link tied to the unique code (`?session=XXX&role=trainee`).
    - Added dedicated **"Git & WebXR Publishing Guide"** tab:
      - Explains that the app is already live on Google Cloud.
      - Gives the exact 2-line terminal command to push to GitHub.
      - Outlines free 1-click deployment on Vercel, Netlify, or GitHub Pages.
  - Initialized clean Git repository on `main` branch with complete project history.
- [x] **Phase 16 — Firestore Payload Sanitization & Undefined Value Prevention**:
  - Resolved `FirebaseError: Function setDoc() called with invalid data. Unsupported field value: undefined (found in field koomeyState.isPassed in document sessions/FIELD-KERN-2026)`:
    - Updated `initialKoomeyState` in `LessonContext.tsx` to initialize `isPassed: false` rather than `undefined`.
    - Added recursive `cleanFirestoreData<T>` utility in `LessonContext.tsx` that strips any `undefined` keys prior to serialization.
    - Wrapped all 4 `setDoc` calls in `cleanFirestoreData(...)` to guard against any runtime undefined values in nested equipment state objects.
  - Re-verified both TypeScript type-checking (`lint_applet`) and production compilation (`compile_applet`) with zero errors.
- [x] **Phase 17 — Flagship Unit 1: Well Abandonment & Cementing ("Terminator 3", API 04-021-00197)**:
  - Promoted **Well Abandonment & Cementing (Terminator 3)** to the default flagship first unit (`activeVisualApp = 'wellbore'`, `lesson_terminator_3_pa`).
  - Built procedural PBR texture suite (`src/utils/pbrTextures.ts`) with `SRGBColorSpace` color + bump maps for California strata (Topsoil, Alluvium, BOFW 1,665', Kione 2,936', Forbes 4,694', Dobbins 6,712'), weathered API J-55 steel casing/tubing, Class G cement, water-channeled bad cement, 72 pcf bentonite mud, welded `00197` steel cap plate, and 3D depth callouts.
  - Upgraded `ThreeCanvas.tsx` with `RoomEnvironment` PMREM studio reflections, Clock-driven continuous animation loop, and smooth Terminator 3 camera presets.
  - Rebuilt `WellAbandonmentModel.ts` with the exact Terminator 3 14-step P&A program, real-time volume-calculated cementing & rising water displacement physics, failure simulations (underfilled TOC, water channeling / soft cement tubing sink on 3,000 lb tag, formation fracture > 1,850 psi), 1,715' & 50' perforations with backside returns, 6' cutoff welded `00197` plate, and clean restored field.
  - Added interactive 3D **Fishing Lab ("Anything Can Be a Fish")** inside Terminator 3 (Parted Tubing, Dropped 24" Pipe Wrench, Wireline Birdsnest, Stuck Packer + 5 fishing tools with reactive grab/retrieve vs. mismatch bounce physics).
  - Built `PAToolsShowcaseModel.ts` with 13 multi-part PBR-textured interactive 3D models for Downhole P&A Tools, Surface Machinery, and Well Types that physically react when actuated.
  - Added `SiteRestorationModal.tsx` with photorealistic field photography comparing **Abandoned Right (Clean California Field — OG159 PASS)** vs. **Abandoned Wrong (Corroded Stub, Cracked Cellar, Debris — VIOLATION)**, plus 6-ft welded `00197` plate excavation and field equipment gallery.

- [x] **Phase 18 — Photorealistic Subsurface Cutaway, Live Excel Cementing Calculator, Module 1–7 Curriculum & Ergonomic Zoom/Scroll/Minimize UI**:
  - Replaced default primitive geometric views across all modules with photorealistic interactive visual stages (`PhotorealisticWellCutaway.tsx` for Well Abandonment & Terminator 3 and `PhotorealisticEquipmentStage.tsx` for BOPE, Nipple-Up, Koomey, Wellhead, Environmental FLIR, and UIC), with 1-click switch to 3D Orbit / Camera AR / VR Rig.
  - Generated and statically bundled 6 additional photorealistic field/studio renders (`terminator3_subsurface_cutaway`, internal casing cutter, wireline dump bailer, ultrasonic/Barton gauges, wireline lubricator truck, deviated vs. vertical well cutaway) alongside existing real field photography and the user's attached wellbore cutaway (`Media_item_1__7__3ff67b70.jpg`).
  - Linked an interactive **Live Excel-Style Cementing & Well-Filling Calculator** directly to the Terminator 3 underground cutaway using exact Page 2 P&A Program math (sacks, yield `1.15`/`1.34`, capacity factors `0.1336`/`0.2526`/`0.2960`/`0.5259 cf/ft`, upward water/fluid displacement, bad fill/channeling, `> 1,850 psi` formation frac, `1,715'` BOFW squeeze, `50'` backside returns, `6'` cutoff + `"00197"` steel plate, and clean field restoration).
  - Embedded all 4 uploaded official PDFs (`Wellbore Diagram - Terminator 3`, `P&A Program - Terminator 3`, `P&A Permit - Terminator 3`, `BOPE Clinic 2026`) and Right vs. Wrong restoration photos directly inside the Well Abandonment live AR workspace.
  - Reorganized the entire curriculum sequentially from **Module 1 → Module 7** starting at Module 1 in both the Module Drawer and bottom Control Dock stepper, and upgraded `ToolboxDrawer.tsx` to photorealistic equipment thumbnails.
  - Solved viewport & console ergonomics: made the top-left Trainer Console (`ParticipantBanner.tsx`) collapsible and compact by default, added a global **Minimize All UI** button, added a **User Zooming Tool (`50%–240%`)** and **Directional Pan / Horizontal & Vertical Scroll (`← → ↑ ↓` + `overflow-auto`)** across both photorealistic and 3D views, and made the bottom `ControlDock` scrollable.

- [x] **Phase 19 — Stale Service Worker Cache Purge & Firestore Rules Hardening**:
  - Identified that `public/sw.js` (`cartt-cache-v1`) was aggressively cache-serving stale Vite dev bundles (including the pre-fix `LessonContext.tsx:418:5` that triggered Firestore permission errors on `sessions/COAST-1823` and hid the new photorealistic views).
  - Upgraded `public/sw.js` to `cartt-cache-v3` with strict dev-path bypass (`/src/`, `/@`, `/node_modules/`) and Network-First caching, and updated `index.html` to auto-unregister stale dev service workers and purge old caches.
  - Hardened string size checks in `firestore.rules`, deployed via `DeployRules`, and verified live that mutable session updates return HTTP 200 while immutable field updates (`createdAt`) return HTTP 403.

- [x] **Phase 20 — Accurate Tool Photography, 3D Interactive Tool Deployment, Exact Volume Cement Physics, PPT Tagging, 3D Cross-Section Fishing & Active Multi-Well Lease Restoration**:
  - Generated and integrated 5 distinct, domain-accurate tool photographs replacing duplicate/incorrect imagery: Cast-Iron Cement Retainer (`cement_retainer`), Wireline Glass-Disc Cement Dump Bailer (`dump_bailer`), Bowen Overshot & Spiral Grapple (`overshot_grapple`), Permanent Fishing Magnet (`fishing_magnet`), and Hydraulic Internal Casing Cutter (`casing_cutter`), plus wired per-tool photography into `ToolboxDrawer.tsx` and the Fishing Lab.
  - Enabled direct 3D tool click-to-actuate in `ThreeCanvas.tsx` and added **"Use in Terminator 3"** deployment so trainees can actively fire the perf gun at 1,715', run overshots/magnets into the 3D cross-section fishing view, cut casing at 6' below grade, or set a verified retainer/bailer plug.
  - Removed artificial depth clamps so cement and displaced water fill to exact calculated depths (`0.1336 cf/ft`, `0.3862 cf/ft`, `0.2526 cf/ft`) with real-world failure physics: under-fill leaves `5,510'–6,000'` gas perfs exposed with animated rising gas-leak bubbles, over-fill (`≥ 185 CF`) engulfs/sticks the tubing string (`tubingStuckInCement`) and overflows displaced water out the surface cellar (`waterOverflowBbls`), no-spacer causes water channeling & soft plug sink-through, and squeeze pressure `> 1,850 psi` fractures sandstone laterally.
  - Added full PPT / Terminator 3 Permit plug tagging (`Step 3 Fill 6,024'`, `Step 6 Bottom Plug ≤ 5,410'`, `Step 11 BOFW ≤ 1,615'`) with adjustable Tag String Weight (`1,000–5,000 lb`, enforcing CalGEM `≥ 3,000 lb` 14 CCR § 1723(c) minimum) in both `WellAbandonmentPanel.tsx` and `PhotorealisticWellCutaway.tsx`.
  - Upgraded `WellAbandonmentModel.ts` with multi-part 3D cutaway fishing assemblies (270° cutaway Bowen Overshot showing internal spiral grapple & packoff, brass-ringed Fishing Magnet with flux ring, 4-slip Spear, barbed Wireline Grab, 6-blade Junk Mill), auto-zoomed `fishing_closeup` camera preset, direct click-to-latch, and 1-click **"3D Cross-Section Fishing View"** buttons.
  - Added real-world field photography of a properly abandoned well on an active multi-well lease (`SITE_RESTORATION_DATA.rightMultiWell`) into `SiteRestorationModal.tsx` (3-card Compare All 3 view + dedicated tab) and `PhotorealisticWellCutaway.tsx`.

- [x] **Phase 21 — Well Abandonment Hands-On Emergency & Muscle-Memory Simulator + Subsurface Physics Polish**:
  - Built `src/data/wellEmergencyData.ts` covering the 5 highest-hazard California Well Abandonment emergencies grounded in Title 14 CCR, API RP 53, and Cal/OSHA 8 CCR § 5155:
    1. Sudden Gas Kick / Blowout While Pulling Tubing (Swabbing)
    2. H₂S Sour Gas Release at Wellhead & Cellar
    3. Formation Fracture & Lost Circulation at 1,715' BOFW Squeeze (> 1,850 psi)
    4. Cement Over-Fill, Flash-Set Risk & Stuck 2-3/8" Tubing
    5. Sustained Casing Pressure (SCP) & Trapped Pressure Before Casing Cut
  - Built tactile `src/components/TactileEmergencyConsole.tsx` featuring physically interactive clickable/draggable controls with procedural metallic ratchet, pneumatic ram, high-pressure hiss, and H₂S alarm audio (`audioSynth.ts`): Drawworks Hoist Brake Pulley Lever, TIW Safety Valve Cast-Iron Handwheel, Koomey 4-Way Hydraulic BOP Ram Lever, Choke Manifold Handwheel, Cement Pump Throttle Rotary Knob (`0.0–5.0 BPM`), Circulation/Squeeze Manifold Lever, Vent Diverter, and Guarded Red ESD Push-Button, supporting both **Guided Muscle-Memory** and **Timed Stress Drill (No Hints)** modes.
  - Synchronized live emergency animations across BOTH `PhotorealisticWellCutaway.tsx` (2-zone live cutaway + tactile rig-floor console) and `WellAbandonmentModel.ts` (3D rising gas kick plumes, cellar H₂S vapor cloud, lateral BOFW frac wings, cellar overflow, and SCP backside pulses).
  - Polished previous Well Abandonment edits inside `PhotorealisticWellCutaway.tsx`: Excel calculator now flags over-fill risk (`≥ 150 CF`) instead of green PASS, displaced water column anchors cleanly above cement TOC with visible cellar splash arcs and rising gas-leak markers, added a live Martin-Decker Tag Weight Caliper line at tagged depth, and added an inline cross-section casing engagement cutaway SVG inside the Fishing Lab.

- [x] **Phase 22 — Authentic Photorealistic Modules, Direct 2D/3D/AR/VR Actuation, Top-Down Wellbore Look, Step-by-Step Fishing & Simulated WellSTAR / FI Forms**:
  - Replaced non-wellbore stage graphics in `PhotorealisticEquipmentStage.tsx` with 6 authentic documentary field photographs (`realBopeStack`, `realBopeNippleUp`, `realKoomeySkid`, `realWellheadTree`, `realEnvironmentalLease`, `realWellboreTopDown`) and added direct clickable equipment hotspots right on the real valves, rams, thief hatches, hoist/studs, Koomey levers, and Barton chart with live hydraulic/pressure/thermal reactions.
  - Upgraded 3D/AR/VR equipment models (`BOPStackModel.ts`, `EnvironmentalFacilityModel.ts`, `WellheadTreeModel.ts`, `KoomeySkidModel.ts`, `WellAbandonmentModel.ts`) and `ThreeCanvas.tsx` with continuous `renderer.setAnimationLoop` WebXR rendering, animated sliding steel ram pistons, hinging thief hatch + billowing FLIR methane plumes, and direct raycast clicking (`userData.directAction`) for both desktop mouse and WebXR VR/AR controllers.
  - Added realistic **Pump Cement Over Unretrieved Fish** bridging physics (`computeFishBridgedOutcome` + `fish_bridged` failure mode in both 2D cutaway and 3D model, plus 1-click "Pump Over Fish!" demo), a photorealistic **"Look Down Wellbore"** top-down borehole viewer (`realWellboreTopDown` + 3D `top_down` camera preset), and a **4-Step Physical Fishing Deployment** sequence (Inspect Tool → Lower Line Downhole → Latch/Engage → Pull Out of Hole).
  - Upgraded `QAQCChecklistModal.tsx` and `Header.tsx` into the 4-tab **CalGEM WellSTAR & Field Inspection (FI) Portal** featuring auto-populated module FI forms (OG159 P&A, BOPE, Environmental FLIR/Berm, Wellhead ESD, Class II UIC SAPT), simulated Field Inspection Camera with live 2D/3D snapshot capture & photo evidence gallery, simulated WellSTAR database submission with history log, and the preserved Supervisory QA/QC checklist.

- [x] **Phase 23 — UX Decluttering, Module-Scoped Progressive Focus & Dynamic Checklist Naming**:
  - Created `src/utils/moduleChecklistMeta.ts` mapping every CalGEM module and Well Abandonment lesson to its exact regulatory checklist / Field Inspection form title (`Well ABD Plan Checklist`, `Cement & Plug Checklist`, `Cleanout & Fishing Checklist`, `Terminator 3 Witness Checklist`, `Form OG159 Restoration Checklist`, `BOPE § 1722.5 Checklist`, `Nipple-Up 6A Checklist`, `Koomey M07 Checklist`, `Wellhead ESD Checklist`, `FLIR & Berm § 1775 Checklist`, `UIC SAPT § 1724.10 Checklist`) and wired it dynamically into `Header.tsx` and `QAQCChecklistModal.tsx` (replacing generic "QA/QC Review" labels).
  - Simplified `Header.tsx` into a calm 3-zone top bar: Zone 1 (CalGEM wordmark + active `Modules` switcher), Zone 2 (one module-scoped `"Navigate within active module"` dropdown listing ONLY the active module's slides/lessons), and Zone 3 (context-renamed regulatory checklist button + single compact `Tools` menu housing Trainer/Trainee mode, Live Session QR, Roster, Mobile AR, Toolbox, Presentation, Lesson Editor, Shortcuts & Sign In).
  - Removed the permanent floating top-left Trainer/Participant overlay from `ParticipantBanner.tsx` so it renders ONLY when a live instructor broadcast alert is active.
  - Updated `ControlDock.tsx` and `LessonContext.tsx` so opening or switching to any module always begins cleanly on **Slide 1 / Step 1**, removed all duplicate header buttons and cross-module switcher strips from the bottom dock, and limited the dock to 2 focused tabs (`Slide X of N` guide + `Step Actions & Controls`).
  - Progressively scoped `PhotorealisticWellCutaway.tsx`, `WellAbandonmentPanel.tsx`, and `PhotorealisticEquipmentStage.tsx`: defaulted the Excel Cementing Calculator closed except on Module 2, replaced rival viewport and sub-view buttons with a single lesson-scoped view dropdown, hid directional pan arrows until zoomed above 100%, auto-synced cutaway/PDF/tools/fishing views to each Well Abandonment slide, and gated cement pump / plug tag / BOFW squeeze / 6' cap controls strictly to the lesson & step where they apply.

- [x] **Phase 24 — Sticky Trainee Mode, Session-Only Access Gate & Mobile Phone Touchscreen AR**:
  - Made Firestore session sync strictly trainer-authoritative in `LessonContext.tsx`: only `userRole === 'trainer'` writes to `sessions/{sessionId}`, preventing trainees from creating sessions or overwriting trainer state while allowing full local hands-on equipment interaction.
  - Eliminated stale closures inside `onSnapshot` using refs (`userRoleRef`, `lessonsRef`, `activeLessonIdRef`) so trainees automatically and instantaneously sync to the trainer's exact `activeVisualApp`, `activeLessonId`, `activeStepIndex`, and equipment state (`wellboreState`, `bopeState`, `nippleUpState`, `koomeyState`, `wellheadState`).
  - Added strict session-exists and live-room gatekeeping (`sessionSyncReady && sessionExistsInDb && isRoomLive`) in `App.tsx` and `ParticipantWaitingRoom.tsx`, prevented trainees from loading cached `isLive: true` from `localStorage`, removed the role-escalation button on external `?role=trainee` links, and updated `MobileQRModal.tsx` so QR scans always include `?session=CODE&role=trainee`.
  - Locked trainee step/module navigation in `LessonContext.tsx`, `Header.tsx`, `ControlDock.tsx`, `PhotorealisticWellCutaway.tsx`, and `WellAbandonmentPanel.tsx` so trainees stay sticky to the trainer's current slide and cannot advance until the trainer advances, while keeping all hands-on controls for the active step and a 1-tap **Live Phone AR** launcher enabled.
  - Fixed mobile touchscreen 3D/AR interaction in `ThreeCanvas.tsx`: added `touch-action: none`, 1-finger orbit, 2-finger pinch zoom, tap-to-actuate raycasting (`touchend` movement/duration thresholds + double-fire suppression), and direct wellbore tap feedback so trainees on phones can tap valves, rams, thief hatches, and tools directly in live camera AR.

## Session Notes
- Phase 24 sticky trainee mode, live session gatekeeping, and phone touchscreen AR complete. Next phase: separate Facilitation Tool project and linking CARTT modules/slides to live slide progression.





