# CARTT: BOPE Nipple-Up (Wellhead Installation) Sandbox & Mobile AR Suite

Comprehensive engineering blueprint to introduce two major operational capabilities to the CalGEM AR Training Tool (CARTT):
1. **Interactive BOPE Nipple-Up Sandbox**: A freeform 3D mechanical simulation allowing trainers and trainees to rig, lower, align, seat, torque, and latch the full blowout preventer stack directly onto the casinghead spool/wellhead flange, complete with API ring gasket seating, cross-star pattern stud bolt torquing, BOPE test plug placement, and CalGEM initial connection pressure testing.
2. **Mobile Phone Preview & AR Suite**: An in-app QR code mobile launcher allowing any inspector or student to scan with their iPhone or Android camera, immediately launching CARTT with touch-optimized controls, DeviceOrientation gyroscopic look-around, and real-time WebXR/WebRTC AR camera passthrough.

---

### User Review & Critical Decisions

> [!IMPORTANT]
> The following user decisions from the planning interview are incorporated into this implementation:

- **Confirmed Decision 1 (Nipple-Up Mechanics)**: Structured as a **freeform interactive sandbox** with continuous crane/hoist lowering, pitch/roll/yaw alignment controls, visual snapping to guide pins, and mechanical latching onto the casinghead bowl.
- **Confirmed Decision 2 (Mobile Preview Access)**: Dual mobile mode implemented: **In-app QR Code Launcher modal** with instant mobile URL generation + **Touch-optimized 3D mobile inspector mode with gyroscopic look** and WebXR/WebRTC passthrough camera support.
- **Confirmed Decision 3 (Regulatory Checkpoints)**: CalGEM 14 CCR § 1722.5 and DOGGR M07 field standards strictly observed: API ring gasket inspection (BX-154/RX-45), star pattern stud bolt torquing, BOPE test plug seating in casing bowl, kill & choke line tie-in, and initial connection pressure test (250 psi low / 3,000–5,000 psi high).

---

### 1. Overview & Core Concept

- **What It Does**:
  - **BOPE Nipple-Up Simulation**: Transforms the BOPE visual app into a dynamic assembly and installation experience. Users control the rig traveling block/crane hoist to lower the 28-foot, 45,000 lb BOPE stack onto the casinghead flange. Trainees must verify ring gasket groove condition, seat the octagonal steel ring gasket, align the stack within $\pm 0.25$ inches of center, torque 12–16 flange studs in an alternating cross-star sequence, seat the drill-pipe retrievable BOPE test plug into the casinghead bowl, and perform the required 250 psi low / rated working pressure high seal test.
  - **Mobile Phone Companion & QR Launcher**: Adds a prominent "Mobile Phone AR Preview" trigger in the top header. Opening it displays a high-contrast QR code pointing directly to the deployed preview URL (`https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app`). On mobile devices, CARTT automatically optimizes touch gestures (pinch-to-zoom, two-finger pan, single-finger orbit), activates device gyroscope motion tracking (`DeviceOrientationEvent` with iOS permission prompt), and provides one-tap desktop-to-headset/phone AR passthrough.
- **Target Audience / Personas**:
  - **CalGEM Field Engineers (FEs)**: Witnessing BOPE installation, verifying flange ring gasket condition, and confirming stud bolt torque before drilling operations commence.
  - **Classroom Trainers**: Demonstrating proper nipple-up alignment, common installation hazards (pinched ring gaskets, loose studs, missing test plugs), and evaluating students remotely.
  - **Field Inspectors on Mobile**: Using their personal or state-issued smartphones on drilling locations or in classroom desks for life-sized AR equipment inspection.
- **Key Value**:
  - Bridges the critical gap between seeing a static BOPE stack and understanding the dangerous, high-precision field rigging operation of "nippling up" onto the wellhead.
  - Eliminates barrier to mobile AR testing by providing zero-friction QR code pairing on any phone.

---

### 2. User Experience & Visual Design

#### 2.1 BOPE Nipple-Up Sandbox Workflow
```
┌───────────────────────────────────────────────────────────────────────────┐
│                       BOPE NIPPLE-UP OPERATION                            │
│                                                                           │
│  [Step 1: Wellhead Prep]       [Step 2: Hoist & Align]                    │
│   • Casinghead inspection       • Traveling block crane hoist             │
│   • Ring groove clean check     • 3-axis alignment (±0.25" snap)          │
│   • Seat API BX-154 gasket      • Guide pins engage casing flange         │
│               │                                   │                       │
│               ▼                                   ▼                       │
│  [Step 3: Torquing Studs]      [Step 4: Pressure Test Setup]              │
│   • 12-stud cross-star torque   • Run BOPE test plug in bowl              │
│   • Digital torque wrench read  • Connect Kill & Choke lines              │
│   • 1,450 ft-lbs final torque   • 250 psi low / 5,000 psi high test       │
└───────────────────────────────────────────────────────────────────────────┘
```
- **Visual Presentation**:
  - The casinghead spool sits bolted to the cellar floor.
  - Overhead, the rig traveling block and heavy-duty wire rope slings suspend the entire BOPE stack (Annular bag, Upper Pipe, Lower Blind, Drilling spool).
  - An interactive "Hoist Elevation" slider and "Align & Seat" controls allow smooth vertical positioning ($0$ to $15$ feet above wellhead).
  - As the stack nears contact ($< 1.0$ ft), guide pins illuminate in CalGEM California Gold (`#FDB515`), and soft haptic/audio metallic clank sounds trigger when seated flush.
  - Flange stud bolts feature interactive clickable nuts indicating torque progress (0% $\rightarrow$ 30% snug $\rightarrow$ 100% final torque) with visual star pattern indicator arrows.

#### 2.2 Mobile Phone AR & Gyroscope Experience
- **QR Code Launcher Modal**:
  - Clicking "Mobile AR" in the header opens a clean modal featuring a SVG QR code generated with the live app URL, a direct copy-link button, and short 3-step instructions for iOS (Safari) and Android (Chrome).
  - Displays session passkey for instant classroom attendee sync.
- **Mobile Responsive Layout**:
  - When viewed on a smartphone screen ($< 768$px width):
    - Top header consolidates into an ultra-clean mobile navbar with quick mode pill and camera toggle.
    - Control dock defaults to collapsed state, leaving the entire vertical mobile screen dedicated to AR camera passthrough or 3D equipment inspection.
    - Touch controls support 1-finger orbit, 2-finger pinch zoom, and 2-finger pan.
    - "Enable Gyro Look" floating pill requests `DeviceOrientationEvent.requestPermission()` on iOS Safari and tracks physical phone tilting to move the 3D camera.
    - One-tap "Enter AR" button triggers WebXR `immersive-ar` on Android/Vision Pro or WebRTC rear camera passthrough with 1:1 real-world scale reticle on iOS.

#### 2.3 Visual Identity & CalGEM Design Tokens
- Strict CalGEM 10-Color Palette: Dark Slate (`#1D2731`), CalGEM Blue (`#3B7EA1`), California Gold (`#FDB515`), Safety Vermilion (`#ED4E33`), Flora Green (`#779A3E`), Light Mist (`#EBF1F5`).
- Typography: Lora serif for headers; Roboto sans-serif for UI labels; Roboto Mono for torque (ft-lbs), elevation (ft), and test pressures (psi).
- Anti-Slop Rules: No pulsing dots, no nested cards, clean crisp borders (`border-slate-700/60`), and zero viewport occlusion.

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1: Freeform Sandbox Mode vs. Rigid Sequenced Wizard**
  - *Chosen Approach*: Freeform sandbox mode with an optional "CalGEM Inspection Guide" toggle. Users can freely raise/lower the stack via hoist slider, adjust alignment tilt, swap ring gaskets, and tighten bolts, while a real-time status HUD evaluates regulatory compliance (e.g., "Warning: Gasket not seated before landing", "Alignment off-center by 0.8 in", "Stud bolts torqued out of sequence").
  - *Why*: Allows trainers to simulate real-world field errors (e.g. landing on a tilted flange, crushed ring gasket) to test student inspection skills.
- **Decision 2: Pure Procedural QR Code Generation (Zero External APIs)**
  - *Chosen Approach*: Implement procedural SVG QR code rendering directly in TypeScript (or zero-dependency lightweight QR generator), ensuring the QR code renders instantly offline and within iframe sandboxes without external network requests.
  - *Why*: Strict zero-404 and reliability requirements.
- **Decision 3: DeviceOrientation & Gyroscope Fallback**
  - *Chosen Approach*: WebXR where supported; fallback to WebRTC rear camera (`facingMode: 'environment'`) + HTML5 `DeviceOrientationEvent` on iOS Safari and desktop.
  - *Why*: iOS Safari does not support generic WebXR `immersive-ar` without WebXR Viewer or iOS 17.4+ experimental flags. Combining WebRTC video background with gyroscopic device orientation gives an authentic, lag-free AR experience on 100% of iPhones and iPads.

---

### 4. Technical Architecture & Component Structure

```
┌───────────────────────────────────────────────────────────────────────────┐
│                           APP COORDINATION                                │
│                                                                           │
│   ┌─────────────────────┐    ┌────────────────────────────────────────┐   │
│   │     Header.tsx      │───▶│  MobileQRModal.tsx (Instant Phone AR)  │   │
│   │ [Mobile AR] [Apps]  │    └────────────────────────────────────────┘   │
│   └──────────┬──────────┘                                                 │
│              │                                                            │
│   ┌──────────▼────────────────────────────────────────────────────────┐   │
│   │                       ThreeCanvas.tsx                             │   │
│   │   • WebGLRenderer + RoomEnvironment + Soft Shadows                │   │
│   │   • WebRTC Camera Feed / WebXR Session Manager                    │   │
│   │   • Gyroscope Controls (DeviceOrientationEvent)                   │   │
│   │   • Touch Gesture Orbit/Pinch/Pan                                 │   │
│   └──────────┬────────────────────────────────────────────────────────┘   │
│              │                                                            │
│              ├──────────────────────────┬─────────────────────────────┐   │
│              ▼                          ▼                             ▼   │
│   ┌──────────────────────┐   ┌──────────────────────┐   ┌─────────────┴─┐ │
│   │   BOPStackModel.ts   │   │  BOPNippleUpModel.ts │   │ KoomeySkid... │ │
│   │  Standard Operational│   │  • Traveling Block   │   └───────────────┘ │
│   │  BOPE & Accumulator  │   │  • Wire Rope Slings  │                     │
│   └──────────────────────┘   │  • Casinghead Spool  │                     │
│                              │  • Ring Gasket & Nut │                     │
│                              │  • Test Plug         │                     │
│                              └──────────────────────┘                     │
│                                         ▲                                 │
│                                         │                                 │
│   ┌─────────────────────────────────────┴─────────────────────────────┐   │
│   │                    LessonContext.tsx (Global Store)               │   │
│   │   • nippleUpState: { hoistHeight, gasketPlaced, torquedStuds... } │   │
│   │   • mobileCompanionState: { active, gyroEnabled }                 │   │
│   └─────────────────────────────────────▲─────────────────────────────┘   │
│                                         │                                 │
│   ┌─────────────────────────────────────┴─────────────────────────────┐   │
│   │                    NippleUpControlDock.tsx                        │   │
│   │   • Hoist Winch Slider (0–15 ft) • Gasket Selector (BX-154/RX-45) │   │
│   │   • Star Pattern Torque Wrench • Test Plug Inserter • PSI Gauge   │   └───────────────────────────────────────────────────────────────────┘
```

#### Key State Entities (`src/types/cartt.ts`)
- `NippleUpState`:
  - `hoistHeight`: number (0 to 15 ft)
  - `lateralOffset`: { x: number, z: number } (inches)
  - `tiltAngle`: { pitch: number, roll: number } (degrees)
  - `gasketType`: `'BX-154'` | `'RX-45'` | `'none'`
  - `gasketCondition`: `'new'` | `'corroded'` | `'deformed'`
  - `isLanded`: boolean
  - `guidePinsEngaged`: boolean
  - `torquedStuds`: number[] (indices 0..11 of torqued flange studs)
  - `torqueFtLbs`: number (0 to 1,450 ft-lbs)
  - `testPlugSeated`: boolean
  - `lowPressureTestPsi`: number (0 to 250 psi)
  - `highPressureTestPsi`: number (0 to 5,000 psi)
  - `testStatus`: `'idle'` | `'holding_low'` | `'holding_high'` | `'passed'` | `'leak_detected'`

---

### 5. Implementation Steps

1. **Type Definitions & State Extension (`src/types/cartt.ts` & `src/context/LessonContext.tsx`)**:
   - Add `NippleUpState` interface and action handlers (`setHoistHeight`, `seatGasket`, `torqueStud`, `seatTestPlug`, `runPressureTest`, `resetNippleUp`).
   - Add Visual App ID `'bope_nipple_up'` to allow switching directly between Operational BOPE, BOPE Nipple-Up Installation, and Well Abandonment.
2. **3D Procedural Nipple-Up Model (`src/components/models/BOPNippleUpModel.ts`)**:
   - Substructure rig floor and cellar ground.
   - Casinghead spool with API flange ring groove, side wing outlets, and lockdown screws.
   - Separate suspended BOPE stack hanging from high-tensile wire rope rigging and traveling block hook.
   - API BX-154 octagonal ring gasket with independent positioning/seating state.
   - Retrievable drill-pipe BOPE Test Plug with elastomer packer cups that seats into the casinghead bowl.
   - Stud bolts with dynamic visual torque indicators and star sequence highlights.
3. **Interactive Nipple-Up Dock Controls (`src/components/NippleUpControlDock.tsx`)**:
   - Hoist elevation winch lever/slider with physical travel speed.
   - Flange alignment calipers and landing clamp.
   - Star-pattern bolt torquing tool (1 $\rightarrow$ 7 $\rightarrow$ 4 $\rightarrow$ 10 $\rightarrow$ 2 $\rightarrow$ 8...).
   - BOPE Test Plug deployment toggle.
   - CalGEM 250 psi low / 5,000 psi high pressure test verification panel.
4. **Mobile Phone QR Code Modal (`src/components/MobileQRModal.tsx`)**:
   - Zero-dependency SVG QR code generator pointing to `https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app`.
   - Instructions for iOS Safari and Android Chrome AR modes.
   - Attendee join link copy tool.
5. **Mobile Touch & Gyroscope Controls (`src/components/ThreeCanvas.tsx`)**:
   - Detect mobile viewport / touch capability.
   - Add `DeviceOrientationEvent` listener with iOS Safari permission handling button.
   - Seamlessly blend touch orbit with gyroscopic look for phone-holding walkaround inspection.
6. **Documentation & Verification**:
   - Create feature specification `context/feature-specs/06-bope-nipple-up-installation.md`.
   - Update `context/progress-tracker.md` to record the new capability.
   - Execute `lint_applet` (`tsc --noEmit`) and `compile_applet` to ensure pristine compilation.
