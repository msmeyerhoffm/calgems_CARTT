# CalGEM AR Training Tool (CARTT) — Project Overview

## Overview
The CalGEM AR Training Tool (CARTT) is a cross-platform spatial flight simulator designed for California Geologic Energy Management Division (CalGEM) engineers, field compliance inspectors (FEs), and petroleum geologists. The tool enables learners to project full-scale, life-sized oilfield equipment—including Blowout Prevention Equipment (BOPE), Koomey Accumulator Skids, Subsurface Wellbores, and Production Wellheads—directly into classroom or field training environments using Augmented Reality (AR) or Virtual Reality (VR).

Operating in hazardous California oilfields requires strict adherence to California Code of Regulations (14 CCR) Title 14 Division 2, Chapter 4, and DOGGR/CalGEM Instruction Manual M07. CARTT provides a zero-risk tactile practice ground where engineers develop muscle memory on critical shut-in procedures, test nitrogen pre-charges, evaluate cement plug tags, and execute standardized Quality Assurance / Quality Control (QA/QC) witness protocols before inspecting active high-pressure energy sites.

## Target Users & Operational Needs
1. **CalGEM Field Inspectors & Field Engineers (FEs)**: Need hands-on practice identifying equipment components, verifying ring joint gaskets (BX/RX), witnessing pressure tests, tagging cement plugs with minimum 3,000 lb string weight, and recording defensible WellSTAR inspection documentation.
2. **Associate & Senior Oil & Gas Engineers (AOGE / SOGE)**: Need scenario-based review tools to evaluate blowout risks, interpret Boyle's Law accumulator drawdown physics, and audit field inspection reports.
3. **CalGEM Training Officers & District Supervisors**: Need an extensible, customizable authoring engine to create new drills, place custom 3D inspection hotspots, inject equipment fault scenarios (leaks, kicks, electrical pump failure), and grade student performance against official QA/QC rubrics as regulations evolve.

## Main Features & Functionality
1. **Universal 4-Mode Spatial Spectrum**:
   - **3D Engineering Studio**: Desktop workstation mode with 360° orbit, calipers, and vertical exploded-view disassembly.
   - **Desktop Webcam AR**: Real-time WebRTC camera passthrough with planar tabletop/floor projection reticle for any Mac or Windows PC.
   - **Mobile WebXR AR**: Native spatial camera passthrough on tablets, phones, and Meta Quest passthrough.
   - **Immersive VR Rig Floor**: Full 360° virtual offshore/onshore drilling rig floor with 6DOF controller laser pointers.
2. **Flagship Visual App: Full BOPE Stack & Koomey Unit**:
   - Exact procedural model matching the official CalGEM schematic: Upper/Lower Kelly Cocks, Standpipe with 4" Valve, Rotary Hose, Flowline, Annular Preventer ("Bag"), Upper Ram, Lower Ram, Drilling Spool with Kill Line & Choke Line (HCR valve, master valves, targeted tee, adjustable chokes), Lowermost Ram, and Casinghead with seated BOPE Test Plug.
   - 16-bottle Koomey Skid with nitrogen bladder cutaway.
   - 5-step 2-minute Drawdown Drill simulating exact calibrated pressures (3000 $\rightarrow$ 1980 $\rightarrow$ 1810 $\rightarrow$ 1700 $\rightarrow$ 1660 psi, remaining $\ge 1,200\text{ psi}$).
   - Boyle's Law physics engine with isothermal compression and adiabatic expansion ($\gamma = 1.4$).
3. **Visual Apps Ecosystem**:
   - Subsurface Wellbore Abandonment & Cementing (casing strings, cement plug placement, tag depth caliper, 3,000 lb weight indicator).
   - Production Wellhead & Surface Safety Devices (Xmas tree, master/wing valves, chokes, ESD safety actuators).
4. **Trainer Authoring & Customization Engine**:
   - Create and edit lessons with custom steps, target pressures, and inspection hotspots.
   - Fault Injection panel: Inject pressure drops, gas kicks, valve locks, or slow ram closures to test student diagnostic reflexes.
   - Export and import lesson configuration files as JSON packages.
5. **Pluggable Equipment Tool Registry**:
   - Dynamic attachment sockets on 3D models for field testing instruments (ultrasonic thickness gauges, digital pressure transducers, VOC laser sniffers, hydraulic torque wrenches).
6. **Official CalGEM Field Engineer QA/QC Review Checklist**:
   - Standardized digital review form supporting the CalGEM Field Certification Program (FCP) SOP: Operations Reviewed, Sections A–F, documentation completeness ($\ge 98\%$), enforcement defensibility ($\ge 95\%$), and supervisory sign-off.

## Business Goals & Success Criteria
- **Zero-Casualty Risk Reduction**: Eliminate field training errors by pre-certifying engineers on virtual high-pressure infrastructure.
- **Executive & District Buy-In**: Provide a seamless, zero-install WebXR presentation tool that runs on executive laptops and transitions directly into future VR headset deployments.
- **Regulatory Defensibility**: 100% compliance with 14 CCR § 1722.5, § 1723, § 1724.3, and DOGGR Manual M07.

## Project Scope & Limitations
- **In Scope**: Procedural 3D models, WebXR AR/VR sessions, WebRTC webcam passthrough, BOPE schematic, Koomey drawdown physics, trainer authoring engine, dynamic tool extension registry, official QA/QC checklist, and local storage persistence.
- **Out of Scope**: Native iOS App Store packaging (WebXR standard chosen for universal browser reach); proprietary cloud server backend (all state persists locally and via portable JSON exports).
