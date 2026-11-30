# CalGEM AR Training Tool (CARTT) — Trainer & Instructor Manual
**State of California · Department of Conservation · California Geologic Energy Management Division (CalGEM)**

This manual instructs CalGEM Senior Oil & Gas Engineers (SOGE), Training Officers, and Supervising Field Engineers on how to operate CARTT, manage live training sessions, inject faults, author custom inspection modules, and evaluate attendees.

---

## 1. Quick Launch Options for Trainers

You have 3 primary ways to run the CARTT instructor cockpit:

1. **Direct Web Launch (Cloud Hosted)**:
   - Open: `https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app?role=trainer`
   - Gives you immediate access to trainer controls from any device with zero installation.
2. **Permanent Windows Desktop Shortcut (1-Click Install)**:
   - In the project folder, double-click `create-desktop-shortcut.bat` once.
   - A permanent **"CalGEM AR Training Tool"** icon is placed on your Windows desktop.
   - Double-clicking it automatically verifies Node.js, launches the server, and opens Chrome to `http://localhost:3000`.
3. **Standalone Desktop App (PWA)**:
   - In Google Chrome or Microsoft Edge, look at the right side of the URL address bar and click the **Install App** icon (or click the **Shortcuts** button in CARTT top bar and click "Install Desktop App").
   - CARTT launches as a borderless native desktop window in its own process.

---

## 2. Navigating the Instructor Cockpit

### Zone 1: Top Navigation Bar
- **Role Mode Switcher**: Toggle between `Participant Mode` (blue) and `Trainer Console` (gold).
- **Modules Drawer**: Slide-out tray with all 7 California regulatory disciplines.
- **Actions Bar**:
  - `Mobile AR`: Shows high-contrast QR code for phone scanning.
  - `Attendees`: Opens classroom roster, live student telemetry, and broadcast controls.
  - `Share / Publish`: 1-click copy links for Trainee Sandbox, Trainer Console, and Co-Op room.
  - `Presentation`: Fullscreen 7-slide slide deck for conference room or Microsoft Teams training.
  - `Shortcuts`: Download 1-click batch launchers and brand logos.
  - `Toolbox`: Equip ultrasonic wall-thickness calipers, digital transducers, and inspection gauges.
  - `QA/QC Review`: Official CalGEM Field Operations QA/QC Checklist with WellSTAR ID tracking.

### Zone 2: Bottom Ergonomic Control Dock
- Collapsible bottom dock housing active drill steps, physical ram levers, accumulator drawdown timers, and flange torque readouts.

---

## 3. How to Author & Load Custom Modules / Curricula

CARTT includes a built-in Lesson Authoring Engine allowing trainers to customize curriculum, add district-specific wellbore parameters, and export/import lessons as JSON files.

### A. Authoring Custom Modules Directly in the App
1. In the bottom dock, click **Author Custom Lesson** (or open the **Modules Drawer** and click **Authoring Engine**).
2. The **Lesson Authoring Engine** modal opens.
3. Fill in the module metadata:
   - **Lesson ID**: Unique identifier (e.g., `dist4_overpressure_bope_2026`).
   - **Lesson Title**: Full descriptive title (e.g., *District 4 Deep Well Overpressure BOPE Witnessing*).
   - **California Code Citation**: Relevant CCR or statute (e.g., `14 CCR § 1722.5(c)`).
   - **Category**: Select discipline (`bope`, `wellbore`, `wellhead`, `environmental`, `uic`, `accumulator`, `nipple_up`).
   - **Difficulty & Duration**: Beginner, Intermediate, or Advanced; estimated runtime in minutes.
4. Add Step-by-Step Drill Actions:
   - Click **+ Add Lesson Step**.
   - Enter **Step Title**, **Instruction Text**, and **Verification Criteria**.
   - Enter **3D Target Coordinates** $(X, Y, Z)$ to position the inspection hotspot camera pin.
5. Click **Save Lesson**. It is immediately active in your local CARTT dropdown.

---

### B. Exporting and Sharing Modules with Colleagues
1. In the **Lesson Authoring Modal**, click **Export Lessons (JSON)**.
2. Click **Copy JSON to Clipboard** or download the JSON file.
3. Send the file or text snippet via email or Microsoft Teams to another trainer.

---

### C. Loading / Importing Modules into Any Workstation
1. The receiving trainer opens CARTT and opens the **Lesson Authoring Modal**.
2. Click **Import Lessons (JSON)**.
3. Paste the JSON text into the import field and click **Import Curriculum**.
4. CARTT validates the schema and loads the module into the active inspection drawer instantly.

---

### D. Custom Lesson JSON Schema Reference

Every custom module conforms to the following schema:

```json
{
  "id": "unique_module_id",
  "title": "Full Descriptive Lesson Title",
  "shortTitle": "Brief Display Title",
  "description": "Overview of regulatory inspection objectives.",
  "category": "bope",
  "californiaCode": "14 CCR § 1722.5",
  "durationMinutes": 30,
  "difficulty": "intermediate",
  "learningObjectives": [
    "Witness 250 psi low-pressure flange seal test.",
    "Witness 5,000 psi high-pressure shell test."
  ],
  "steps": [
    {
      "stepIndex": 1,
      "title": "Step 1 Title",
      "instruction": "Detailed engineer witnessing instruction.",
      "regulatoryRequirement": "14 CCR citation...",
      "targetCoordinates": { "x": 0, "y": 1.5, "z": 0 },
      "actionRequired": "Operator action needed.",
      "verificationCriteria": "Acceptance criteria for passing test.",
      "associatedHotspotId": "hotspot_id"
    }
  ]
}
```

A sample ready-to-import template file is included in `/shipping-handover-kit/assets/sample-custom-lesson.json`.

---

## 4. Fault Injection & Emergency Preparedness

Trainers can inject simulated mechanical and hydraulic equipment failures during live drills to test engineer diagnostic skills:

1. Open the **Lesson Authoring & Faults** modal (or bottom dock **Faults** tab).
2. Choose from pre-configured failure modes:
   - **Hydraulic Fluid Leak**: Simulates ruptured control hose line (adjustable leak rate from 0.5 to 8.0 gpm).
   - **Nitrogen Pre-Charge Loss**: Drops bottle pre-charge pressure from 1,000 psi to 600 psi to test whether trainee recognizes accumulator under-capacity.
   - **Shear Ram Closure Delay**: Extends closure time beyond the 30-second regulatory limit.
   - **Gas Kick Influx**: Simulates bottomhole kick with pit gain volume (0–50 barrels) and wellhead pressure spike.
3. Click **Inject Fault**. The 3D equipment gauges, hissing audio synth, and fluid animations activate immediately across all connected trainee viewports.
4. Click **Clear All Faults** to return the rig to nominal operating status.

---

## 5. Live Classroom Session Management

1. In the top bar, click the **Attendees** button.
2. In the **Classroom Session Manager**:
   - **Session ID**: Share the 4-digit code (e.g., `FIELD-KERN-2026`) with trainees.
   - **Live Roster**: Displays all connected field engineers, active lesson step, spatial mode (Studio, Camera AR, WebXR), and drawdown test scores.
   - **View As Attendee**: Click the eye icon next to any trainee name (e.g. *Elena Rostova*) to inspect their exact 3D camera angle and tool state in real time.
   - **Broadcast Message**: Send an instant alert banner to all student screens (e.g., *"Halt operations: high-pressure kick detected on casinghead"*).
   - **Force Step Sync**: Synchronize the entire class to a specific drill step with one click.

---

## 6. Official Field Operations QA/QC Checklist

1. In the top bar, click **QA/QC Review**.
2. Complete the standardized CalGEM Field Operations Review checklist:
   - WellSTAR Inspection ID (e.g., `FI-2026-08492`).
   - SOGE Supervisor Name & Field Engineer Name.
   - Scope: High-Risk Operation Single Event Review.
   - Six evaluation sections: Regulatory Accuracy, Technical Witnessing, Enforcement Decisions, WellSTAR Documentation Quality, Photo/Video QA, and Consistent Policy.
3. Click **Export QA/QC Audit JSON** to export the signed determination for state archiving.

*State of California · Department of Conservation · California Geologic Energy Management Division (CalGEM)*
