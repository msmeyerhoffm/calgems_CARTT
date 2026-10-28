# Visual App 1: BOPE Stack & Koomey Accumulator Unit

## Goal
Provide a physically accurate, interactive 3D and AR digital twin of a complete Blowout Prevention Equipment (BOPE) stack and a 16-bottle hydraulic Koomey accumulator unit, enabling field engineers to practice CalGEM Title 14 CCR § 1722.5 and DOGGR Manual M07 inspection and testing protocols.

## Design
- **Visual Style**: Industrial safety red enamel on main preventer bodies and accumulator skid, matte cast iron casinghead, brass/chrome high-pressure fittings, and brushed steel flanges.
- **Physical Schematic Hierarchy** (Top to Bottom):
  1. Upper & Lower Kelly Cocks
  2. Standpipe with 4" Valve, Pressure Gauge & Rotary Hose
  3. Flow line
  4. Annular Preventer ("Bag") with rubber packing element
  5. Upper Ram Preventer (Pipe Ram)
  6. Lower Ram Preventer (Blind/Shear Ram)
  7. Drilling Spool with Kill Line (Check valve, Master valve, High-pressure access valve) and Choke Line (HCR hydraulic valve, Master valve, Targeted Tee, Adjustable Chokes)
  8. Lowermost Ram Preventer (Variable Bore Ram)
  9. Casinghead with side outlet valves and seated BOPE Test Plug
- **Koomey Accumulator Skid**:
  - 16 × 10-gal accumulator bottles with nitrogen bladder cutaway.
  - Electrical triplex pump with on/off switch.
  - Manifold regulator and Annular regulator valves.
  - 3 Bourdon pressure dials: Accumulator Pressure (3,000 psi), Manifold Pressure (1,500 psi), Annular Pressure (800 psi).

## Interactive Capabilities
- **5-Step Accumulator Drawdown Drill (2-Minute Rule)**:
  - Step 1: Cut power (3,000 psi initial charge).
  - Step 2: Close Bag (requires 18.7 gal $\rightarrow$ pressure drops to 1,980 psi).
  - Step 3: Close Pipe Rams (requires 4.57 gal $\rightarrow$ pressure drops to 1,810 psi).
  - Step 4: Open Pipe Rams (requires 4.57 gal $\rightarrow$ pressure drops to 1,700 psi).
  - Step 5: Actuate Aux / HCR (requires 0.2 gal $\rightarrow$ pressure drops to 1,660 psi).
  - Step 6: Verify final pressure $\ge 1,200\text{ psi}$ (200 psi above 1,000 psi pre-charge).
  - Step 7: Re-engage power and time hydraulic recharge.
- **Boyle's Law Physics Engine**:
  - Isothermal compression: $P_1 V_1 = P_2 V_2 \implies 1000 \times 10 = 3000 \times V_2 \implies V_2 = 3.333\text{ gal}$.
  - Adiabatic expansion for diatomic gas ($N_2$, $\gamma = 1.4$): $P_1 (V_1^{1.4}) = P_2 (V_2^{1.4}) \implies V_1 = 6.413\text{ gal}$ @ 1,200 psi.
  - Usable fluid: $6.413 - 3.333 = 3.08\text{ gal/bottle} \times 16 = 49.28\text{ gal}$ (exceeds 28.04 gal requirement by $+75.7\%$).
- **Vertical Exploded View**: Smooth slider separating components along Y-axis for ring gasket (BX/RX) and seal inspections.
