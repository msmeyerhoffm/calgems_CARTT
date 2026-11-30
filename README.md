# CalGEM AR Training Tool (CARTT) — Technical Handover & System Specifications

## System Information & Technical Specification Table

| Item | Value |
| :--- | :--- |
| **Application Name** | CalGEM AR Training Tool (CARTT) |
| **Repository Location** | **GitHub**: `https://github.com/CalGEM/cartt-training-tool` |
| **Framework and 3D Library** | **React 19** + **TypeScript** + **Vite** + **Three.js (r186)** with procedural PBR materials + **Tailwind CSS (v4)** |
| **Install Command** | `npm install` |
| **Run Locally** | `npm run dev`<br>*(Runs local Node.js Express server on `http://localhost:3000` via `tsx server.ts`)* |
| **Build for Production** | `npm run build`<br>*(Production launch: `npm run start`)* |
| **Hosting and Who Manages It** | **Local Node.js host on work computer**.<br>Hosted directly on employee workstation via Node.js runtime (`server.ts` on port 3000). Managed and launched locally by CalGEM Field Engineering and Training Operations for live Microsoft Teams training sessions without requiring third-party cloud hosting permissions. |
| **Browser and Device Support** | **Desktop (Windows / macOS)**: Google Chrome, Microsoft Edge, Safari, Firefox (3D Studio Orbit, WebRTC Webcam AR Passthrough, WebXR).<br>**Mobile / Tablet (iOS Safari, Android Chrome)**: Multi-touch gesture navigation (1-finger orbit, 2-finger pinch/zoom), DeviceOrientation gyroscopic look-around mode, WebXR camera passthrough.<br>**XR Headsets (Meta Quest 2/3/Pro)**: Meta Quest Browser (WebXR `immersive-ar` passthrough and `immersive-vr` 360° rig floor). |
| **Original Author and Build History** | **Original Author**: CalGEM Training Operations and Field Engineering (California Department of Conservation / Geologic Energy Management Division).<br><br>**Build History**:<br>• **v1.0**: Core CARTT flight simulator launch — procedural BOPE stack, Koomey 16-bottle skid, Boyle's Law 2-min drawdown drill, and WellSTAR QA/QC rubric (14 CCR § 1722.5).<br>• **v1.1**: Added BOPE Casinghead Nipple-Up installation sandbox, BX-154 ring gasket seating, and 12-stud cross-star torque sequence.<br>• **v1.2**: Added cross-platform mobile QR auto-detection, touch navigation, and gyroscope inspection.<br>• **v1.3**: Implemented Modular BOPE Stacker, multi-participant classroom state synchronization, and dedicated local Node.js production server.<br>• **v1.4**: UI refinement removing concept renders, adding slide-out Module Selection Drawer, and expanding procedural 3D twins to all 6+ CalGEM disciplines (Well Abandonment § 1723, Production Wellhead & ESD § 1724.3, Environmental Lease & FLIR OGI Methane § 1775–1777, and UIC Mechanical Integrity Testing § 1724.10). |

---

## Trainer 1-Click Desktop Shortcuts (Easy Launching)

To make launching CARTT completely effortless for instructors and trainers without having to open terminals or type commands:

### For Windows Workstations:
1. **Option A (Instant 1-Click Launch)**:
   - Double-click `Launch-CARTT.bat` inside the project folder.
   - It automatically checks Node.js, runs the local server, and immediately pops open your default web browser to `http://localhost:3000`.
2. **Option B (Create Desktop Icon)**:
   - Double-click `create-desktop-shortcut.bat`.
   - A permanent shortcut icon titled **"CalGEM AR Training Tool"** is created on your Windows Desktop. Double-clicking this icon starts the simulator anytime!

### For macOS Workstations:
- Double-click `Launch-CARTT.command`.
- Automatically starts the server and opens the simulator in Safari / Chrome.

---

## Standard Node.js Manual Execution

### Prerequisites
- Node.js (v18+ or v20+ recommended)
- Git (to clone from GitHub)
- Modern web browser (Chrome, Edge, Safari, Firefox)

### Git Clone & Setup
```bash
# 1. Clone from GitHub
git clone https://github.com/CalGEM/cartt-training-tool.git
cd cartt-training-tool

# 2. Install dependencies
npm install

# 3. Launch development server with live reload
npm run dev

# 4. Access in browser
# Open http://localhost:3000
```

### Production Build & Launch
```bash
# 1. Compile production bundle
npm run build

# 2. Start standalone Node.js production server
npm run start
```
