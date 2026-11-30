# CalGEM AR Training Tool (CARTT) — Executive Whitepaper
**State of California · Department of Conservation · California Geologic Energy Management Division (CalGEM)**
*Published by CalGEM Training Operations & Field Engineering*

---

## Executive Summary

The **CalGEM AR Training Tool (CARTT)** is an interactive, cross-platform WebXR and Three.js 3D training platform designed to modernize field engineering witnessing, blowout prevention verification, well abandonment certification, and environmental compliance audits across California oil and gas districts.

Prior to CARTT, field engineers trained primarily through two-dimensional static schematics or high-cost, high-risk physical rig visits where destructive failure modes could not be safely demonstrated. CARTT bridges this capability gap by providing physics-accurate, procedural 3D equipment twins that can be operated from any standard workstation, tablet, or smartphone without specialized software installation.

---

## 1. California Regulatory Basis & Statutory Authority

CARTT is built directly to enforce California regulations codified under Title 14 of the California Code of Regulations (CCR) and Division 3 of the California Public Resources Code (PRC):

| Regulatory Code | Subject Matter | CARTT Implementation |
| :--- | :--- | :--- |
| **14 CCR § 1722.5** | Blowout Prevention Equipment (BOPE) | Procedural 11" 5,000 psi stack; annular, pipe, blind shear rams, and choke/kill manifolds with low/high pressure test witnessing. |
| **DOGGR M07** | Accumulator Operating & Drawdown Standards | 16-bottle Koomey hydraulic skid with interactive 5-step, 2-minute drawdown test and Boyle's Law adiabatic calculation. |
| **API Spec 6A & 16A** | Wellhead Flanges & Gaskets | 12-stud API cross-star pattern bolt torquing to 1,450 ft-lbs with BX-154 ring gasket dry-seat verification. |
| **14 CCR § 1723** | Wellbore Plugging & Abandonment | Multi-string subsurface casing model, Class G cement plug tag witnessing with 3,000 lb minimum string slump. |
| **14 CCR § 1724.3** | Production Wellhead Safety & ESD | Christmas tree surface safety valves (SSV), subsurface controlled safety valves (SCSSV), and emergency shutdown actuators. |
| **14 CCR § 1775–1777** | Environmental Leases & Methane Emissions | 500 bbl stock tanks, thief hatch seating, secondary containment berm audits, and FLIR GF320 optical gas imaging infrared simulation. |
| **14 CCR § 1724.6–1724.10** | Underground Injection Control (UIC) | Class II injection wellhead, casing-tubing annulus, retrievable packer, and circular Barton chart SAPT witnessing. |

---

## 2. Technical Architecture & Engineering Invariants

### A. Procedural Three.js PBR Engine
- **Zero Heavy Asset Overhead**: Instead of downloading hundreds of megabytes of proprietary CAD files, CARTT models all components procedurally using Three.js native geometries, metallic roughness PBR shaders, and parametric dimensions.
- **Hardware Acceleration**: Sustained 60 FPS performance on standard government-issued Intel/AMD laptops with integrated GPUs.

### B. Cross-Platform WebXR Pipeline
- **Studio 3D Viewport**: OrbitControls with dynamic zoom, multi-touch gestures, and camera clipping.
- **Desktop Camera AR**: Projects virtual equipment onto live webcam feeds for desk-based training.
- **Mobile Smartphone Gyro AR**: Native iOS Safari and Android Chrome `DeviceOrientation` integration for 360° walkaround equipment inspection on rig floors.
- **Immersive WebXR**: Spatial headset support for Meta Quest and Apple Vision Pro browsers.

### C. Real-Time Cloud Synchronization
- **Google Cloud Firestore Backend**: Low-latency state synchronization allows trainers and students to collaborate in shared virtual rooms.
- **Unauthenticated Participant Mode**: Trainees join without login friction using direct links or QR codes.
- **Supervisory ABAC Security Rules**: Role-based access control partitioned between trainee telemetry and trainer fault injection.

### D. Offline Progressive Web App (PWA)
- Standard W3C Service Worker (`public/sw.js`) and Web App Manifest (`public/manifest.json`) allow full standalone desktop installation and offline execution in remote California oilfields lacking internet connectivity.

---

## 3. Training & Environmental Impact

1. **Safety & Zero-Emission Training**:
   - Engineers can witness emergency shut-down sequences, methane leaks, and hydraulic pressure kicks without venting greenhouse gases or exposing personnel to high-pressure fluids.
2. **Standardized QA/QC Auditing**:
   - Built-in Field Operations Review Form aligns district witnessing practices between Inland (Bakersfield), Coastal (Ventura), and Northern (Sacramento) districts, reducing audit variance.
3. **Continuous Curriculum Evolution**:
   - The integrated authoring engine allows training officers to add new drill scenarios as state regulations evolve.

*State of California · Department of Conservation · California Geologic Energy Management Division (CalGEM)*
