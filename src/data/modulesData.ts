/**
 * modulesData.ts — CalGEM AR Training Tool (CARTT) Module Registry
 * Authoritative sequential curriculum (Module 1 → Module 7) plus direct 3D/AR equipment twins.
 */

import { VisualAppId } from '../types/cartt';

export interface InspectionModuleInfo {
  id: VisualAppId;
  moduleNumber: number;
  title: string;
  shortTitle: string;
  category: 'Drilling & Well Control' | 'Intervention & P&A' | 'Production & Surface' | 'Environmental & Compliance';
  regulation: string;
  description: string;
  competencies: string[];
  defaultLessonId: string;
  targetSubView?: 'terminator3' | 'fishing' | 'tools_encyclopedia' | 'site_restoration';
  iconName: string;
  tagColor: string;
}

export const CALGEM_INSPECTION_MODULES: InspectionModuleInfo[] = [
  {
    id: 'wellbore',
    moduleNumber: 1,
    title: 'Module 1: Well Abandonment Fundamentals & Terminator 3 Anatomy',
    shortTitle: 'Mod 1 · Well ABD Intro',
    category: 'Intervention & P&A',
    regulation: '14 CCR § 1723',
    description:
      'Start here: photorealistic underground cutaway of Terminator 3 (API 04-021-00197), official Wellbore Diagram PDF, BOFW freshwater protection, and comparison of vertical, deviated, orphan, and injection wells.',
    competencies: [
      'Terminator 3 Stratigraphy & Casings',
      'Embedded Official Wellbore Diagram',
      '1,665\' BOFW Freshwater Protection',
      '4 California Well Types Cutaway'
    ],
    defaultLessonId: 'lesson_mod1_well_abd_intro',
    targetSubView: 'terminator3',
    iconName: 'Layers',
    tagColor: '#779A3E'
  },
  {
    id: 'wellbore',
    moduleNumber: 2,
    title: 'Module 2: Cementing Math, Water Displacement & Excel Calculator',
    shortTitle: 'Mod 2 · Cement Calc',
    category: 'Intervention & P&A',
    regulation: 'P&A Program Pg. 2',
    description:
      'Live Excel-style Terminator 3 cementing spreadsheet linked directly to the photorealistic underground cutaway: calculate sacks, yields (1.15/1.34), capacity factors, upward water displacement, channeling, and frac pressure.',
    competencies: [
      'Exact 0.1336 / 0.2526 / 0.5259 cf/ft Math',
      'Orig. 1,092 CF & 881 CF (TOC 2,696\')',
      'Live Water Rise & Plug Fill Animation',
      'Underfill, Channeling & >1,850 psi Frac'
    ],
    defaultLessonId: 'lesson_mod2_cement_calc_lab',
    targetSubView: 'terminator3',
    iconName: 'Gauge',
    tagColor: '#00B0DA'
  },
  {
    id: 'wellbore',
    moduleNumber: 3,
    title: 'Module 3: Photorealistic P&A Tools, Rigs & Downhole Fishing Lab',
    shortTitle: 'Mod 3 · Tools & Fishing',
    category: 'Intervention & P&A',
    regulation: '14 CCR § 1723.2',
    description:
      'Interactive photorealistic workshop of real oilfield tools, workover rigs, cementing trucks, and wireline lubricators plus the "Anything Is a Fish" recovery lab.',
    competencies: [
      '6 Reactive Photorealistic Downhole Tools',
      'Workover Rig, Pump Truck & Wireline Unit',
      'Fishing Lab ("Anything Is a Fish")',
      'Overshot, Spear, Magnet, Grab & Mill'
    ],
    defaultLessonId: 'lesson_mod3_tools_fishing_lab',
    targetSubView: 'tools_encyclopedia',
    iconName: 'Anchor',
    tagColor: '#FDB515'
  },
  {
    id: 'wellbore',
    moduleNumber: 4,
    title: 'Module 4: Terminator 3 Complete 14-Step P&A Program Witnessing',
    shortTitle: 'Mod 4 · 14-Step P&A',
    category: 'Intervention & P&A',
    regulation: '14 CCR § 1723–1723.5',
    description:
      'Step through all 14 official Terminator 3 P&A permit steps: 6,024\' fill tag, 5,410\' bottom plug & 3,000 lb tag, 72 pcf mud, 1,715\' BOFW squeeze, and 50\' backside returns.',
    competencies: [
      'CalGEM SHALL vs. MAY Witnessing',
      '6,024\' Fill & 3,000 lb Hard Tag Test',
      '1,715\' 4-Shot Squeeze Across 1,665\' BOFW',
      '50\' Surface Plug & Backside Returns'
    ],
    defaultLessonId: 'lesson_mod4_terminator3_14step',
    targetSubView: 'terminator3',
    iconName: 'Layers',
    tagColor: '#3B7EA1'
  },
  {
    id: 'wellbore',
    moduleNumber: 5,
    title: 'Module 5: 6\' Cutoff, Welded "00197" Plate & Site Restoration Photos',
    shortTitle: 'Mod 5 · Site Restore',
    category: 'Environmental & Compliance',
    regulation: '14 CCR § 1723.5 & § 1776',
    description:
      'Witness the 6-foot casing cutoff and tack-welded "00197" API cap plate, then audit real California field photos of Abandoned Right (clean field) vs. Abandoned Wrong (leftover hazards).',
    competencies: [
      '6-Foot Excavated Cutoff & 00197 Plate',
      'Abandoned Right vs. Wrong Real Photos',
      '60-Day Form OG159 Compliance',
      'CalGEM QA/QC WellSTAR Sign-Off'
    ],
    defaultLessonId: 'lesson_mod5_site_restoration',
    targetSubView: 'site_restoration',
    iconName: 'Flame',
    tagColor: '#779A3E'
  },
  {
    id: 'bope',
    moduleNumber: 6,
    title: 'Module 6: BOPE Clinic 2026 — Stack, Nipple-Up & 2-Min Drawdown',
    shortTitle: 'Mod 6 · BOPE Clinic',
    category: 'Drilling & Well Control',
    regulation: '14 CCR § 1722.5',
    description:
      'Drilling well control stack with Annular bag preventer, pipe & blind/shear rams, Koomey 5-step 2-minute drawdown drill, and embedded BOPE Clinic 2026 PPT.',
    competencies: [
      'BOPE_Clinic_2026.pptx Deck',
      'Ram Closing & HCR Valve Actuation',
      'Boyle\'s Law 2-Min Drawdown Drill',
      'API BX-154 Nipple-Up & Star Torquing'
    ],
    defaultLessonId: 'lesson_bope_clinic_2026',
    iconName: 'Shield',
    tagColor: '#3B7EA1'
  },
  {
    id: 'bope_nipple_up',
    moduleNumber: 6,
    title: 'Lab 6B: BOPE Stack Nipple-Up & Flange Star-Torquing',
    shortTitle: 'Nipple-Up Flange',
    category: 'Drilling & Well Control',
    regulation: 'API Spec 6A & 14 CCR § 1722.5',
    description:
      'Rig traveling block hoisting, guide pin alignment, BX-154 ring gasket seating, 12-bolt star torquing sequence, and 250 / 5,000 psi pressure testing.',
    competencies: [
      'Winch Hoist Alignment',
      'API BX-154 Groove Seating',
      'Cross-Star Bolt Torquing',
      '250 / 5,000 psi Test Witness'
    ],
    defaultLessonId: 'lesson_bope_nipple_up',
    iconName: 'Anchor',
    tagColor: '#00B0DA'
  },
  {
    id: 'koomey',
    moduleNumber: 6,
    title: 'Lab 6C: Koomey 16-Bottle Accumulator Skid',
    shortTitle: 'Koomey Skid',
    category: 'Drilling & Well Control',
    regulation: 'DOGGR Manual M07',
    description:
      '16-bottle accumulator skid with 3,000 psi hydraulic charge, nitrogen bladders, triplex pump, and Boyle\'s Law adiabatic drawdown calculation.',
    competencies: [
      'N2 Pre-charge Verification',
      '5-Step Drawdown Drill',
      'Triplex Cut-off Witness',
      'Usable Fluid Calculation'
    ],
    defaultLessonId: 'lesson_bope_clinic_2026',
    iconName: 'Gauge',
    tagColor: '#FDB515'
  },
  {
    id: 'wellhead',
    moduleNumber: 7,
    title: 'Module 7: Production Wellhead ESD, Environmental OGI & UIC MIT',
    shortTitle: 'Mod 7 · Wellhead & ESD',
    category: 'Production & Surface',
    regulation: '14 CCR § 1724.3–1724.4',
    description:
      'High-pressure Christmas tree with upper/lower master valves, swab valve, wing chokes, SCSSV subsurface safety line, and emergency shutdown (ESD) actuator.',
    competencies: [
      'Critical Well Safeguards',
      'ESD Fail-Close Response (< 30s)',
      'Sustained Casing Pressure (SCP)',
      'Wing Choke Manifold Operation'
    ],
    defaultLessonId: 'lesson_production_wellhead',
    iconName: 'Activity',
    tagColor: '#ED4E33'
  },
  {
    id: 'environmental',
    moduleNumber: 7,
    title: 'Lab 7B: Environmental Lease Inspection & FLIR OGI Methane',
    shortTitle: 'Environmental & VOC',
    category: 'Environmental & Compliance',
    regulation: '14 CCR § 1775–1777',
    description:
      'Oilfield tank battery, secondary containment berm volume capacity audit (110% + 25-yr storm), FLIR OGI infrared thermal methane imaging, and EPA Method 21 VOC probe.',
    competencies: [
      'FLIR OGI Thermal View',
      'Thief Hatch Triage',
      'Secondary Berm Volume Audit',
      'EPA Method 21 VOC Sniffing (< 500 ppm)'
    ],
    defaultLessonId: 'lesson_environmental_lease',
    iconName: 'Flame',
    tagColor: '#779A3E'
  },
  {
    id: 'uic',
    moduleNumber: 7,
    title: 'Lab 7C: Class II UIC Mechanical Integrity Testing (SAPT)',
    shortTitle: 'UIC Class II SAPT',
    category: 'Intervention & P&A',
    regulation: '14 CCR § 1724.6–1724.10',
    description:
      'Class II water/steam injection well, casing-tubing annulus 500 psi Standard Annular Pressure Test (SAPT), circular Barton chart recorder, and packer isolation witness.',
    competencies: [
      'SAPT 15-Minute Test Run',
      '< 10% Pressure Bleed-off',
      'Packer Seating & Tension',
      'MASIP Limit Verification'
    ],
    defaultLessonId: 'lesson_uic_mit',
    iconName: 'Gauge',
    tagColor: '#3B7EA1'
  }
];
