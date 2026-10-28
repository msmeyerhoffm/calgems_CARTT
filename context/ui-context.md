# UI Context — Design Tokens & Visual Specifications

## Theme
Dark technical aerospace/energy command workspace. Dominant background is Dark Slate (`#1D2731`) paired with secondary surface containers (`#243340`), crisp white-to-mist typography (`#EBF1F5`), and CalGEM regulatory accents.

## Official Color Tokens

| Role | Token / CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | `--calgem-dark` | `#1D2731` | Deep base field, viewport backing, top bar |
| **Surface Container** | `--calgem-surface` | `#243340` | Dock panels, modal cards, telemetry containers |
| **Surface Hover** | `--calgem-surface-hover` | `#2D3F4F` | Button hovers, active card outlines |
| **Primary Action / Brand** | `--calgem-blue` | `#3B7EA1` | Primary CTA buttons, active tabs, brand accents |
| **Pacific Cyan** | `--calgem-cyan` | `#00B0DA` | Gas kick telemetry, fluid lines, active checklist items |
| **California Gold (Caution)**| `--calgem-gold` | `#FDB515` | Warnings, accumulator pre-charge indicator, shear rams |
| **Safety Vermilion (Alert)** | `--calgem-orange` | `#ED4E33` | High-pressure alerts, kill line indicators |
| **Crimson Red (Emergency)** | `--calgem-red` | `#BB2031` | ESD emergency shut-down buttons, failure states |
| **Flora Green (Pass/Compliance)**| `--calgem-green` | `#779A3E` | Test pass status, compliant QA/QC checklist items |
| **Slate Steel (Metal/Casing)**| `--calgem-steel` | `#526370` | Casing heads, flange bolt housings, muted metadata |
| **Light Mist (Text/Cards)** | `--calgem-mist` | `#EBF1F5` | Primary body text, contrasting light badges |
| **Earth Khaki (Formation/Cement)**| `--calgem-khaki`| `#DDD5C7` | Formation rock layers, cement plug tags |

## Typography

| Role | Font Family | Google Font Import | CSS Class |
| :--- | :--- | :--- | :--- |
| **Headings & Badges** | `Lora` (Serif) | `family=Lora:ital,wght@0,400..700` | `font-serif` |
| **UI Prose & Controls** | `Roboto` (Sans) | `family=Roboto:wght@300;400;500;700` | `font-sans` |
| **Telemetry & Numbers** | `Roboto Mono` | `family=Roboto+Mono:wght@400;500;600` | `font-mono tabular-nums` |

## Spatial HUD Layout Contract
- **Top Bar (3-Zone Contract)**:
  - Zone 1: Brand title `CalGEM AR Training Tool (CARTT)`.
  - Zone 2: Navigation & Visual App Switcher (`BOPE Stack`, `Wellbore Casing`, `Wellhead Tree`, `QA/QC Review`).
  - Zone 3: Spatial Mode Selector (`3D Studio`, `Camera AR`, `WebXR AR`, `Immersive VR`) & Trainer Mode Toggle.
- **Collapsible Bottom Dock**:
  - Pinned horizontally at bottom center (`max-w-5xl`, `mx-auto`, `mb-4`).
  - Contains tabbed panels: `Inspection Hotspots`, `Equipment Controls`, `Accumulator Test`, `Toolbox & Attachments`, `Fault Injection`.
  - Collapsible via `▾ Hide Controls` / `▴ Show Controls` button so users can inspect 3D models with 100% unobstructed visibility.
