# Visual App 2: Wellbore Abandonment & Cementing (P&A)

## Goal
Provide a 3D subsurface digital twin of an oil/gas well undergoing permanent plug and abandonment (P&A) under CalGEM Title 14 CCR § 1723–1723.8, allowing engineers to witness cleanout depths, cement plug placement, tag weight tests, and fluid displacement.

## Design
- **Subsurface Geological Cutaway**: Layered stratigraphy (surface shale, sandstone reservoirs, limestone caprock) rendered with realistic earth textures.
- **Wellbore Casing Strings**:
  - Surface Casing (9 5/8" seated at 1,200 ft with surface plug).
  - Intermediate Casing (7" seated at 2,600 ft).
  - Production Casing / Liner (4 1/2" with perforations).
- **Cement Plug Assemblies**:
  - Bottom plug across hydrocarbon zone (Class G cement).
  - Intermediate isolating plug across freshwater barrier base (BUSD).
  - Surface plug (minimum 25-ft plug tagged at surface).

## Interactive Capabilities
- **Tag Weight Witness Verification**:
  - Calibrated hook load weight indicator verifying a minimum 3,000 lb string weight placed onto the set cement plug per CalGEM regulations.
- **5% Plug Length Tolerance Calculation**:
  - Dynamic verification checking that the tagged top of cement (TOC) is within the mandatory 5% variance of permitted depth.
- **Fluid Displacement & Squeeze Pressure**:
  - Real-time pressure chart showing squeeze pressure lockup and zero leak-off over a 15-minute test.
