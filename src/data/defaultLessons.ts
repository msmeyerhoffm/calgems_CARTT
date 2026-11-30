/**
 * Pre-loaded Default Training Lessons — Sequential Curriculum Starting at Module 1
 * Walks trainers & participants sequentially through Module 1 → Module 7 covering
 * ALL Well Abandonment & Cementing (Terminator 3) units, Excel cement calculations,
 * Tools & Fishing, 14-Step P&A Program, Site Restoration, BOPE Clinic 2026, and Surface/Env/UIC.
 */

import { LessonConfig, ToolExtension } from '../types/cartt';

export const DEFAULT_LESSONS: LessonConfig[] = [
  // =========================================================================
  // MODULE 1: WELL ABANDONMENT FUNDAMENTALS & TERMINATOR 3 ARCHITECTURE
  // =========================================================================
  {
    id: 'lesson_mod1_well_abd_intro',
    title: 'Module 1: Well Abandonment Fundamentals & Terminator 3 Anatomy',
    description:
      'Start here! Understand California Title 14 plugging authority, inspect Terminator 3 (API 04-021-00197, TD 6,792 ft) underground stratigraphy, casing strings, BOFW freshwater protection, and compare vertical, deviated, orphan, and Class II wells.',
    unitCode: 'MODULE 1 · 14 CCR § 1723',
    visualApp: 'wellbore',
    author: 'CalGEM Well Abandonment & P&A Curriculum',
    dateCreated: '2026-11-29',
    steps: [
      {
        id: 'm1_s1',
        title: 'Slide 1.1: Why We Plug & Abandon Wells in California',
        instruction:
          'Inspect the photorealistic underground cutaway of Terminator 3 (Section 39 Unit 3, Willows Beehive Bend, Glenn County). Notice how steel casings pass directly through the Base of Fresh Water (BOFW @ 1,665 ft) down to pressurized gas zones (5,510\'–6,000\'). Without permanent cement barriers, gas and brine migrate upward into drinking water and the atmosphere.',
        regulatoryCitation: '14 CCR § 1723 & PRC § 3228',
        calgemCitation: '14 CCR § 1723 & PRC § 3228',
        requiredAction: 'Zoom into the subsurface cutaway and inspect the 1,665\' BOFW aquifer layer.',
        isCompleted: false
      },
      {
        id: 'm1_s2',
        title: 'Slide 1.2: Reading the Terminator 3 Wellbore Diagram',
        instruction:
          'Open the embedded Wellbore Diagram PDF right inside the viewport. Verify spud date (03/26/1962), 9-5/8" 36# J-55 surface casing set to 1,620\' (cemented to surface), and 5-1/2" 17# J-55 production casing set to 6,152\' with existing annular cement stopping at 2,696\'—leaving 1,076 ft of uncemented open annulus right across BOFW!',
        regulatoryCitation: 'Terminator 3 Wellbore Diagram',
        calgemCitation: 'Terminator 3 Wellbore Diagram',
        requiredAction: 'Click "Official Diagrams & PPTs" in the stage bar to view Terminator 3 Wellbore Diagram.',
        isCompleted: false
      },
      {
        id: 'm1_s3',
        title: 'Slide 1.3: Well Types & Abandonment Complexity',
        instruction:
          'Switch to the Photorealistic Tools & Well Types Workshop and compare all 4 California well types: Vertical Dry Gas (Terminator 3), Deviated / Slant Well (MD vs. TVD slump risk), Corroded Orphan Well (methane/brine venting), and Class II UIC Injection Well (packer removal).',
        regulatoryCitation: '14 CCR § 1723.1–1723.9',
        calgemCitation: '14 CCR § 1723.1–1723.9',
        requiredAction: 'Compare Vertical, Deviated, Orphan, and Class II well types in the workshop.',
        isCompleted: false
      }
    ],
    hotspots: [
      {
        id: 'hs_t3_bofw',
        partId: 'bofw_aquifer',
        title: 'Base of Fresh Water (BOFW @ 1,665 ft)',
        description:
          'Protected California freshwater aquifer. Existing annulus cement stops at 2,696\', requiring 4 perforations at 1,715\' and a balanced/squeezed cement plug inside and outside the 5-1/2" casing up to 1,615\'.',
        regulatoryCode: '14 CCR § 1723.2',
        calgemCode: '14 CCR § 1723.2',
        specTolerance: 'Minimum 100 ft plug (50\' below to 50\' above BOFW & 9-5/8" shoe @ 1,620\').',
        position: [1.2, 4.1, 0.2]
      },
      {
        id: 'hs_t3_bottom_plug',
        partId: 'cement_plug_bottom',
        title: 'Forbes Gas Zone & Bottom Hydrocarbon Plug',
        description:
          'Terminator 3 produced gas from perforations at 5,510\'–6,000\' inside 5-1/2" 17# J-55 casing. Requires ~82+ CF Class G cement from 6,024\' fill to ≤ 5,410\' tagged with ≥ 3,000 lb.',
        regulatoryCode: '14 CCR § 1723.1 & § 1723(c)',
        calgemCode: '14 CCR § 1723.1 & § 1723(c)',
        specTolerance: 'TOC ≤ 5,410 ft (100\' above top perf); ≥ 3,000 lb hard tag.',
        position: [0, 0.9, 0]
      },
      {
        id: 'hs_t3_surface_shoe',
        partId: 'surface_casing_shoe',
        title: '9-5/8" Surface Casing (Shoe @ 1,620 ft)',
        description:
          '36 lb/ft J-55 surface casing set in 13-3/4" hole to 1,620\' and cemented solidly to surface with 1,092 CF when spudded on 03/26/1962.',
        regulatoryCode: 'Terminator 3 Wellbore Diagram',
        calgemCode: 'Terminator 3 Wellbore Diagram',
        specTolerance: 'Protected by 1,715\'–1,615\' squeezed plug across shoe & BOFW.',
        position: [0.5, 4.4, 0]
      },
      {
        id: 'hs_t3_welded_plate',
        partId: 'welded_plate_00197',
        title: '6-Foot Casing Cutoff & Welded "00197" Steel Plate',
        description:
          'Both 5-1/2" and 9-5/8" casings severed 6 ft below ground level, topped with solid Class G cement, and capped with a steel plate tack-welded with API suffix "00197".',
        regulatoryCode: '14 CCR § 1723.5 & OG159',
        calgemCode: '14 CCR § 1723.5 & OG159',
        specTolerance: 'Cut 5–10 ft below grade; full site restoration within 60 days.',
        position: [0, 5.4, 0]
      }
    ]
  },

  // =========================================================================
  // MODULE 2: CEMENTING PHYSICS, WATER DISPLACEMENT & EXCEL CALCULATOR LAB
  // =========================================================================
  {
    id: 'lesson_mod2_cement_calc_lab',
    title: 'Module 2: Cementing Math, Water Displacement & Live Excel Calculator',
    description:
      'Master exact Terminator 3 capacity factors (0.1336, 0.2526, 0.2960, 0.5259 cf/ft), slurry yields (1.15 vs 1.34 cf/sk), water displacement physics, and bad-fill failure modes (channeling, underfill, and formation fracturing).',
    unitCode: 'MODULE 2 · CEMENT MATH LAB',
    visualApp: 'wellbore',
    author: 'CalGEM Well Abandonment & P&A Curriculum',
    dateCreated: '2026-11-29',
    steps: [
      {
        id: 'm2_s1',
        title: 'Slide 2.1: Original Well Construction Cement Calculations (Page 2)',
        instruction:
          'In the Live Excel Cementing Calculator beside the cutaway, click "9-5/8" Orig" and "5-1/2" Orig". Verify how 600 sx Lead (1.34) + 250 sx Tail (1.15) = 1,092 CF cemented the surface casing to surface, and 400 sx Lead + 300 sx Tail = 881 CF filled 3,455 ft behind the 5-1/2" pipe to an existing TOC of 2,696 ft.',
        regulatoryCitation: 'P&A Program Page 2 (Well Construction)',
        calgemCitation: 'P&A Program Page 2 (Well Construction)',
        requiredAction: 'Inspect the 5-1/2" Orig preset and verify Calculated TOC = 2,696 ft.',
        isCompleted: false
      },
      {
        id: 'm2_s2',
        title: 'Slide 2.2: Live Bottom Plug Fill & Upward Water Displacement',
        instruction:
          'Select "Bottom Plug" in the calculator (0.1336 cf/ft inside 5-1/2" 17# casing). Enter 74 sacks at 1.15 cf/sk (85.1 CF) and click "Pump Calculated Volume Into Well". Watch the underground cutaway fill from 6,024\' to 5,387\' while pushing the blue water column upward!',
        regulatoryCitation: '14 CCR § 1723.1 (100\' Above Perfs)',
        calgemCitation: '14 CCR § 1723.1 (100\' Above Perfs)',
        requiredAction: 'Pump ≥ 72 sacks (≥ 82 CF) with Spacer ON and observe water rising.',
        isCompleted: false
      },
      {
        id: 'm2_s3',
        title: 'Slide 2.3: Demonstrating Bad Cement Jobs (Underfill & Water Channeling)',
        instruction:
          'Now reduce sacks to 38 sx (~44 CF) and switch "Spacer + Balance" OFF, then click Pump. Watch how insufficient cement leaves the 5,510\' gas perforations dangerously exposed AND skipping spacer causes mottled water channeling so the 3,000 lb tag sinks straight through soft cement!',
        regulatoryCitation: '14 CCR § 1723(c) (Plug Integrity)',
        calgemCitation: '14 CCR § 1723(c) (Plug Integrity)',
        requiredAction: 'Test an under-filled or un-spaced pump, then run Tag 3,000 lb to see failure.',
        isCompleted: false
      },
      {
        id: 'm2_s4',
        title: 'Slide 2.4: BOFW Squeeze Pressure vs. Formation Fracture (> 1,850 psi)',
        instruction:
          'Raise Squeeze Pressure above 1,850 psi and click "1,715\' Perf+Squeeze". Observe how over-pressuring fractures the sandstone formation laterally instead of building a clean vertical seal across the 1,665\' Base of Fresh Water.',
        regulatoryCitation: '14 CCR § 1723.2 (Frac Gradient)',
        calgemCitation: '14 CCR § 1723.2 (Frac Gradient)',
        requiredAction: 'Compare a safe 1,150 psi BOFW squeeze vs. an over-pressured 2,100 psi frac.',
        isCompleted: false
      }
    ],
    hotspots: []
  },

  // =========================================================================
  // MODULE 3: P&A TOOLS, MACHINERY & FISHING OPERATIONS ("ANYTHING IS A FISH")
  // =========================================================================
  {
    id: 'lesson_mod3_tools_fishing_lab',
    title: 'Module 3: P&A Tools, Rigs & Downhole Fishing ("Anything Is a Fish")',
    description:
      'Interact with photorealistic studio/field P&A tools (perforating guns, cement retainers, casing cutters, dump bailers, workover rigs, pump trucks, wireline lubricators) and master downhole fishing recovery.',
    unitCode: 'MODULE 3 · TOOLS & FISHING',
    visualApp: 'wellbore',
    author: 'CalGEM Well Abandonment & P&A Curriculum',
    dateCreated: '2026-11-29',
    steps: [
      {
        id: 'm3_s1',
        title: 'Slide 3.1: Downhole P&A Tools Workshop (Photorealistic & Reactive)',
        instruction:
          'Open the "Tools, Rigs & Well Types" tab. Click through all 6 downhole tools (Perforating Gun, Cast-Iron Cement Retainer, Bowen Overshot, Fishing Magnet, Hydraulic Casing Cutter, Glass-Disc Dump Bailer) and trigger each tool\'s interactive actuation to see how it works downhole.',
        regulatoryCitation: '14 CCR § 1723.2 & § 1723.5',
        calgemCitation: '14 CCR § 1723.2 & § 1723.5',
        requiredAction: 'Select and actuate at least 3 photorealistic downhole P&A tools.',
        isCompleted: false
      },
      {
        id: 'm3_s2',
        title: 'Slide 3.2: Surface Machinery — Workover Rig, Pump Truck & Wireline Unit',
        instruction:
          'Switch to the "Surface Machinery" category. Inspect real field photography of the double-derrick workover rig, red cementing pump truck, and E-line wireline lubricator truck used to execute Terminator 3\'s P&A program.',
        regulatoryCitation: 'P&A Program Steps 1, 4, 8',
        calgemCitation: 'P&A Program Steps 1, 4, 8',
        requiredAction: 'Inspect all 3 surface P&A rigs/trucks and actuate their operating telemetry.',
        isCompleted: false
      },
      {
        id: 'm3_s3',
        title: 'Slide 3.3: Fishing Lab — "Anything Unwanted Downhole Is a Fish"',
        instruction:
          'Open the "Fishing Lab" tab! Remember: a "fish" is NOT a real fish—it is ANY dropped wrench, parted tubing joint, tangled wireline birdsnest, or stuck packer obstructing the wellbore. Drop each of the 4 fish into Terminator 3 and match the correct fishing tool (Overshot, Spear, Magnet Basket, Wireline Grab, or Junk Mill).',
        regulatoryCitation: 'Wellbore Cleanout & Fishing SOP',
        calgemCitation: 'Wellbore Cleanout & Fishing SOP',
        requiredAction: 'Successfully retrieve at least 2 different fish in the Fishing Lab.',
        isCompleted: false
      }
    ],
    hotspots: []
  },

  // =========================================================================
  // MODULE 4: TERMINATOR 3 COMPLETE 14-STEP P&A PROGRAM & CALGEM WITNESSING
  // =========================================================================
  {
    id: 'lesson_mod4_terminator3_14step',
    title: 'Module 4: Terminator 3 Complete 14-Step P&A Program Witnessing',
    description:
      'Execute every single step (1 through 14) of the official Terminator 3 P&A Permit & Program—from rigging up Class II 3M BOPE and tagging 6,024\' fill to squeezing BOFW at 1,715\' and circulating 50\' backside returns.',
    unitCode: 'MODULE 4 · TERMINATOR 3 P&A',
    visualApp: 'wellbore',
    author: 'CalGEM Well Abandonment & P&A Curriculum',
    dateCreated: '2026-11-29',
    steps: [
      {
        id: 't3_step_1',
        title: 'Steps 1–3: MIRU Workover Rig, Circulate Clean & Witness Fill Tag (6,024\')',
        instruction:
          'Move in workover rig, test Class II 3M BOPE, unland 193 joints of 2-3/8" tubing, circulate fresh water, and witness the CalGEM SHALL cleanout tag on existing fill at 6,024 ft.',
        regulatoryCitation: 'P&A Permit §§ 1–2 / 14 CCR § 1723',
        calgemCitation: 'P&A Permit §§ 1–2 / 14 CCR § 1723',
        requiredAction: 'Step through Steps 1–3 in the Terminator 3 Live P&A sequencer.',
        isCompleted: false
      },
      {
        id: 't3_step_4',
        title: 'Steps 4–6: Pump Bottom Hydrocarbon Plug, WOC & Tag 5,410\' (≥ 3,000 lb)',
        instruction:
          'Pump ~84 CF Class G cement from 6,024\' to ≤ 5,410\' (covering 5,510\'–6,000\' perfs + 100\' cap), pull up and reverse circulate, WOC, and witness ≥ 3,000 lb hard tag weight.',
        regulatoryCitation: 'P&A Permit § 3 / 14 CCR § 1723.1',
        calgemCitation: 'P&A Permit § 3 / 14 CCR § 1723.1',
        requiredAction: 'Pump compliant bottom plug and execute the 3,000 lb Tag Test.',
        isCompleted: false
      },
      {
        id: 't3_step_8',
        title: 'Steps 7–11: Spot 72 pcf Mud, Shoot 1,715\' Perfs & Squeeze BOFW (1,665\')',
        instruction:
          'Spot 72 pcf bentonite mud to 1,715\', shoot 4 radial wireline perforations 50\' below BOFW, balance 60 CF inside + squeeze 40 CF outside across 1,665\' BOFW & 1,620\' shoe, WOC, and tag ≤ 1,615\'.',
        regulatoryCitation: 'P&A Permit §§ 4–5 / 14 CCR § 1723.2',
        calgemCitation: 'P&A Permit §§ 4–5 / 14 CCR § 1723.2',
        requiredAction: 'Execute the 1,715\' Perf+Squeeze safely below 1,850 psi and verify tag ≤ 1,615\'.',
        isCompleted: false
      },
      {
        id: 't3_step_13',
        title: 'Steps 12–13: Spot Upper Mud & Circulate 50\' Surface Backside Plug',
        instruction:
          'Spot 72 pcf mud to 50\', perforate 4 shots at 50\', and pump cement down 5-1/2" casing until clean cement visibly circulates back to surface up the 5-1/2" × 9-5/8" backside annulus.',
        regulatoryCitation: '14 CCR § 1723.5 (Backside Returns)',
        calgemCitation: '14 CCR § 1723.5 (Backside Returns)',
        requiredAction: 'Click "50\' Backside Plug" and confirm surface annular returns.',
        isCompleted: false
      }
    ],
    hotspots: []
  },

  // =========================================================================
  // MODULE 5: 6' CUTOFF, "00197" WELDED PLATE & SITE RESTORATION AUDIT
  // =========================================================================
  {
    id: 'lesson_mod5_site_restoration',
    title: 'Module 5: 6\' Cutoff, Welded "00197" Plate & Site Restoration (Right vs. Wrong)',
    description:
      'Witness the 6-foot casing cutoff and tack-welded API "00197" cap plate, then inspect real California field photographs comparing a properly abandoned clean field (PASS) vs. leftover hazards (VIOLATION).',
    unitCode: 'MODULE 5 · SITE RESTORATION',
    visualApp: 'wellbore',
    author: 'CalGEM Well Abandonment & P&A Curriculum',
    dateCreated: '2026-11-29',
    steps: [
      {
        id: 'm5_s1',
        title: 'Slide 5.1: 6-Foot Excavation, Casing Cutoff & Tack-Welded "00197" Plate',
        instruction:
          'Execute Step 14 ("Cut 6\' & Weld 00197"). Both 5-1/2" and 9-5/8" casings are severed 6 ft below grade, solid surface cement is confirmed inside both strings, and a steel plate bearing the last 5 API digits ("00197") is tack-welded before backfilling.',
        regulatoryCitation: '14 CCR § 1723.5 & Permit § 6',
        calgemCitation: '14 CCR § 1723.5 & Permit § 6',
        requiredAction: 'Trigger Step 14 Cutoff & inspect the real 00197 welded plate excavation photo.',
        isCompleted: false
      },
      {
        id: 'm5_s2',
        title: 'Slide 5.2: Abandoned RIGHT vs. Abandoned WRONG (Real Field Photo Audit)',
        instruction:
          'Open "Site Photos: Right vs. Wrong". Compare a compliant restored California field (zero pipes, zero cellar concrete, clean revegetated grade — Form OG159 PASS) against a non-compliant site with exposed corroded casing stubs, broken concrete, rusted flowlines, and hydrocarbon-stained soil (NOV VIOLATION).',
        regulatoryCitation: '14 CCR § 1776 & Form OG159',
        calgemCitation: '14 CCR § 1776 & Form OG159',
        requiredAction: 'Open Site Photos: Right vs. Wrong and verify all 6 audit findings.',
        isCompleted: false
      },
      {
        id: 'm5_s3',
        title: 'Slide 5.3: Final CalGEM Field Operations QA/QC Checklist Sign-Off',
        instruction:
          'Open the QA/QC Checklist from the bottom dock, verify all witnessing records, plug tag weights (≥ 3,000 lb), and photo documentation for WellSTAR filing within 60 days.',
        regulatoryCitation: 'CalGEM Field Operations SOP',
        calgemCitation: 'CalGEM Field Operations SOP',
        requiredAction: 'Open and review the QA/QC Checklist modal.',
        isCompleted: false
      }
    ],
    hotspots: []
  },

  // =========================================================================
  // MODULE 6: BOPE CLINIC 2026, DRAWDOWN & NIPPLE-UP
  // =========================================================================
  {
    id: 'lesson_bope_clinic_2026',
    title: 'Module 6: BOPE Clinic 2026 — Stack, Nipple-Up & 2-Min Accumulator Drawdown',
    description:
      'Master the 4 fundamental systems of Blowout Prevention Equipment from BOPE_Clinic_2026.pptx, execute the 5-step 2-minute accumulator drawdown drill, and calculate Boyle\'s Law adiabatic gas expansion.',
    unitCode: 'MODULE 6 · 14 CCR § 1722.5',
    visualApp: 'bope',
    author: 'Well Control Training Operations (API RP 53)',
    dateCreated: '2026-10-26',
    steps: [
      {
        id: 'step_1_overview',
        title: 'Step 1: Inspect BOPE Stack & Drilling Mud Circuit',
        instruction:
          'Inspect the primary stack from Annular Bag Preventer to Casinghead. Verify ring joint gaskets (BX/RX), standpipe valve, and choke/kill manifold line alignment.',
        regulatoryCitation: '14 CCR § 1722.5 & API RP 53',
        calgemCitation: '14 CCR § 1722.5 & API RP 53',
        requiredAction: 'Actuate rams or inspect BOPE component hotspots.',
        isCompleted: false
      },
      {
        id: 'step_2_cut_power',
        title: 'Step 2: Accumulator Test — Cut Power (Start 2-Min Clock)',
        instruction:
          'Turn off the electric triplex pump power switch. Confirm that the 16 accumulator bottles hold an initial charged pressure of 3,000 psi with 1,000 psi N2 pre-charge.',
        regulatoryCitation: 'BOPE Clinic Slide 14 / Step 1',
        calgemCitation: 'BOPE Clinic Slide 14 / Step 1',
        requiredAction: 'Open Koomey Drawdown Drill and cut Triplex Pump Power.',
        isCompleted: false
      },
      {
        id: 'step_3_close_bag',
        title: 'Step 3: Execute 5-Step Drawdown (Bag → Pipe → Open → HCR)',
        instruction:
          'Close Annular Bag (-18.7 gal), Close Pipe Ram (-4.57 gal), Open Pipe Ram (-4.57 gal), and Open HCR Valve (-0.2 gal). Confirm final accumulator pressure stays ≥ 1,200 psi (200 psi above N2 pre-charge).',
        regulatoryCitation: 'BOPE Clinic Slide 15 / 14 CCR § 1722.5',
        calgemCitation: 'BOPE Clinic Slide 15 / 14 CCR § 1722.5',
        requiredAction: 'Complete all steps of the 2-Minute Drawdown Drill.',
        isCompleted: false
      }
    ],
    hotspots: [
      {
        id: 'hs_annular',
        partId: 'annular_bag',
        title: 'Annular Preventer ("Bag")',
        description:
          'Elastomer packing element capable of sealing around drill pipe, drill collars, or open hole. Requires 18.7 gallons to close.',
        regulatoryCode: '14 CCR § 1722.5(c)',
        calgemCode: '14 CCR § 1722.5(c)',
        specTolerance: 'Rated Working Pressure: 3,000–5,000 psi; closing time < 30 sec.',
        position: [0, 4.2, 0]
      },
      {
        id: 'hs_upper_ram',
        partId: 'upper_pipe_ram',
        title: 'Upper Ram Preventer (Pipe Ram)',
        description:
          'Hydraulically operated dual rams sized to seal around drill pipe. Requires 4.57 gallons to close.',
        regulatoryCode: '14 CCR § 1722.5(d)',
        calgemCode: '14 CCR § 1722.5(d)',
        specTolerance: 'Closing time < 30 sec; manual locking screws inspected.',
        position: [0, 3.2, 0]
      },
      {
        id: 'hs_lower_ram',
        partId: 'lower_blind_ram',
        title: 'Lower Ram Preventer (Blind/Shear)',
        description:
          'Hardened tool steel blades capable of shearing drill pipe and sealing the open wellbore.',
        regulatoryCode: '14 CCR § 1722.5(e)',
        calgemCode: '14 CCR § 1722.5(e)',
        specTolerance: 'Full shear at 3,000 psi hydraulic pressure; zero leak-off.',
        position: [0, 2.3, 0]
      },
      {
        id: 'hs_drilling_spool',
        partId: 'drilling_spool',
        title: 'Drilling Spool with Choke & Kill Lines',
        description:
          'Heavy flanged spool providing side outlets for high-pressure kill line and HCR choke line.',
        regulatoryCode: 'Field Technical Standards § 3.1',
        calgemCode: 'Field Technical Standards § 3.1',
        specTolerance: 'Flange bolt torque inspected; BX/RX ring gasket verified.',
        position: [0, 1.4, 0]
      },
      {
        id: 'hs_casinghead',
        partId: 'casinghead',
        title: 'Casinghead & BOPE Test Plug',
        description:
          'Top of surface casing bowl where the BOPE test plug seats for high-pressure witness tests.',
        regulatoryCode: '14 CCR § 1722.5(a)',
        calgemCode: '14 CCR § 1722.5(a)',
        specTolerance: 'Tested to 100% of Rated Working Pressure (RWP) for 10 min.',
        position: [0, 0.4, 0]
      }
    ]
  },

  // =========================================================================
  // MODULE 7: PRODUCTION WELLHEAD ESD, ENVIRONMENTAL OGI & CLASS II UIC MIT
  // =========================================================================
  {
    id: 'lesson_production_wellhead',
    title: 'Module 7: Production Wellhead ESD, Environmental OGI & Class II UIC MIT',
    description:
      'Complete CalGEM surface & injection witnessing: Christmas tree ESD fail-close drill (14 CCR § 1724.3), FLIR OGI methane & berm audit (§ 1775), and Class II UIC 15-min SAPT chart test (§ 1724.10).',
    unitCode: 'MODULE 7 · SURFACE & UIC',
    visualApp: 'wellhead',
    author: 'CalGEM Field Engineering Operations',
    dateCreated: '2026-10-28',
    steps: [
      {
        id: 'step_wh_1',
        title: 'Step 1: Production Wellhead & Emergency Shutdown (ESD) Drill',
        instruction:
          'Inspect upper hydraulic master valve, lower master valve, and SCSSV safety line. Trigger the ESD actuator and verify fail-safe closure within 30 seconds.',
        regulatoryCitation: '14 CCR § 1724.3(d)',
        calgemCitation: '14 CCR § 1724.3(d)',
        requiredAction: 'Press the Trigger ESD System button and verify zero flowline pressure.',
        isCompleted: false
      },
      {
        id: 'step_env_2',
        title: 'Step 2: Environmental Lease FLIR OGI & Secondary Berm Audit',
        instruction:
          'Switch to Environmental Lease Inspection in Modules Drawer. Enable FLIR OGI thermal methane imaging, latch the venting thief hatch (< 500 ppm EPA Method 21), and verify 110% berm capacity.',
        regulatoryCitation: '14 CCR § 1775–1777',
        calgemCitation: '14 CCR § 1775–1777',
        requiredAction: 'Inspect Environmental FLIR OGI view and close open thief hatch.',
        isCompleted: false
      },
      {
        id: 'step_uic_3',
        title: 'Step 3: Class II UIC Mechanical Integrity Testing (SAPT)',
        instruction:
          'Switch to UIC Class II SAPT. Pressurize casing-tubing annulus to 500 psi, start the 15-minute circular Barton chart recorder, and verify < 10% pressure bleed-off.',
        regulatoryCitation: '14 CCR § 1724.10',
        calgemCitation: '14 CCR § 1724.10',
        requiredAction: 'Start the 15-minute SAPT Barton chart test and confirm PASS.',
        isCompleted: false
      }
    ],
    hotspots: [
      {
        id: 'hs_upper_master',
        partId: 'upper_master_valve',
        title: 'Upper Hydraulic Fail-Safe Master Valve',
        description:
          'Pneumatic/hydraulic gate valve that automatically slams closed upon loss of control pressure or ESD trip.',
        regulatoryCode: '14 CCR § 1724.3',
        calgemCode: '14 CCR § 1724.3',
        specTolerance: 'Closure time < 30 seconds; bubble-tight shut-off',
        position: [0, 2.4, 0]
      },
      {
        id: 'hs_choke_manifold',
        partId: 'production_choke',
        title: 'Production Wing Adjustable Choke',
        description:
          'Tungsten-carbide calibrated orifice regulating wellhead backpressure into sales line.',
        regulatoryCode: 'API Spec 6A',
        calgemCode: 'API Spec 6A',
        specTolerance: 'Pressure rating must equal or exceed tree rating',
        position: [1.2, 2.0, 0]
      }
    ]
  },

  // Preserved direct-access discipline lessons for Nipple-Up, Environmental, and UIC module drawer launches
  {
    id: 'lesson_bope_nipple_up',
    title: 'BOPE Installation: Casinghead Nipple-Up & Cross-Star Torquing',
    description:
      'Direct rig hoist rigging, BX-154 ring gasket seating, cross-star stud bolt torquing (1,450 ft-lbs), and 250 / 5,000 psi pressure testing.',
    unitCode: 'LAB · NIPPLE-UP (API 6A)',
    visualApp: 'bope_nipple_up',
    author: 'Drilling Engineering Operations Unit',
    dateCreated: '2026-10-27',
    steps: [
      {
        id: 'nu_step_1_inspect_flange',
        title: 'Step 1: Seat Clean API BX-154 Ring Gasket',
        instruction:
          'Verify clean casinghead groove and seat an undamaged octagonal API BX-154 steel ring gasket dry.',
        regulatoryCitation: 'API Spec 6A & 14 CCR § 1722.5',
        calgemCitation: 'API Spec 6A & 14 CCR § 1722.5',
        requiredAction: 'Select clean BX-154 gasket and seat in groove.',
        isCompleted: false
      },
      {
        id: 'nu_step_3_lower_stack',
        title: 'Step 2: Lower Stack, Torque 12 Studs Star Pattern & Pressure Test',
        instruction:
          'Align stack to 0 ft elevation, torque all 12 stud bolts to 1,450 ft-lbs in alternating star sequence, seat test plug, and witness 250 psi low / 5,000 psi high tests.',
        regulatoryCitation: '14 CCR § 1722.5(e)',
        calgemCitation: '14 CCR § 1722.5(e)',
        requiredAction: 'Land stack, torque all 12 studs, and run pressure tests.',
        isCompleted: false
      }
    ],
    hotspots: []
  },
  {
    id: 'lesson_environmental_lease',
    title: 'Environmental Lease Inspection: FLIR OGI Methane & Berm Audit',
    description:
      'Inspect tank battery secondary containment berms under 14 CCR § 1775, visualize fugitive methane leaks with simulated FLIR OGI thermal imaging, and verify < 500 ppm EPA Method 21 compliance.',
    unitCode: 'LAB · ENV (14 CCR § 1775)',
    visualApp: 'environmental',
    author: 'Environmental Compliance Unit',
    dateCreated: '2026-10-28',
    steps: [
      {
        id: 'step_env_1',
        title: 'Step 1: Activate FLIR OGI & Audit Containment Berm',
        instruction:
          'Enable FLIR OGI thermal imaging to detect fugitive methane venting from the open stock tank thief hatch, then latch the hatch to restore < 500 ppm compliance.',
        regulatoryCitation: '14 CCR § 1775–1777',
        calgemCitation: '14 CCR § 1775–1777',
        requiredAction: 'Toggle FLIR OGI View and close the thief hatch.',
        isCompleted: false
      }
    ],
    hotspots: []
  },
  {
    id: 'lesson_uic_mit',
    title: 'Class II UIC Mechanical Integrity Testing (SAPT)',
    description:
      'Witness a 15-minute Standard Annular Pressure Test (SAPT) at 500 psi on a Class II injection well under 14 CCR § 1724.10.',
    unitCode: 'LAB · UIC (14 CCR § 1724.10)',
    visualApp: 'uic',
    author: 'Underground Injection Control (UIC) Unit',
    dateCreated: '2026-10-28',
    steps: [
      {
        id: 'step_uic_1',
        title: 'Step 1: Pressurize Annulus to 500 psi & Run 15-Min Barton Chart',
        instruction:
          'Start the 15-minute circular Barton chart recorder and confirm casing-tubing annulus bleed-off remains below 10% (50 psi max).',
        regulatoryCitation: '14 CCR § 1724.10',
        calgemCitation: '14 CCR § 1724.10',
        requiredAction: 'Start the 15-minute SAPT chart recorder and verify PASS.',
        isCompleted: false
      }
    ],
    hotspots: []
  }
];

export const DEFAULT_TOOLS: ToolExtension[] = [
  {
    id: 'tool_ultrasonic_thickness',
    name: 'Ultrasonic Wall Thickness Gauge',
    category: 'measurement',
    icon: 'Radio',
    description:
      'High-frequency ultrasonic transducer measuring pipe wall loss, erosion behind elbows, and corrosion on high-pressure manifold and casing lines.',
    readingLabel: 'Wall Thickness',
    currentValue: '0.438',
    unit: 'in',
    calibrated: true,
    isEquipped: true,
    targetTolerance: 'API 53 min: ≥ 0.375 in (Pass: 0.438 in)'
  },
  {
    id: 'tool_digital_barton',
    name: 'Digital Barton Pressure Chart Recorder',
    category: 'diagnostics',
    icon: 'Gauge',
    description:
      'NIST-calibrated circular pressure chart recorder capturing continuous traces during BOPE tests, Terminator 3 BOFW squeezes, and UIC SAPT witnessing.',
    readingLabel: 'Transducer Pressure',
    currentValue: '1,150',
    unit: 'psi',
    calibrated: true,
    isEquipped: true,
    targetTolerance: '14 CCR § 1723.2 / § 1722.5: Zero leak-off hold'
  },
  {
    id: 'tool_perf_gun_ccl',
    name: 'Wireline Perforating Gun & CCL Locator',
    category: 'mechanical',
    icon: 'Activity',
    description:
      'Hollow-carrier 4-shot radial shaped-charge perforating assembly with Casing Collar Locator for Terminator 3 1,715\' BOFW and 50\' surface squeeze shots.',
    readingLabel: 'CCL Depth Lock',
    currentValue: '1,715.0',
    unit: 'ft',
    calibrated: true,
    isEquipped: false,
    targetTolerance: '14 CCR § 1723.2: 50\' below 1,665\' BOFW (±0.5 ft)'
  },
  {
    id: 'tool_casing_cutter',
    name: 'Hydraulic Internal Casing Cutter',
    category: 'mechanical',
    icon: 'Wrench',
    description:
      'Three-blade tungsten-carbide hydraulic cutter for severing uncemented casing strings or performing the mandatory 6-foot below-grade P&A cutoff.',
    readingLabel: 'Blade Extension PSI',
    currentValue: '1,100',
    unit: 'psi',
    calibrated: true,
    isEquipped: false,
    targetTolerance: '14 CCR § 1723.5: Cut 5–10 ft below grade'
  },
  {
    id: 'tool_fishing_magnet',
    name: 'Fishing Magnet & Bowen Overshot Kit',
    category: 'safety',
    icon: 'Activity',
    description:
      'Downhole recovery kit combining high-gauss permanent magnet, boot junk basket, and Series 150 spiral grapple overshot for clearing wellbore fish.',
    readingLabel: 'Magnetic Pull Capacity',
    currentValue: '650',
    unit: 'lbs',
    calibrated: true,
    isEquipped: false,
    targetTolerance: 'Cleanout verified to 6,024\' fill depth'
  },
  {
    id: 'tool_hydraulic_torque',
    name: 'Hydraulic Flange Torque Wrench',
    category: 'mechanical',
    icon: 'Wrench',
    description:
      'Low-profile hydraulic torque multiplier ensuring stud bolts on API 6A BOPE flanged spools meet exact pre-load tension specifications.',
    readingLabel: 'Applied Bolt Torque',
    currentValue: '1,450',
    unit: 'ft-lbs',
    calibrated: true,
    isEquipped: false,
    targetTolerance: 'API Spec 6A: 1,450 ft-lbs (±25 ft-lbs)'
  }
];
