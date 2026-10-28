/**
 * Pre-loaded Default Training Lessons
 * Featuring the flagship BOPE Clinic 2026 course and extensible modules.
 */

import { LessonConfig, ToolExtension } from '../types/cartt';

export const DEFAULT_LESSONS: LessonConfig[] = [
  {
    id: 'lesson_bope_clinic_2026',
    title: 'BOPE Clinic 2026: Equipment & Drawdown Witnessing',
    description: 'Master the 4 fundamental systems of Blowout Prevention Equipment, execute the 5-step 2-minute accumulator drawdown drill, and calculate Boyle\'s Law adiabatic gas expansion.',
    unitCode: 'UNIT-01 (14 CCR § 1722.5)',
    visualApp: 'bope',
    author: 'Well Control Training Operations (API RP 53)',
    dateCreated: '2026-10-26',
    steps: [
      {
        id: 'step_1_overview',
        title: 'Step 1: Inspect BOPE Stack & Drilling Mud Circuit',
        instruction: 'Inspect the primary stack from Kelly Cock to casinghead. Verify ring joint gaskets (BX/RX), standpipe valve, and choke/kill manifold line alignment.',
        regulatoryCitation: '14 CCR § 1722.5 & API RP 53',
        requiredAction: 'Select and inspect at least 3 BOPE component hotspots in 3D/AR mode.',
        isCompleted: false
      },
      {
        id: 'step_2_cut_power',
        title: 'Step 2: Accumulator Test — Cut Power (Start 2-Min Clock)',
        instruction: 'Turn off the electric triplex pump power switch. Confirm that the 16 accumulator bottles hold an initial charged pressure of 3,000 psi with 1,000 psi N2 pre-charge.',
        regulatoryCitation: 'BOPE Clinic Slide 14 / Step 1',
        requiredAction: 'Toggle the Triplex Pump Power switch to OFF.',
        isCompleted: false
      },
      {
        id: 'step_3_close_bag',
        title: 'Step 3: Close Annular Preventer ("Bag")',
        instruction: 'Actuate the 4-way valve to close the Annular Preventer. Requires 18.7 gallons of hydraulic fluid. Monitor pressure drop to approximately 1,980 psi.',
        regulatoryCitation: 'BOPE Clinic Slide 15 / Step 2',
        requiredAction: 'Actuate Annular 4-Way Valve to CLOSE.',
        isCompleted: false
      },
      {
        id: 'step_4_close_pipe',
        title: 'Step 4: Close Upper Pipe Rams',
        instruction: 'Actuate the 4-way valve to close the upper pipe rams around the drill pipe. Requires 4.57 gallons of fluid. Monitor pressure drop to approximately 1,810 psi.',
        regulatoryCitation: 'BOPE Clinic Slide 15 / Step 3',
        requiredAction: 'Actuate Pipe Ram 4-Way Valve to CLOSE.',
        isCompleted: false
      },
      {
        id: 'step_5_open_pipe',
        title: 'Step 5: Re-Open Pipe Rams',
        instruction: 'Actuate the 4-way valve to reopen the pipe rams. Requires 4.57 gallons of fluid. Monitor pressure drop to approximately 1,700 psi.',
        regulatoryCitation: 'BOPE Clinic Slide 15 / Step 4',
        requiredAction: 'Actuate Pipe Ram 4-Way Valve to OPEN.',
        isCompleted: false
      },
      {
        id: 'step_6_actuate_hcr',
        title: 'Step 6: Open HCR Hydraulic Choke Valve',
        instruction: 'Actuate the auxiliary control valve to open the HCR valve on the choke line. Requires 0.2 gallons. Final accumulator pressure must remain at or above 1,200 psi (200 psi above pre-charge).',
        regulatoryCitation: 'BOPE Clinic Slide 15 / Step 5',
        requiredAction: 'Actuate HCR Choke Valve to OPEN.',
        isCompleted: false
      },
      {
        id: 'step_7_verify_boyle',
        title: 'Step 7: Verify Boyle\'s Law Usable Fluid Compliance',
        instruction: 'Review the Boyle\'s Law adiabatic curve (gamma = 1.4). Verify that the 16 bottles supply 49.28 gallons of usable fluid, comfortably exceeding the 28.04 gallon stack requirement.',
        regulatoryCitation: 'Field Technical Standards § 4.2',
        requiredAction: 'Verify that final pressure is >= 1,200 psi and complete the QA/QC review.',
        isCompleted: false
      }
    ],
    hotspots: [
      {
        id: 'hs_annular',
        partId: 'annular_bag',
        title: 'Annular Preventer ("Bag")',
        description: 'Granville Knox elastomer packing element capable of sealing around drill pipe, drill collars, or open hole. Requires 18.7 gallons to close.',
        regulatoryCode: '14 CCR § 1722.5(c)',
        specTolerance: 'Rated Working Pressure: 3,000–5,000 psi; closing time < 30 sec.',
        position: [0, 4.2, 0]
      },
      {
        id: 'hs_upper_ram',
        partId: 'upper_pipe_ram',
        title: 'Upper Ram Preventer (Pipe Ram)',
        description: 'Hydraulically operated dual rams with steel body and molded elastomer face sized to seal around drill pipe. Requires 4.57 gallons to close.',
        regulatoryCode: '14 CCR § 1722.5(d)',
        specTolerance: 'Closing time < 30 sec; manual locking screws inspected.',
        position: [0, 3.2, 0]
      },
      {
        id: 'hs_lower_ram',
        partId: 'lower_blind_ram',
        title: 'Lower Ram Preventer (Blind/Shear)',
        description: 'Hardened tool steel blades capable of shearing drill pipe and completely sealing the open wellbore during catastrophic kicks.',
        regulatoryCode: '14 CCR § 1722.5(e)',
        specTolerance: 'Full shear at 3,000 psi hydraulic pressure; zero leak-off.',
        position: [0, 2.3, 0]
      },
      {
        id: 'hs_drilling_spool',
        partId: 'drilling_spool',
        title: 'Drilling Spool with Choke & Kill Lines',
        description: 'Heavy flanged spool providing side outlets for high-pressure kill line (mud pump tie-in) and choke line (HCR valve to adjustable manifold).',
        regulatoryCode: 'Field Technical Standards § 3.1',
        specTolerance: 'Flange bolt torque inspected; BX/RX ring gasket verified.',
        position: [0, 1.4, 0]
      },
      {
        id: 'hs_casinghead',
        partId: 'casinghead',
        title: 'Casinghead & BOPE Test Plug',
        description: 'Top of surface casing bowl where the BOPE test plug is seated to conduct high-pressure witness tests without pressuring casing formation.',
        regulatoryCode: '14 CCR § 1722.5(a)',
        specTolerance: 'Tested to 100% of Rated Working Pressure (RWP) for 10 min.',
        position: [0, 0.4, 0]
      }
    ]
  },
  {
    id: 'lesson_well_abandonment_qaqc',
    title: 'Well Abandonment Witnessing & Plug QA/QC Review',
    description: 'Verify subsurface casing strings, cleanout depths, Class G cement plug placement, tag weight minimums (3,000 lbs), and complete the official QA/QC review.',
    unitCode: 'UNIT-02 (14 CCR § 1723)',
    visualApp: 'wellbore',
    author: 'State Field Operations',
    dateCreated: '2026-10-26',
    steps: [
      {
        id: 'step_wa_1',
        title: 'Verify Cleanout Depth & Hole Condition',
        instruction: 'Confirm drill string cleanout to top of fish or permitted bottom plug depth (4,200 ft). Verify circulating mud weight and viscosity.',
        regulatoryCitation: '14 CCR § 1723(a)',
        requiredAction: 'Verify cleanout depth on the subsurface cross-section.',
        isCompleted: false
      },
      {
        id: 'step_wa_2',
        title: 'Witness Cement Squeeze & Placement',
        instruction: 'Observe Class G slurry pump volume. Monitor squeeze pressure lockup and ensure zero leak-off over 15 minutes.',
        regulatoryCitation: '14 CCR § 1723(b)',
        requiredAction: 'Observe cement plug column in the 3D cutaway.',
        isCompleted: false
      },
      {
        id: 'step_wa_3',
        title: 'Witness Cement Plug Tag (3,000 lb Weight Standard)',
        instruction: 'Lower tubing to tag the set cement plug at 3,000.0 ft. Slump full string weight of minimum 3,000 lbs to prove mechanical competence.',
        regulatoryCitation: '14 CCR § 1723(c)',
        requiredAction: 'Check weight indicator reads >= 3,000 lbs.',
        isCompleted: false
      },
      {
        id: 'step_wa_4',
        title: 'Complete Supervisor QA/QC Review in WellSTAR',
        instruction: 'Execute the full digital Field Certification QA/QC Checklist covering Sections A through F, noting 5% plug length compliance.',
        regulatoryCitation: 'Field Certification SOP Appendix',
        requiredAction: 'Open and complete the QA/QC Checklist modal.',
        isCompleted: false
      }
    ],
    hotspots: [
      {
        id: 'hs_cement_plug',
        partId: 'cement_plug_bottom',
        title: 'Class G Bottom Cement Plug',
        description: 'Hardened cement barrier across hydrocarbon zone. Tagged with minimum 3,000 lb drill string weight.',
        regulatoryCode: '14 CCR § 1723(c)',
        specTolerance: 'Tagged TOC within 5% of permitted depth; zero drop.',
        position: [0, -1.5, 0]
      },
      {
        id: 'hs_surface_casing',
        partId: 'surface_casing_shoe',
        title: 'Surface Casing Shoe & Freshwater Protection',
        description: 'Protects the base of usable freshwater (BUSD). Surface plug must extend from 25 ft below surface to ground level.',
        regulatoryCode: '14 CCR § 1723(e)',
        specTolerance: 'Minimum 25-ft surface plug column verified.',
        position: [0, 1.2, 0]
      }
    ]
  },
  {
    id: 'lesson_bope_nipple_up',
    title: 'BOPE Installation: Casinghead Nipple-Up & Torquing',
    description: 'Direct rig hoist rigging, ring gasket seating, cross-star stud bolt torquing, and initial 250 psi low / 5,000 psi high pressure testing onto the casinghead.',
    unitCode: 'UNIT-03 (14 CCR § 1722.5)',
    visualApp: 'bope_nipple_up',
    author: 'Drilling Engineering Operations Unit',
    dateCreated: '2026-10-27',
    steps: [
      {
        id: 'nu_step_1_inspect_flange',
        title: 'Step 1: Inspect Casinghead Flange & Ring Groove',
        instruction: 'Inspect the casinghead API 6B/6BX flange ring groove. Verify zero corrosion, zero pits, and absolute cleanliness before placing ring gasket.',
        regulatoryCitation: '14 CCR § 1722.5(a)',
        requiredAction: 'Verify casinghead groove cleanliness.',
        isCompleted: false
      },
      {
        id: 'nu_step_2_seat_gasket',
        title: 'Step 2: Inspect & Seat API BX-154 Ring Gasket',
        instruction: 'Select a clean, undamaged API BX-154 octagonal steel ring gasket. Place into casinghead groove without lubricant or grease.',
        regulatoryCitation: 'API Spec 6A & 14 CCR § 1722.5',
        requiredAction: 'Select BX-154 gasket and seat in groove.',
        isCompleted: false
      },
      {
        id: 'nu_step_3_lower_stack',
        title: 'Step 3: Lower Rig Hoist & Engage Guide Pins',
        instruction: 'Operate the traveling block hoist winch to lower the 28-foot BOPE stack. Ensure lateral displacement is < 0.25 inches and tilt is zero.',
        regulatoryCitation: 'API Spec 6A & Section 2',
        requiredAction: 'Lower stack to 0 ft elevation and engage landing pins.',
        isCompleted: false
      },
      {
        id: 'nu_step_4_torque_studs',
        title: 'Step 4: Torque Flange Studs in Cross-Star Pattern',
        instruction: 'Tighten all 12 flange stud bolts using the alternating star pattern (1-7-4-10-2-8-5-11-3-9-6-12) to the required 1,450 ft-lbs torque specification.',
        regulatoryCitation: 'API RP 53 & Field Inspection Guidelines',
        requiredAction: 'Torque all 12 stud bolts to 1,450 ft-lbs in star pattern.',
        isCompleted: false
      },
      {
        id: 'nu_step_5_seat_test_plug',
        title: 'Step 5: Run & Seat Drill-Pipe BOPE Test Plug',
        instruction: 'Seat the retrievable BOPE test plug in the casinghead bowl. This isolates the casing below from high test pressures.',
        regulatoryCitation: '14 CCR § 1722.5(c)',
        requiredAction: 'Seat test plug in casinghead bowl.',
        isCompleted: false
      },
      {
        id: 'nu_step_6_pressure_test',
        title: 'Step 6: Witness 250 psi Low / 5,000 psi High Pressure Test',
        instruction: 'Perform initial 250 psi low pressure test for 5 minutes, then pump to 5,000 psi high pressure test for 10 minutes with zero observable leakage.',
        regulatoryCitation: '14 CCR § 1722.5(e)',
        requiredAction: 'Execute Low and High Pressure tests.',
        isCompleted: false
      }
    ],
    hotspots: [
      {
        id: 'hs_casing_flange',
        partId: 'casinghead_flange',
        title: 'API 6BX Casinghead Flange',
        description: '11" 5,000 psi working pressure flange with precision machined BX-154 ring groove.',
        regulatoryCode: '14 CCR § 1722.5(a)',
        specTolerance: 'Zero radial scratches across gasket sealing face',
        position: [0, 0.9, 0]
      },
      {
        id: 'hs_gasket',
        partId: 'bx154_gasket',
        title: 'API BX-154 Ring Gasket',
        description: 'High-grade steel octagonal ring gasket. Pressure energized seal.',
        regulatoryCode: 'API Spec 6A',
        specTolerance: 'One-time use only; do not reuse ring gaskets',
        position: [0, 1.0, 0]
      },
      {
        id: 'hs_stud_bolts',
        partId: 'flange_studs',
        title: 'ASTM A193 B7 Stud Bolts & 2H Nuts',
        description: 'Twelve 1-5/8" diameter high-strength stud bolts requiring 1,450 ft-lbs final torque.',
        regulatoryCode: 'API RP 53',
        specTolerance: '1,450 ft-lbs ± 50 ft-lbs in cross-star sequence',
        position: [0.8, 1.0, 0]
      },
      {
        id: 'hs_test_plug',
        partId: 'bope_test_plug',
        title: 'Casinghead Retrievable BOPE Test Plug',
        description: 'Seats in casing bowl to prevent test pressure from over-pressuring casing shoe or open formation.',
        regulatoryCode: '14 CCR § 1722.5(c)',
        specTolerance: 'Elastomer seal cups rated to 10,000 psi differential',
        position: [0, 0.5, 0]
      }
    ]
  }
];

export const DEFAULT_TOOLS: ToolExtension[] = [
  {
    id: 'tool_ultrasonic_thickness',
    name: 'Ultrasonic Wall Thickness Gauge',
    category: 'measurement',
    icon: 'Radio',
    description: 'High-frequency ultrasonic transducer measuring pipe wall loss, erosion behind elbows, and corrosion on high-pressure manifold lines.',
    readingLabel: 'Wall Thickness',
    currentValue: '0.438',
    unit: 'in',
    calibrated: true,
    isEquipped: false,
    targetTolerance: 'API 53 min: ≥ 0.375 in (Pass: 0.438 in)'
  },
  {
    id: 'tool_digital_barton',
    name: 'Digital Barton Pressure Transducer',
    category: 'diagnostics',
    icon: 'Gauge',
    description: 'NIST-calibrated electronic pressure chart recorder capturing high-speed sampling during low (250 psi) and high (5,000 psi) witness tests.',
    readingLabel: 'Transducer Pressure',
    currentValue: '3,000',
    unit: 'psi',
    calibrated: true,
    isEquipped: true,
    targetTolerance: '14 CCR § 1722.5: Zero leak-off in 10 min hold'
  },
  {
    id: 'tool_laser_methane',
    name: 'Laser VOC & Methane Sniffer',
    category: 'safety',
    icon: 'Activity',
    description: 'Tunable diode laser absorption spectroscopy (TDLAS) probe measuring fugitive methane concentrations at wellhead flange packings.',
    readingLabel: 'Methane Concentration',
    currentValue: '12',
    unit: 'ppm',
    calibrated: true,
    isEquipped: false,
    targetTolerance: 'EPA Method 21: < 500 ppm fugitive threshold'
  },
  {
    id: 'tool_hydraulic_torque',
    name: 'Hydraulic Flange Torque Wrench',
    category: 'mechanical',
    icon: 'Wrench',
    description: 'Low-profile hydraulic torque multiplier ensuring stud bolts on API 6A flanged spools meet exact pre-load tension specifications.',
    readingLabel: 'Applied Bolt Torque',
    currentValue: '1,850',
    unit: 'ft-lbs',
    calibrated: true,
    isEquipped: false,
    targetTolerance: 'API Spec 6A Table 14: 1,850 ft-lbs (±25 ft-lbs)'
  }
];
