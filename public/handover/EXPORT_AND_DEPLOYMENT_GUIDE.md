# CalGEM AR Training Tool (CARTT) — Export & Deployment Guide
**State of California · Department of Conservation · California Geologic Energy Management Division (CalGEM)**

This guide explains how to package, export, and distribute CARTT across CalGEM district workstations, GitHub repositories, and local intranet environments.

---

## 1. Exporting the Codebase to GitHub (1-Click Automated)

A pre-configured export script is included in the project root:

### For Windows Workstations:
1. Double-click `export-to-github.bat`.
2. When prompted, enter your organization's GitHub repository URL:
   `https://github.com/CalGEM/cartt-training-tool.git`
3. The script verifies git, creates a clean commit on branch `main`, sets the remote origin, and pushes the entire codebase to GitHub.

### For macOS / Linux Workstations:
1. In Terminal, run:
   ```bash
   ./export-to-github.sh
   ```
2. Enter the remote GitHub URL when prompted.

---

## 2. Deploying to Trainer Workstations (Local Node.js)

For state government laptops where web access is restricted or where offline usage is required:

### Option A: 1-Click Desktop Shortcut (Zero Command Line)
1. Copy the project folder to the user's computer (e.g. `C:\CalGEM-CARTT\`).
2. Double-click `create-desktop-shortcut.bat` once.
3. A permanent shortcut labeled **"CalGEM AR Training Tool"** is created directly on their Windows Desktop.
4. Double-clicking that icon starts the local server and launches Chrome automatically to `http://localhost:3000`.

### Option B: Standalone PWA Desktop App (No Terminal Required)
1. Open CARTT in Google Chrome or Microsoft Edge.
2. In the browser address bar, click the **Install** icon.
3. Or inside CARTT, click the **Shortcuts** button in the top navigation bar and click **Install Desktop App**.
4. CARTT installs as an independent desktop application with a Start Menu icon, offline caching, and native window controls.

### Option C: Manual Command Line
```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Or run production server
npm start
```

---

## 3. Cloud Deployment (Hosted Public Access)

CARTT is already deployed on Google Cloud Run with containerized auto-scaling:
- **Public URL**: `https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app`
- **Trainee Sandbox**: `https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app?role=trainee`
- **Trainer Cockpit**: `https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app?role=trainer`
- **Live Synchronized Room**: `https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app?session=FIELD-KERN-2026&role=trainee`

No server management or maintenance is required.

---

## 4. Packaging the Handover Kit into a Distribution ZIP

To ship this complete package to CalGEM leadership, training officers, or IT staff:

1. Right-click the `shipping-handover-kit/` folder.
2. Select **Send to -> Compressed (zipped) folder** (Windows) or **Compress "shipping-handover-kit"** (macOS).
3. Name the archive: `CalGEM_CARTT_Handover_Kit_2026.zip`.
4. Deliver via State email, SharePoint, or USB drive alongside the whitepaper.

*State of California · Department of Conservation · California Geologic Energy Management Division (CalGEM)*
