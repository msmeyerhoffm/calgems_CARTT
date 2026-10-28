# Visual App 6: BOPE Stack Nipple-Up (Wellhead Installation)

## Goal
Provide a hands-on mechanical simulation of "nippling up" (installing and torquing) a full Blowout Prevention Equipment (BOPE) stack onto a casinghead spool flange, complete with API BX-154 ring gasket inspection, 12-stud star pattern bolt torquing, BOPE test plug placement, and CalGEM 14 CCR § 1722.5 initial connection pressure test witnessing.

## Regulatory & Technical Basis
- **California Code of Regulations (14 CCR) Title 14 Division 2, Chapter 4 § 1722.5 (Blowout Prevention and Well Control Equipment)**:
  - Subsection (a): Flange faces, ring joint grooves, and ring gaskets must be thoroughly cleaned, inspected for radial scratches or pitting, and installed dry without grease or joint compound.
  - Subsection (b): Stud bolts must be torqued to manufacturer/API specification using an alternating cross-star sequence to prevent gasket pinch or flange warping.
  - Subsection (c): A drill-pipe retrievable BOPE test plug must be seated in the casinghead bowl to protect surface casing and formation from test pressures.
  - Subsection (e): Low-pressure test of 200–300 psi for 5 minutes; high-pressure test of rated working pressure (3,000 to 5,000 psi) for 10 minutes with zero observable leaks or $\le 10\%$ drop.

## Physical Schematic & Kinematics
1. **Rig Derrick Hoist & Rigging**:
   - Rig traveling block hook and 4-leg wire rope slings with lifting lugs on the Annular Preventer.
   - Hoist elevation slider ($0$ to $12$ feet above cellar floor).
2. **Casinghead Spool (11" 5,000 psi API 6BX)**:
   - 2-1/16" side wing gate valves with handwheels and digital pressure transducers.
   - Internal casing bowl with slips.
   - 4 tapered vertical guide pins that engage matching holes on the lower BOPE flange.
   - Precision machined API BX-154 octagonal ring joint groove.
3. **API BX-154 Steel Ring Gasket**:
   - Single-use octagonal cross-section high-tensile steel ring.
   - Interactive states: Clean/New (Spec Pass), RX-45 (Mismatched Profile - Fails), Pitted/Corroded (Used Ring - Fails).
4. **12 Flange Stud Bolts & Heavy Hex Nuts (ASTM A193 B7 / 2H)**:
   - 12 radial studs around flange circumference.
   - Interactive cross-star sequence ($1 \rightarrow 7 \rightarrow 4 \rightarrow 10 \rightarrow 2 \rightarrow 8 \rightarrow 5 \rightarrow 11 \rightarrow 3 \rightarrow 9 \rightarrow 6 \rightarrow 12$).
   - Target torque: 1,450 ft-lbs (lubricated).
5. **Drill-Pipe Retrievable BOPE Test Plug**:
   - Seated in casinghead bowl to isolate casing string below.

## Mobile Phone AR & Gyroscope Walkaround
- Instant QR code modal displays `https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app`.
- Automatic detection of touch devices with 1-finger orbit, 2-finger pinch zoom, and 2-finger pan.
- Gyroscope look mode (`DeviceOrientationEvent` with iOS Safari permission handling) allows inspectors to physically walk around the equipment twin on their phone in the classroom or rig site.
