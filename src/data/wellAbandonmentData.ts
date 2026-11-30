/**
 * wellAbandonmentData.ts — Authoritative Terminator 3 Well P&A Program,
 * Exact Excel Cementing Calculations (from P&A Program Page 2),
 * Fishing Operations Catalog, Photorealistic Tools/Machinery/Well Types Workshop,
 * Embedded Official PDFs/Diagrams, and Real-Photo Site Restoration Audit Data.
 */

import rightSiteImg from '../assets/images/well_site_abandoned_right_1795961740919.jpg';
import rightMultiWellImg from '../assets/images/site_abandoned_multiwell_active_1795974615379.jpg';
import wrongSiteImg from '../assets/images/well_site_abandoned_wrong_1795961740850.jpg';
import workoverRigImg from '../assets/images/workover_rig_cementing_field_1795961742340.jpg';
import fishingToolsImg from '../assets/images/downhole_fishing_tools_photo_1795961742946.jpg';
import perfRetainerImg from '../assets/images/perforating_gun_retainer_photo_1795961745639.jpg';
import weldedPlateImg from '../assets/images/welded_casing_plate_excavation_1795961744923.jpg';
import subsurfaceCutawayImg from '../assets/images/terminator3_subsurface_cutaway_1795963808722.jpg';
import casingCutterRealImg from '../assets/images/tool_casing_cutter_real_1795974616066.jpg';
import castIronRetainerImg from '../assets/images/tool_cast_iron_retainer_1795974609249.jpg';
import dumpBailerDistinctImg from '../assets/images/tool_wireline_bailer_distinct_1795974611081.jpg';
import bowenOvershotImg from '../assets/images/tool_bowen_overshot_grapple_1795974611740.jpg';
import fishingMagnetImg from '../assets/images/tool_fishing_magnet_real_1795974613116.jpg';
import gaugesBenchImg from '../assets/images/tool_ultrasonic_barton_gauges_1795963812326.jpg';
import wirelineTruckImg from '../assets/images/tool_wireline_lubricator_truck_1795963814465.jpg';
import wellTypesCutawayImg from '../assets/images/well_deviated_vs_vertical_cutaway_1795963813995.jpg';
import bopeLifelikeImg from '../assets/images/cartt_ar_lifelike_1793148250435.jpg';
import koomeySimImg from '../assets/images/cartt_koomey_sim_1793148252385.jpg';
import vrRigImg from '../assets/images/cartt_vr_rig_1793148253177.jpg';
import arHangarImg from '../assets/images/cartt_ar_hangar_1793148252728.jpg';
import realBopeStackImg from '../assets/images/real_bope_stack_photo_1795979293468.jpg';
import realBopeNippleUpImg from '../assets/images/real_bope_nippleup_photo_1795979293699.jpg';
import realKoomeySkidImg from '../assets/images/real_koomey_skid_photo_1795979295293.jpg';
import realWellheadTreeImg from '../assets/images/real_wellhead_tree_photo_1795979296424.jpg';
import realEnvironmentalLeaseImg from '../assets/images/real_environmental_lease_photo_1795979297662.jpg';
import realWellboreTopDownImg from '../assets/images/real_wellbore_topdown_photo_1795979298818.jpg';

import { FishTypeId, FishingToolId, TagTargetId, WellboreState } from '../types/cartt';

export const WELL_ABD_IMAGES = {
  subsurfaceCutaway: subsurfaceCutawayImg,
  abandonedRight: rightSiteImg,
  abandonedMultiWell: rightMultiWellImg,
  abandonedWrong: wrongSiteImg,
  workoverRig: workoverRigImg,
  fishingTools: fishingToolsImg,
  perfRetainer: perfRetainerImg,
  weldedPlate: weldedPlateImg,
  casingCutter: casingCutterRealImg,
  castIronRetainer: castIronRetainerImg,
  dumpBailer: dumpBailerDistinctImg,
  bowenOvershot: bowenOvershotImg,
  fishingMagnet: fishingMagnetImg,
  gaugesBench: gaugesBenchImg,
  wirelineTruck: wirelineTruckImg,
  wellTypesCutaway: wellTypesCutawayImg,
  bopeLifelike: bopeLifelikeImg,
  koomeySim: koomeySimImg,
  vrRig: vrRigImg,
  arHangar: arHangarImg,
  realBopeStack: realBopeStackImg,
  realBopeNippleUp: realBopeNippleUpImg,
  realKoomeySkid: realKoomeySkidImg,
  realWellheadTree: realWellheadTreeImg,
  realEnvironmentalLease: realEnvironmentalLeaseImg,
  realWellboreTopDown: realWellboreTopDownImg,
  referenceCutaway: `${import.meta.env.BASE_URL}assets/aistudio/Media_item_1__7__3ff67b70.jpg`
};

/** Official uploaded Terminator 3 & BOPE PDF/PPT documents embedded in the AR workspace */
export interface OfficialDocumentRef {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  category: 'diagram' | 'program' | 'permit' | 'ppt';
  highlights: string[];
}

export const WELL_ABD_DOCUMENTS: OfficialDocumentRef[] = [
  {
    id: 'doc_wellbore_diagram',
    title: 'Wellbore Diagram — Terminator 3',
    subtitle: 'Section 39 Unit 3 · API 04-021-00197 · TD 6,792 ft',
    url: `${import.meta.env.BASE_URL}assets/aistudio/Wellbore_Diagram_-_Terminator_3_42dcd518.pdf`,
    category: 'diagram',
    highlights: [
      '9-5/8" 36# J-55 Surface Casing @ 1,620\' (Cemented to surface)',
      '5-1/2" 17# J-55 Prod Casing @ 6,152\' (Existing Annulus TOC @ 2,696\')',
      'BOFW @ 1,665\' · Kione @ 2,936\' · Forbes @ 4,694\' · Dobbins @ 6,712\'',
      'Produced Gas Perfs: 5,510\'–6,000\' · Existing Fill @ 6,024\''
    ]
  },
  {
    id: 'doc_pa_program',
    title: 'P&A Program & Cement Calculation Sheet — Terminator 3',
    subtitle: '14-Step Program + Page 2 Well Construction Cement Math',
    url: `${import.meta.env.BASE_URL}assets/aistudio/P_A_program_-_Terminator_3_3bc609c2.pdf`,
    category: 'program',
    highlights: [
      'Surface Casing: 600 sx Lead (1.34) + 250 sx Tail (1.15) = 1,092 CF → 2,026\' fill',
      'Production Casing: 400 sx Lead (1.34) + 300 sx Tail (1.15) = 881 CF → TOC 2,696\'',
      'Bottom Plug: 6,024\'→5,410\' (0.1336 cf/ft) · BOFW: 1,715\' perf, 60 CF bal + 40 CF sqz',
      'Surface Plug: 50\' perfs w/ backside returns · Cut 6\' below grade + 00197 plate'
    ]
  },
  {
    id: 'doc_pa_permit',
    title: 'CalGEM P&A Permit — Terminator 3',
    subtitle: 'Mandatory Witnessing Requirements (SHALL vs. MAY)',
    url: `${import.meta.env.BASE_URL}assets/aistudio/P_A_Permit_-_Terminator_3_625b98f1.pdf`,
    category: 'permit',
    highlights: [
      'CalGEM SHALL witness fill tag @ 6,024\' and bottom plug tag ≤ 5,410\' (≥ 3,000 lb)',
      'CalGEM SHALL witness 1,715\' squeeze perfs & BOFW plug tag ≤ 1,615\'',
      'CalGEM SHALL witness 50\' surface plug backside returns & 6\' welded "00197" plate',
      'Form OG159 & complete surface site restoration required within 60 days'
    ]
  },
  {
    id: 'doc_bope_ppt',
    title: 'BOPE Clinic 2026 Presentation Deck',
    subtitle: 'API RP 53 · 14 CCR § 1722.5 · 2-Min Accumulator Drawdown',
    url: `${import.meta.env.BASE_URL}assets/aistudio/BOPE_Clinic_2026.pptx_c1a3f189.pdf`,
    category: 'ppt',
    highlights: [
      'Class II 3M BOPE stack configuration required for Terminator 3 Step 1',
      '5-Step 2-Minute Accumulator Drawdown & Boyle\'s Law usable fluid math',
      'Ring Joint Gaskets (BX/RX), 250 psi low / 5,000 psi high pressure witness'
    ]
  }
];

/** Exact well parameters from Wellbore Diagram & P&A Permit — Terminator 3 */
export const TERMINATOR_3_SPECS = {
  wellName: 'Terminator 3 (Section 39 Unit 3)',
  apiNumber: '04-021-00197',
  apiSuffix: '00197',
  field: 'Willows Beehive Bend, Glenn County, CA',
  wellType: 'Dry Gas Well (Vertical)',
  spudDate: '03/26/1962',
  kbElevFt: 12.6,
  groundElevFt: 104.0,
  totalDepthFt: 6792,
  surfaceCasing: {
    size: '9-5/8" 36 lb/ft J-55',
    holeSize: '13-3/4"',
    depthFt: 1620,
    capacityInsideCfPerFt: 0.434,
    annulusOpenHoleCfPerFt: 0.5259,
    cementedToSurface: true
  },
  productionCasing: {
    size: '5-1/2" 17 lb/ft J-55',
    holeSize: '8-3/4"',
    depthFt: 6152,
    existingAnnulusTocFt: 2696,
    capacityCfPerFt: 0.1336, // Inside 5-1/2" 17# casing (7.485 ft/cf)
    annulusOpenHoleCfPerFt: 0.2526, // 5-1/2" x 8-3/4" open hole (3.9589 ft/cf)
    annulusSurfaceCasingCfPerFt: 0.296 // 5-1/2" x 9-5/8" annulus (3.3784 ft/cf)
  },
  tubing: {
    size: '2-3/8" J-55 (193 joints)',
    openEndedDepthFt: 5989
  },
  formations: [
    { name: 'BOFW (Base of Fresh Water)', depthFt: 1665, note: 'Protected freshwater aquifer — requires 100 ft plug inside & out' },
    { name: 'Kione Formation', depthFt: 2936, note: 'Upper Cretaceous sandstone interval' },
    { name: 'Forbes Formation', depthFt: 4694, note: 'Primary gas-producing shale/sand sequence' },
    { name: 'Dobbins Formation', depthFt: 6712, note: 'Deep shale below existing bottom plugs' }
  ],
  perforations: {
    topPerfFt: 5510,
    bottomPerfFt: 6000,
    existingFillTopFt: 6024,
    existingPlugs: "6,094'–6,152' & 6,152'–6,792'"
  },
  fracPressurePsi: 1850
};

/** Exact Excel-style Cementing & Well-Filling Presets from Terminator 3 P&A Program Page 2 */
export interface CementCalcPreset {
  id: 'bottom_plug' | 'bofw_squeeze' | 'surface_plug' | 'orig_surface_csg' | 'orig_prod_csg';
  label: string;
  shortLabel: string;
  intervalDesc: string;
  bottomDepthFt: number;
  targetTocFt: number;
  capacityLabel: string;
  capacityCfPerFt: number;
  defaultSacks: number;
  defaultYieldCfPerSk: number;
  slurryDensityPcf: number;
  defaultExcessPct: number;
  shoeSubtractCf: number;
  formulaNote: string;
}

export const TERMINATOR_3_EXCEL_PRESETS: CementCalcPreset[] = [
  {
    id: 'bottom_plug',
    label: 'P&A Bottom Plug (6,024\' → ≤ 5,410\')',
    shortLabel: 'Bottom Plug',
    intervalDesc: 'Inside 5-1/2" 17# Casing across 5,510\'–6,000\' gas perfs + 100\' cap',
    bottomDepthFt: 6024,
    targetTocFt: 5410,
    capacityLabel: '5-1/2" 17# ID (0.1336 cf/ft)',
    capacityCfPerFt: 0.1336,
    defaultSacks: 74,
    defaultYieldCfPerSk: 1.15,
    slurryDensityPcf: 117,
    defaultExcessPct: 0,
    shoeSubtractCf: 0,
    formulaNote: '614 ft × 0.1336 cf/ft = 82.03 CF min (72 sx Neat Class G @ 1.15 cf/sk)'
  },
  {
    id: 'bofw_squeeze',
    label: 'P&A BOFW Squeeze (1,715\' → ≤ 1,615\')',
    shortLabel: 'BOFW Squeeze',
    intervalDesc: '4 shots @ 1,715\' · Balance 60 CF inside + Squeeze 40 CF into 5-1/2"×8-3/4" annulus',
    bottomDepthFt: 1715,
    targetTocFt: 1615,
    capacityLabel: 'In + Out Annulus (0.3862 cf/ft)',
    capacityCfPerFt: 0.3862,
    defaultSacks: 87,
    defaultYieldCfPerSk: 1.15,
    slurryDensityPcf: 117,
    defaultExcessPct: 0,
    shoeSubtractCf: 0,
    formulaNote: '100 CF total (60 CF balanced inside + 40 CF squeezed outside across 1,665\' BOFW)'
  },
  {
    id: 'surface_plug',
    label: 'P&A 50\' Surface Backside Plug',
    shortLabel: '50\' Surface',
    intervalDesc: '4 shots @ 50\' · Fill 5-1/2" ID (0.1336) + 5-1/2"×9-5/8" Backside (0.2960)',
    bottomDepthFt: 50,
    targetTocFt: 0,
    capacityLabel: 'ID + Backside (0.4296 cf/ft)',
    capacityCfPerFt: 0.4296,
    defaultSacks: 31,
    defaultYieldCfPerSk: 1.15,
    slurryDensityPcf: 117,
    defaultExcessPct: 15,
    shoeSubtractCf: 0,
    formulaNote: '50 ft × (0.1336 + 0.2960) = 21.5 CF + excess → circulate clean cement to surface!'
  },
  {
    id: 'orig_prod_csg',
    label: 'Well Construction: 5-1/2" Prod Casing (TOC 2,696\')',
    shortLabel: '5-1/2" Orig',
    intervalDesc: '400 sx Lead (1.34) + 300 sx Tail (1.15) = 881 CF in 5-1/2"×8-3/4" hole',
    bottomDepthFt: 6152,
    targetTocFt: 2696,
    capacityLabel: '5-1/2"×8-3/4" OH (0.2526 cf/ft)',
    capacityCfPerFt: 0.2526,
    defaultSacks: 700,
    defaultYieldCfPerSk: 1.2586,
    slurryDensityPcf: 114,
    defaultExcessPct: 0,
    shoeSubtractCf: 8.2,
    formulaNote: '(881 − 8.2 shoe) × 3.9589 ft/cf = 3,455\' fill → 6,152\' − 3,455\' = 2,696\' TOC!'
  },
  {
    id: 'orig_surface_csg',
    label: 'Well Construction: 9-5/8" Surface Casing (1,620\')',
    shortLabel: '9-5/8" Orig',
    intervalDesc: '600 sx Lead (1.34) + 250 sx Tail (1.15) = 1,092 CF in 9-5/8"×13-3/4" hole',
    bottomDepthFt: 1620,
    targetTocFt: 0,
    capacityLabel: '9-5/8"×13-3/4" OH (0.5259 cf/ft)',
    capacityCfPerFt: 0.5259,
    defaultSacks: 850,
    defaultYieldCfPerSk: 1.2847,
    slurryDensityPcf: 113,
    defaultExcessPct: 0,
    shoeSubtractCf: 26.5,
    formulaNote: '(1,092 − 26.5 shoe) × 1.9015 ft/cf = 2,026\' annular fill (cement to surface + 25%)'
  }
];

export interface TerminatorProgramStep {
  step: number;
  title: string;
  shortTitle: string;
  depthFocus: string;
  calgemWitness: 'SHALL' | 'MAY' | 'OFFICE';
  citation: string;
  actionSummary: string;
  explanation: string;
  targetCamera: 'full' | 'surface_bfw' | 'hydrocarbon';
}

export const TERMINATOR_3_PROGRAM_STEPS: TerminatorProgramStep[] = [
  {
    step: 1,
    title: 'Move In Workover Rig & Test Class II 3M BOPE',
    shortTitle: '1. Rig & BOPE',
    depthFocus: 'Surface (0 ft)',
    calgemWitness: 'MAY',
    citation: 'P&A Permit § 1 / 14 CCR § 1722.5',
    actionSummary: 'MIRU workover rig, blow down tubing/casing, install & pressure-test 3M Class II BOPE.',
    explanation: 'Before pulling the wellhead or disturbing downhole pressure, a 3,000 psi Class II BOPE stack is nippled up and verified leak-free.',
    targetCamera: 'surface_bfw'
  },
  {
    step: 2,
    title: 'Unland 2-3/8" Tubing & Circulate Clean Water',
    shortTitle: '2. Circulate Water',
    depthFocus: "5,989' KB",
    calgemWitness: 'MAY',
    citation: 'P&A Program Step 2',
    actionSummary: 'Unland 193 joints of 2-3/8" J-55 tubing and circulate fresh water to kill well & clean casing.',
    explanation: 'Circulating clean fluid removes residual gas and debris so subsequent Class G cement sets without contamination.',
    targetCamera: 'full'
  },
  {
    step: 3,
    title: 'Tag Existing Fill at 6,024 ft',
    shortTitle: '3. Tag Fill 6,024\'',
    depthFocus: "6,024' KB",
    calgemWitness: 'SHALL',
    citation: 'P&A Permit § 2 / 14 CCR § 1723',
    actionSummary: 'Run 2-3/8" tubing down to tag existing sand/debris fill at 6,024 ft (below 6,000\' bottom perf).',
    explanation: 'CalGEM SHALL witness cleanout/fill tag depth so the bottom hydrocarbon plug covers all open perforations (5,510\'–6,000\').',
    targetCamera: 'hydrocarbon'
  },
  {
    step: 4,
    title: 'Pump Class G Bottom Hydrocarbon Plug (6,024\' → 5,410\')',
    shortTitle: '4. Bottom Plug',
    depthFocus: "6,024'–5,410'",
    calgemWitness: 'SHALL',
    citation: '14 CCR § 1723.1 (100\' Above Perfs)',
    actionSummary: 'Pump ~82+ CF Class G cement (0.1336 cf/ft inside 5-1/2") to cover perfs 5,510\'–6,000\' plus 100\' above.',
    explanation: 'Watch the underground cutaway: as cement enters the casing, water is displaced upward! Under-pumping leaves top perfs exposed; skipping spacer causes water channeling.',
    targetCamera: 'hydrocarbon'
  },
  {
    step: 5,
    title: 'Pull Above Plug & Reverse Circulate Clean',
    shortTitle: '5. Reverse Circ',
    depthFocus: "5,300' KB",
    calgemWitness: 'MAY',
    citation: 'P&A Program Step 5',
    actionSummary: 'Pull tubing 100\' above calculated TOC and reverse circulate to strip excess cement off pipe.',
    explanation: 'Reverse circulating cleans the tubing string and dresses the top of the cement column cleanly at 5,410\'.',
    targetCamera: 'hydrocarbon'
  },
  {
    step: 6,
    title: 'WOC & Tag Bottom Plug at ≤ 5,410\' (≥ 3,000 lb Weight)',
    shortTitle: '6. Tag 5,410\'',
    depthFocus: "5,410' KB",
    calgemWitness: 'SHALL',
    citation: 'P&A Permit § 3 / 14 CCR § 1723(c)',
    actionSummary: 'Wait on cement (WOC), then lower tubing to tag hard cement at 5,410\' with at least 3,000 lb string weight.',
    explanation: 'If cement was contaminated by water channeling, the plug stays soft and the tubing sinks straight through it during the 3,000 lb tag test!',
    targetCamera: 'hydrocarbon'
  },
  {
    step: 7,
    title: 'Spot 72 pcf Abandonment Mud (5,410\' → 1,715\')',
    shortTitle: '7. Spot 72# Mud',
    depthFocus: "5,410'–1,715'",
    calgemWitness: 'MAY',
    citation: '14 CCR § 1723(b)',
    actionSummary: 'Fill casing between hydrocarbon plug and BFW plug with 72 pcf bentonite mud fluid.',
    explanation: 'Heavy gelled bentonite mud prevents fluid migration and supports wellbore pressure across the Kione & Forbes intervals.',
    targetCamera: 'full'
  },
  {
    step: 8,
    title: 'Pull Tubing & Shoot 4 Perforations at 1,715 ft',
    shortTitle: '8. Shoot 1,715\'',
    depthFocus: "1,715' (50' Below BOFW)",
    calgemWitness: 'SHALL',
    citation: 'P&A Permit § 4 / 14 CCR § 1723.2',
    actionSummary: 'Run wireline perforating gun to 1,715 ft (50\' below 1,665\' BOFW) and fire 4 radial shots through 5-1/2" casing.',
    explanation: 'Because existing annulus cement stopped at 2,696\', there is open annulus across the 1,665\' freshwater base. Perforating at 1,715\' lets us squeeze cement OUTSIDE the casing.',
    targetCamera: 'surface_bfw'
  },
  {
    step: 9,
    title: 'Balance 60 CF & Squeeze 40 CF Across BOFW (1,665\')',
    shortTitle: '9. BFW Squeeze',
    depthFocus: "1,715'–1,615' (In & Out)",
    calgemWitness: 'SHALL',
    citation: '14 CCR § 1723.2 (BOFW Barrier)',
    actionSummary: 'Pump 60 CF inside 5-1/2" casing + squeeze 40 CF through 1,715\' perfs into 5-1/2" × 8-3/4" annulus up past 1,620\' shoe.',
    explanation: 'Watch the squeeze pressure! Exceeding 1,850 psi frac gradient fractures the sandstone formation; proper squeeze seals BOTH inside and outside the casing across the Base of Fresh Water.',
    targetCamera: 'surface_bfw'
  },
  {
    step: 10,
    title: 'Reverse Circulate Above BFW Plug',
    shortTitle: '10. Clean BFW',
    depthFocus: "1,500' KB",
    calgemWitness: 'MAY',
    citation: 'P&A Program Step 10',
    actionSummary: 'Pull workstring above 1,615\' and reverse circulate clean to prevent sticking pipe.',
    explanation: 'Clears excess slurry above the freshwater barrier plug before waiting on cement to cure.',
    targetCamera: 'surface_bfw'
  },
  {
    step: 11,
    title: 'WOC & Tag BFW Plug at ≤ 1,615 ft',
    shortTitle: '11. Tag 1,615\'',
    depthFocus: "1,615' KB",
    calgemWitness: 'SHALL',
    citation: 'P&A Permit § 5 / 14 CCR § 1723.2',
    actionSummary: 'Wait on cement and witness hard plug tag at or above 1,615\' (covering 50\' above BOFW & 9-5/8" shoe at 1,620\').',
    explanation: 'CalGEM SHALL witness this freshwater protection tag to guarantee California groundwater aquifers are permanently isolated.',
    targetCamera: 'surface_bfw'
  },
  {
    step: 12,
    title: 'Spot 72 pcf Mud to 50 ft',
    shortTitle: '12. Upper Mud',
    depthFocus: "1,615'–50'",
    calgemWitness: 'MAY',
    citation: 'P&A Program Step 12',
    actionSummary: 'Displace remaining upper casing with 72 pcf bentonite mud from 1,615\' up to 50 ft.',
    explanation: 'Leaves the upper wellbore full of heavy protective mud up to the surface plug perforation depth.',
    targetCamera: 'surface_bfw'
  },
  {
    step: 13,
    title: 'Perforate at 50 ft & Circulate Surface Plug (Backside Returns)',
    shortTitle: '13. 50\' Surf Plug',
    depthFocus: "50' → Surface (Both Strings)",
    calgemWitness: 'SHALL',
    citation: '14 CCR § 1723.5 (Surface Plug)',
    actionSummary: 'Shoot 4 shots at 50 ft and pump cement down 5-1/2" casing until clean cement returns to surface on the 5-1/2" × 9-5/8" backside!',
    explanation: 'Backside returns prove that BOTH the inner 5-1/2" pipe and the outer 5-1/2" × 9-5/8" annulus are solidly cemented to surface.',
    targetCamera: 'surface_bfw'
  },
  {
    step: 14,
    title: 'Cut Casing 6\' Below Grade, Weld "00197" Plate & Restore Field',
    shortTitle: '14. Cut & Restore',
    depthFocus: "6' Below Ground Level",
    calgemWitness: 'SHALL',
    citation: '14 CCR § 1723.5 & § 1776 (OG159)',
    actionSummary: 'Excavate cellar, cut 5-1/2" & 9-5/8" casing 6\' below ground, tack-weld steel plate stamped "00197", backfill & restore field within 60 days.',
    explanation: 'A properly abandoned well leaves ZERO surface equipment—just a clean, leveled, revegetated California field.',
    targetCamera: 'surface_bfw'
  }
];

/** Exact static water depth before pumping bottom plug (1,200 ft GL so normal 84 CF rises to ~571 ft, while over-pumping spills out surface!) */
export const STATIC_WATER_LEVEL_FT = 1200;

/** Compute Terminator 3 bottom plug TOC from pumped CF using exact 0.1336 cf/ft capacity (NO artificial clamp!) */
export function computeBottomPlugTopFt(pumpedCf: number): number {
  if (pumpedCf <= 0) return 6024;
  const fillLengthFt = pumpedCf / TERMINATOR_3_SPECS.productionCasing.capacityCfPerFt;
  return Math.max(0, Math.round(6024 - fillLengthFt));
}

/**
 * Real-world consequence if operator pumps cement BEFORE retrieving a stuck downhole fish:
 * Slurry bridges directly on top of the fish at `fishDepthFt` instead of reaching the 5,510'-6,000' perfs,
 * permanently cementing the fish in place and leaving an unsealed gas migration channel underneath!
 */
export function computeFishBridgedOutcome(
  pumpedCf: number,
  state: WellboreState
): {
  isFishBlocking: boolean;
  bridgedTocFt: number;
  fishName: string;
} {
  const isFishBlocking =
    state.activeFishType !== 'none' &&
    state.fishStatus !== 'retrieved' &&
    state.fishStatus !== 'none' &&
    state.fishDepthFt > 0 &&
    state.fishDepthFt < 6024;
  const fishSpec = FISH_CATALOG.find((f) => f.id === state.activeFishType);
  const fillFt = pumpedCf / TERMINATOR_3_SPECS.productionCasing.capacityCfPerFt;
  const bridgedTocFt = Math.max(0, Math.round(state.fishDepthFt - fillFt));
  return {
    isFishBlocking,
    bridgedTocFt,
    fishName: fishSpec ? fishSpec.nickname : 'Unretrieved Fish'
  };
}

/**
 * Compute exact Terminator 3 BOFW plug TOC from total slurry CF across 1,715' squeeze perfs.
 * Combined inside 5-1/2" (0.1336) + outside 5-1/2"x8-3/4" annulus (0.2526) = 0.3862 cf/ft.
 * If squeezedOutside is false, uses pure 5-1/2" ID capacity (0.1336 cf/ft).
 */
export function computeBfwPlugTopFt(totalOrBalancedCf: number, combinedInAndOut = true): number {
  if (totalOrBalancedCf <= 0) return 1715;
  const cap = combinedInAndOut
    ? TERMINATOR_3_SPECS.productionCasing.capacityCfPerFt +
      TERMINATOR_3_SPECS.productionCasing.annulusOpenHoleCfPerFt
    : TERMINATOR_3_SPECS.productionCasing.capacityCfPerFt;
  return Math.max(0, Math.round(1715 - totalOrBalancedCf / cap));
}

/** Compute exact outside annular cement top above 1,715' perfs (0.2526 cf/ft in 5-1/2" x 8-3/4" OH) */
export function computeBfwOutsideTopFt(squeezeCf: number): number {
  if (squeezeCf <= 0) return 1715;
  return Math.max(0, Math.round(1715 - squeezeCf / TERMINATOR_3_SPECS.productionCasing.annulusOpenHoleCfPerFt));
}

/**
 * Compute exact water column rise and surface cellar overflow (bbls) for any pumped cement volume.
 * As cement fills upward by `riseFt`, the incompressible water column above rises by the exact same height;
 * any excess above 0 ft GL spills over the surface cellar into return tanks!
 */
export function computeWaterDisplacement(
  baseWaterDepthFt: number,
  pumpedCf: number,
  capacityCfPerFt: number = TERMINATOR_3_SPECS.productionCasing.capacityCfPerFt
): { newWaterLevelFt: number; riseFt: number; overflowBbls: number } {
  if (pumpedCf <= 0) {
    return { newWaterLevelFt: baseWaterDepthFt, riseFt: 0, overflowBbls: 0 };
  }
  const riseFt = Math.round(pumpedCf / capacityCfPerFt);
  const newWaterLevelFt = Math.max(0, baseWaterDepthFt - riseFt);
  const overflowFt = Math.max(0, riseFt - baseWaterDepthFt);
  const overflowBbls = Number(((overflowFt * capacityCfPerFt) / 5.6146).toFixed(1));
  return { newWaterLevelFt, riseFt, overflowBbls };
}

/**
 * Evaluate a CalGEM-witnessed PPT Plug Tag (14 CCR § 1723(c) & Terminator 3 Permit):
 * - fill_6024: Step 3 Cleanout/Fill tag at 6,024 ft (below 6,000' bottom perf)
 * - bottom_5410: Step 6 Bottom Hydrocarbon Plug tag <= 5,410 ft with >= 3,000 lb string weight
 * - bfw_1615: Step 11 BOFW Freshwater Plug tag <= 1,615 ft with >= 3,000 lb string weight
 */
export function evaluatePlugTag(
  target: TagTargetId,
  state: WellboreState,
  appliedWeightLbs: number
): {
  passed: boolean;
  taggedDepthFt: number;
  observedWeightLbs: number;
  title: string;
  message: string;
  sankThroughSoftCement: boolean;
} {
  if (target === 'fill_6024') {
    if (state.tubingStuckInCement) {
      return {
        passed: false,
        taggedDepthFt: state.tubingDepthFt,
        observedWeightLbs: 0,
        title: 'TAG FAILED — Tubing Cemented in Hole!',
        message: 'Excessive over-fill cemented the 2-3/8" tubing string in place. Cannot lower to tag 6,024\' fill!',
        sankThroughSoftCement: false
      };
    }
    return {
      passed: true,
      taggedDepthFt: 6024,
      observedWeightLbs: Math.max(1500, appliedWeightLbs),
      title: 'FILL TAG VERIFIED @ 6,024 ft (Step 3 PASS)',
      message: '2-3/8" tubing tagged existing sand fill cleanly at 6,024\' KB (24\' below 6,000\' bottom perf). Cleared for bottom plug placement.',
      sankThroughSoftCement: false
    };
  }

  if (target === 'bottom_5410') {
    if (state.bottomPlugPumpedCf <= 0) {
      return {
        passed: false,
        taggedDepthFt: 6024,
        observedWeightLbs: 0,
        title: 'TAG FAILED — No Bottom Plug Pumped!',
        message: 'Tubing dropped straight to 6,024\' existing fill. Pump at least 82 CF (72+ sx) of Class G cement first.',
        sankThroughSoftCement: false
      };
    }
    if (state.cementErrorMode === 'fish_bridged') {
      return {
        passed: false,
        taggedDepthFt: state.bottomPlugTopFt,
        observedWeightLbs: appliedWeightLbs,
        title: `FALSE HIGH TAG @ ${state.bottomPlugTopFt.toLocaleString()}' — BRIDGED OVER UNRETRIEVED FISH!`,
        message: `Cement bridged atop the unretrieved fish at ${state.fishDepthFt.toLocaleString()}' and cemented it permanently! The 5,510'–6,000' gas perforations below the fish are UNSEALED & migrating gas — CalGEM 14 CCR § 1723 VIOLATION! Must mill out cement & fish.`,
        sankThroughSoftCement: false
      };
    }
    if (state.tubingStuckInCement) {
      return {
        passed: false,
        taggedDepthFt: state.tubingDepthFt,
        observedWeightLbs: 0,
        title: 'TAG ABORTED — Tubing Stuck in Over-Filled Cement!',
        message: `Over-pumping ${state.bottomPlugPumpedCf} CF raised TOC to ${state.bottomPlugTopFt.toLocaleString()}' and cemented the tubing string! Must wash over or cut & fish tubing.`,
        sankThroughSoftCement: false
      };
    }
    const isChanneled =
      state.cementErrorMode === 'water_channel' || state.bottomPlugHardness === 'contaminated';
    if (isChanneled) {
      const sinkDepth = Math.min(6010, state.bottomPlugTopFt + 360);
      return {
        passed: false,
        taggedDepthFt: sinkDepth,
        observedWeightLbs: 750,
        title: `SOFT PLUG FAILURE — Tubing Sank to ${sinkDepth.toLocaleString()}'!`,
        message: `Skipped spacer/balance caused water channeling. Under ${appliedWeightLbs.toLocaleString()} lb, tubing punched right through green mushy cement with only 750 lb drag! Must re-spot plug.`,
        sankThroughSoftCement: true
      };
    }
    if (appliedWeightLbs < 3000) {
      return {
        passed: false,
        taggedDepthFt: state.bottomPlugTopFt,
        observedWeightLbs: appliedWeightLbs,
        title: `WITNESS FAIL — Insufficient Tag Weight (${appliedWeightLbs.toLocaleString()} lb < 3,000 lb)`,
        message: `Per CalGEM 14 CCR § 1723(c) & PPT standard, operator MUST slack off at least 3,000 lb string weight to prove hard set. Increase tag weight to ≥ 3,000 lb.`,
        sankThroughSoftCement: false
      };
    }
    if (state.bottomPlugTopFt > 5410) {
      const exposedPerfNote =
        state.bottomPlugTopFt > 5510
          ? ' CRITICAL: 5,510\'–6,000\' gas perforations remain EXPOSED & venting!'
          : ' Short of mandatory 100\' cap above 5,510\' top perf.';
      return {
        passed: false,
        taggedDepthFt: state.bottomPlugTopFt,
        observedWeightLbs: appliedWeightLbs,
        title: `DEEP TAG VIOLATION @ ${state.bottomPlugTopFt.toLocaleString()}' (Req ≤ 5,410')`,
        message: `Hard cement tagged ${state.bottomPlugTopFt - 5410} ft too deep (${state.bottomPlugPumpedCf} CF pumped).${exposedPerfNote} Pump additional cement cap!`,
        sankThroughSoftCement: false
      };
    }
    return {
      passed: true,
      taggedDepthFt: state.bottomPlugTopFt,
      observedWeightLbs: appliedWeightLbs,
      title: `HARD TAG PASS @ ${state.bottomPlugTopFt.toLocaleString()}' (${appliedWeightLbs.toLocaleString()} lb)`,
      message: `CalGEM Step 6 witnessed! Hard Class G cement tagged at ${state.bottomPlugTopFt.toLocaleString()}' KB (≤ 5,410' spec) supporting ${appliedWeightLbs.toLocaleString()} lb string weight with zero slump.`,
      sankThroughSoftCement: false
    };
  }

  // target === 'bfw_1615'
  if (state.bfwPlugBalancedCf <= 0 && state.bfwSqueezeCf <= 0) {
    return {
      passed: false,
      taggedDepthFt: 1715,
      observedWeightLbs: 0,
      title: 'BOFW TAG FAILED — No Freshwater Plug Spotted!',
      message: 'Shoot 4 perforations at 1,715\' and squeeze/balance 100 CF across the 1,665\' Base of Fresh Water first.',
      sankThroughSoftCement: false
    };
  }
  if (state.cementErrorMode === 'formation_frac' || state.squeezePressurePsi > TERMINATOR_3_SPECS.fracPressurePsi) {
    const lostToc = Math.min(1715, state.bfwPlugTopFt + 115);
    return {
      passed: false,
      taggedDepthFt: lostToc,
      observedWeightLbs: appliedWeightLbs,
      title: `BOFW TAG FAILED @ ${lostToc.toLocaleString()}' — Slurry Lost to Fracture!`,
      message: `Squeezing above 1,850 psi fractured the sandstone at 1,715'—cement bled laterally instead of sealing across 1,665' BOFW (req ≤ 1,615'). Re-squeeze below 1,850 psi!`,
      sankThroughSoftCement: false
    };
  }
  if (state.cementErrorMode === 'water_channel') {
    const sinkDepth = Math.min(1715, state.bfwPlugTopFt + 120);
    return {
      passed: false,
      taggedDepthFt: sinkDepth,
      observedWeightLbs: 800,
      title: `BOFW SOFT PLUG — Tubing Sank to ${sinkDepth.toLocaleString()}'!`,
      message: 'Water channeling contaminated the BOFW squeeze plug. Tubing broke through soft cement—re-spot with freshwater spacer!',
      sankThroughSoftCement: true
    };
  }
  if (appliedWeightLbs < 3000) {
    return {
      passed: false,
      taggedDepthFt: state.bfwPlugTopFt,
      observedWeightLbs: appliedWeightLbs,
      title: `WITNESS FAIL — Tag Weight Too Light (${appliedWeightLbs.toLocaleString()} lb)`,
      message: 'CalGEM Permit § 5 requires ≥ 3,000 lb string weight to verify hard BOFW plug above 1,615\'.',
      sankThroughSoftCement: false
    };
  }
  if (state.bfwPlugTopFt > 1615) {
    return {
      passed: false,
      taggedDepthFt: state.bfwPlugTopFt,
      observedWeightLbs: appliedWeightLbs,
      title: `BOFW DEEP TAG @ ${state.bfwPlugTopFt.toLocaleString()}' (Req ≤ 1,615')`,
      message: `Plug stopped ${state.bfwPlugTopFt - 1615} ft below the mandatory 50' cap above 1,665' BOFW & 1,620' surface shoe. Pump additional sacks!`,
      sankThroughSoftCement: false
    };
  }
  return {
    passed: true,
    taggedDepthFt: state.bfwPlugTopFt,
    observedWeightLbs: appliedWeightLbs,
    title: `BOFW TAG PASS @ ${state.bfwPlugTopFt.toLocaleString()}' (${appliedWeightLbs.toLocaleString()} lb)`,
    message: `CalGEM Step 11 witnessed! Hard freshwater barrier verified at ${state.bfwPlugTopFt.toLocaleString()}' KB (≤ 1,615' spec) protecting 1,665' BOFW inside and out.`,
    sankThroughSoftCement: false
  };
}

/** Helper to create preset WellboreState for jumping cleanly to any step (1..14) of Terminator 3 */
export function buildTerminatorStepState(prev: WellboreState, step: number): WellboreState {
  const s = Math.max(1, Math.min(14, step));
  const bottomCf = s >= 4 ? 85 : 0;
  const bottomToc = computeBottomPlugTopFt(bottomCf);
  const bfwBalCf = s >= 9 ? 60 : 0;
  const bfwSqCf = s >= 9 ? 40 : 0;
  const bfwToc = s >= 9 ? computeBfwPlugTopFt(bfwBalCf + bfwSqCf, true) : 1715;
  const surfCf = s >= 13 ? 35 : 0;

  let tubingDepth = 5989;
  if (s === 3) tubingDepth = 6024;
  else if (s === 4) tubingDepth = 6020;
  else if (s === 5) tubingDepth = 5300;
  else if (s === 6) tubingDepth = bottomToc;
  else if (s === 7) tubingDepth = 1715;
  else if (s === 8) tubingDepth = 0;
  else if (s === 9) tubingDepth = 1715;
  else if (s === 10) tubingDepth = 1440;
  else if (s === 11) tubingDepth = bfwToc;
  else if (s === 12) tubingDepth = 50;
  else if (s >= 13) tubingDepth = 0;

  let waterLevel = STATIC_WATER_LEVEL_FT;
  if (s >= 2 && s < 4) waterLevel = STATIC_WATER_LEVEL_FT;
  else if (s >= 4 && s < 9) {
    waterLevel = computeWaterDisplacement(STATIC_WATER_LEVEL_FT, bottomCf).newWaterLevelFt;
  } else if (s >= 9) {
    waterLevel = 0;
  }

  const stepMeta = TERMINATOR_3_PROGRAM_STEPS[s - 1];
  const activeTagTarget: TagTargetId = s <= 3 ? 'fill_6024' : s >= 8 ? 'bfw_1615' : 'bottom_5410';

  return {
    ...prev,
    subView: 'terminator3',
    cameraPreset: stepMeta ? stepMeta.targetCamera : 'full',
    programStep: s,
    rigMovedIn: s >= 1 && s < 14,
    bopeTested: s >= 1,
    casingPressureTested: s >= 2,
    tubingDepthFt: tubingDepth,
    waterFluidLevelFt: waterLevel,
    fluidLevelPercent: Math.round(((6792 - waterLevel) / 6792) * 100),
    waterOverflowBbls: 0,
    tubingStuckInCement: false,
    cleanoutDepthFt: 6024,
    bottomPlugPumpedCf: bottomCf,
    bottomPlugTopFt: bottomToc,
    bottomPlugHardness: s >= 6 ? 'hard' : s >= 4 ? 'wet' : 'none',
    bottomPlugTagged: s >= 6,
    tagWeightLbs: s >= 6 ? 3400 : 0,
    appliedTagWeightLbs: prev.appliedTagWeightLbs || 3400,
    activeTagTarget,
    tagTestPassed: s >= 6,
    tagTestMessage:
      s === 3
        ? 'Fill tagged @ 6,024\' KB (Step 3 verified).'
        : s >= 11
          ? `BOFW plug tagged @ ${bfwToc.toLocaleString()}' KB with 3,400 lb (PASS).`
          : s >= 6
            ? `Bottom plug tagged @ ${bottomToc.toLocaleString()}' KB with 3,400 lb (PASS).`
            : 'Ready for next witnessed CalGEM plug tag.',
    plugLengthVariancePercent: s >= 6 ? 1.4 : 0,
    mudSpottedLower: s >= 7,
    perfs1715Shot: s >= 8,
    bfwPlugBalancedCf: bfwBalCf,
    bfwSqueezeCf: bfwSqCf,
    bfwPlugTopFt: bfwToc,
    bfwTagged: s >= 11,
    mudSpottedUpper: s >= 12,
    perfs50Shot: s >= 13,
    surfacePlugPumpedCf: surfCf,
    backsideReturns: s >= 13,
    surfacePlugTopFt: s >= 13 ? 6 : 50,
    casingCutAt6Ft: s >= 14,
    plateWelded: s >= 14,
    siteRestored: s >= 14,
    useSpacerAndBalance: true,
    squeezePressurePsi: s >= 9 ? 1150 : 0,
    casingPressurePsi: s >= 2 && s < 14 ? 0 : 180,
    cementErrorMode: 'none',
    lastPumpEventTs: Date.now()
  };
}

// ============================================================================
// FISHING OPERATIONS LAB ("ANYTHING CAN BE A FISH")
// ============================================================================

export interface FishItemSpec {
  id: Exclude<FishTypeId, 'none'>;
  name: string;
  nickname: string;
  depthFt: number;
  description: string;
  whyItHappens: string;
  correctTool: FishingToolId;
  alternateTool?: FishingToolId;
}

export interface FishingToolSpec {
  id: FishingToolId;
  name: string;
  mechanism: string;
  bestFor: string;
  howItWorks: string;
  photoUrl: string;
  photoCaption: string;
}

export const FISH_CATALOG: FishItemSpec[] = [
  {
    id: 'parted_tubing',
    name: 'Parted 2-3/8" Tubing Joint (External Fish Neck)',
    nickname: 'Twisted-Off Pipe',
    depthFt: 4820,
    description: 'A corroded joint of 2-3/8" J-55 tubing parted during pull-out, leaving an exposed smooth external collar standing in the 5-1/2" casing.',
    whyItHappens: 'Very common in 1960s wells like Terminator 3 when old tubing pulls apart under tension.',
    correctTool: 'overshot',
    alternateTool: 'spear'
  },
  {
    id: 'dropped_wrench',
    name: 'Dropped 24" Steel Pipe Wrench & Slips',
    nickname: 'Dropped Hand Tool ("Junk")',
    depthFt: 3250,
    description: 'A crew member accidentally dropped a heavy steel pipe wrench down an open casing bowl—remember, ANYTHING unwanted in the wellbore is a "fish"!',
    whyItHappens: 'Unsecured rig-floor tools falling past an open BOPE or casinghead.',
    correctTool: 'magnet_basket',
    alternateTool: 'junk_mill'
  },
  {
    id: 'wireline_ball',
    name: 'Snapped Wireline Cable Birdsnest',
    nickname: 'Tangled Slickline / E-Line',
    depthFt: 2410,
    description: 'A parted electric wireline from a perforating run balled up into a springy steel tangle inside the 5-1/2" casing.',
    whyItHappens: 'Pulling too hard on a stuck perforating gun snaps the weak point and drops cable downhole.',
    correctTool: 'wireline_grab'
  },
  {
    id: 'stuck_packer',
    name: 'Cemented Cast-Iron Production Packer',
    nickname: 'Irretrievable Stuck Packer',
    depthFt: 5450,
    description: 'An old cast-iron packer seized tight by scale and corrosion right above the 5,510\' perforations—cannot be jarred loose.',
    whyItHappens: 'Decades of formation scale lock packer slips permanently into the casing wall.',
    correctTool: 'junk_mill',
    alternateTool: 'spear'
  }
];

export const FISHING_TOOL_CATALOG: FishingToolSpec[] = [
  {
    id: 'overshot',
    name: 'Bowen Overshot & Spiral Grapple',
    mechanism: 'External Catch',
    bestFor: 'Parted tubing or drill pipe with an exposed external neck.',
    howItWorks: 'Slips OVER the outside of the parted pipe. Pulling upward wedges the toothed spiral grapple tighter around the fish.',
    photoUrl: WELL_ABD_IMAGES.bowenOvershot,
    photoCaption: 'Bowen Series 150 Overshot bowl, helical toothed spiral grapple & elastomer packoff ring'
  },
  {
    id: 'spear',
    name: 'Releasing Fishing Spear',
    mechanism: 'Internal Catch',
    bestFor: 'Pipe or tubulars when annular clearance is too tight for an overshot.',
    howItWorks: 'Enters the INSIDE bore of the parted tubing, expands wickered slips outward, and pulls the fish upward.',
    photoUrl: WELL_ABD_IMAGES.fishingTools,
    photoCaption: 'Internal releasing fishing spear and tubular retrieval rack'
  },
  {
    id: 'magnet_basket',
    name: 'Fishing Magnet & Boot Junk Basket',
    mechanism: 'Magnetic + Reverse Circulation',
    bestFor: 'Dropped steel hand tools, slips, bit cones, and metal debris ("junk").',
    howItWorks: 'High-gauss permanent magnet attracts ferrous hand tools while circulating fluid sweeps debris into the catcher fingers.',
    photoUrl: WELL_ABD_IMAGES.fishingMagnet,
    photoCaption: 'Permanent downhole fishing magnet with cut-lip circulating skirt & brass magnetic pole ring'
  },
  {
    id: 'wireline_grab',
    name: '2-Prong Barbed Wireline Grab',
    mechanism: 'Barbed Prongs',
    bestFor: 'Snapped wireline or slickline birdsnests.',
    howItWorks: 'Barbed steel prongs stab into the tangled cable ball and hook multiple strands securely so the entire birdsnest hoists out.',
    photoUrl: WELL_ABD_IMAGES.fishingTools,
    photoCaption: 'Barbed steel wireline grab assembly for tangled E-line / slickline birdsnests'
  },
  {
    id: 'junk_mill',
    name: 'Tungsten-Carbide Junk / Packer Mill',
    mechanism: 'Rotary Grinding',
    bestFor: 'Seized cast-iron packers, bridge plugs, or un-grabbable metal junk.',
    howItWorks: 'Spins at 80–120 RPM with crushed tungsten carbide blades, grinding stuck cast-iron hardware into fine cuttings circulated to surface.',
    photoUrl: WELL_ABD_IMAGES.casingCutter,
    photoCaption: 'Carbide rotary downhole cutting/milling assembly for seized cast-iron packers & junk'
  }
];

export function evaluateFishingAttempt(
  fishId: FishTypeId,
  toolId: FishingToolId
): { success: boolean; title: string; explanation: string } {
  const fish = FISH_CATALOG.find((f) => f.id === fishId);
  const tool = FISHING_TOOL_CATALOG.find((t) => t.id === toolId);
  if (!fish || !tool) {
    return {
      success: false,
      title: 'Select a Fish First',
      explanation: 'Drop a downhole fish into the wellbore before running a fishing assembly.'
    };
  }

  if (toolId === fish.correctTool) {
    return {
      success: true,
      title: `FISH RETRIEVED — ${tool.name} Latched!`,
      explanation: `Exact match! ${tool.howItWorks} The ${fish.name} is safely cleared so Terminator 3 can proceed with CalGEM P&A cementing.`
    };
  }

  if (fish.alternateTool && toolId === fish.alternateTool) {
    return {
      success: true,
      title: `FISH CLEARED (Alternate Method) — ${tool.name}`,
      explanation: `Viable secondary approach: ${tool.howItWorks} Wellbore is now clear down to 6,024 ft.`
    };
  }

  if (fishId === 'dropped_wrench' && (toolId === 'overshot' || toolId === 'spear')) {
    return {
      success: false,
      title: 'FAILED TO ENGAGE — Irregular Shape',
      explanation: `A ${tool.name} only grips round tubular pipe! A dropped 24" pipe wrench tumbles sideways—run a Fishing Magnet & Junk Basket (or Junk Mill) instead.`
    };
  }
  if (fishId === 'wireline_ball' && toolId !== 'wireline_grab') {
    return {
      success: false,
      title: 'FAILED — Tangled Cable Pushed Deeper!',
      explanation: `Running a ${tool.name} onto a snapped wireline birdsnest just compresses the cable tighter and risks sticking your workstring. Use the Barbed Wireline Grab.`
    };
  }
  if (fishId === 'stuck_packer' && toolId === 'magnet_basket') {
    return {
      success: false,
      title: 'FAILED — Packer Locked in Casing Wall',
      explanation: 'A fishing magnet only lifts loose metal debris. A seized cast-iron packer must be drilled/milled out with a Tungsten-Carbide Junk Mill.'
    };
  }
  if (fishId === 'parted_tubing' && toolId === 'wireline_grab') {
    return {
      success: false,
      title: 'FAILED — Prongs Slipped Off Steel Collar',
      explanation: 'Wireline grabs are built for flexible cable, not heavy 2-3/8" J-55 steel tubing. Run a Bowen Overshot (external) or Fishing Spear (internal).'
    };
  }
  return {
    success: false,
    title: `TOOL MISMATCH — ${tool.name} Bounced Off`,
    explanation: `${tool.name} (${tool.mechanism}) cannot engage ${fish.name}. Best tool: ${FISHING_TOOL_CATALOG.find((t) => t.id === fish.correctTool)?.name}.`
  };
}

// ============================================================================
// PHOTOREALISTIC INTERACTIVE TOOLS, MACHINERY & WELL TYPES WORKSHOP
// ============================================================================

export interface Encyclopedia3DItem {
  id: string;
  name: string;
  category: 'downhole_tools' | 'surface_machinery' | 'well_types';
  shortTag: string;
  regulatoryRef: string;
  whatItDoes: string;
  howItsUsed: string;
  actionLabel: string;
  activeTelemetry: string;
  idleTelemetry: string;
  photoUrl: string;
  photoCaption: string;
}

export const PA_ENCYCLOPEDIA_ITEMS: Encyclopedia3DItem[] = [
  // DOWNHOLE P&A TOOLS
  {
    id: 'perforating_gun',
    name: 'Hollow-Carrier Wireline Perforating Gun',
    category: 'downhole_tools',
    shortTag: '4-Shot Squeeze Perf',
    regulatoryRef: '14 CCR § 1723.2 (BOFW Squeeze)',
    whatItDoes: 'Fires precision shaped explosive jets horizontally through steel casing and existing cement sheath to create circulation channels.',
    howItsUsed: 'Used in Terminator 3 at 1,715\' (50\' below BOFW) and at 50\' (surface plug) so cement can be squeezed OUTSIDE the 5-1/2" casing into the annulus.',
    actionLabel: 'Fire Shaped Charges (4 Jets)',
    activeTelemetry: 'DETONATED · 4 Radial 0.48" Holes Punched Through 5-1/2" J-55 Steel',
    idleTelemetry: 'ARMED ON E-LINE · Depth: 1,715.0 ft · 4 SPF 90° Phasing',
    photoUrl: WELL_ABD_IMAGES.perfRetainer,
    photoCaption: 'Field wireline hollow-carrier perforating gun & cast-iron cement retainer assembly'
  },
  {
    id: 'cement_retainer',
    name: 'Cast-Iron Cement Retainer / Bridge Plug',
    category: 'downhole_tools',
    shortTag: 'Mechanical Barrier',
    regulatoryRef: '14 CCR § 1723(d)',
    whatItDoes: 'Sets permanent upper & lower metal slips and rubber packing elements inside casing with a one-way check valve for high-pressure cement squeezing.',
    howItsUsed: 'Stinger stabs in to pump squeeze cement below the retainer; pulling out automatically closes the sliding valve so pressurized cement cannot flow back up.',
    actionLabel: 'Set Slips & Expand Packing Seal',
    activeTelemetry: 'SET & PRESSURE-TESTED · Slips Locked · Check Valve Sealed (1,500 psi)',
    idleTelemetry: 'RUNNING IN HOLE · OD: 4.50" Inside 5-1/2" 17# Casing',
    photoUrl: WELL_ABD_IMAGES.castIronRetainer,
    photoCaption: 'Cast-iron drillable cement retainer / bridge plug with serrated opposing slips, nitrile packing element & brass check valve'
  },
  {
    id: 'overshot_grapple',
    name: 'Bowen Series 150 Overshot & Spiral Grapple',
    category: 'downhole_tools',
    shortTag: 'External Pipe Catch',
    regulatoryRef: 'Well Intervention & Fishing SOP',
    whatItDoes: 'Externally swallows and grips parted tubing or drill pipe using a tapered bowl and toothed spiral grapple that bites tighter as you pull up.',
    howItsUsed: 'Run on the workstring whenever old 2-3/8" tubing twists off during well abandonment cleanout so the wellbore can be cleared to bottom.',
    actionLabel: 'Swallow Fish & Lock Spiral Grapple',
    activeTelemetry: 'GRAPPLE LOCKED · 18,500 lb Overpull · Packoff Sealed for Circulation',
    idleTelemetry: 'OPEN BOWL · Dressed for 2-3/8" Tubing OD (3.063" Collar)',
    photoUrl: WELL_ABD_IMAGES.bowenOvershot,
    photoCaption: 'Bowen Series 150 Overshot bowl beside its helical toothed steel spiral grapple and black rubber packoff ring'
  },
  {
    id: 'fishing_magnet',
    name: 'Permanent Fishing Magnet & Boot Junk Basket',
    category: 'downhole_tools',
    shortTag: 'Ferrous Junk Retrieval',
    regulatoryRef: 'Wellbore Cleanout Operations',
    whatItDoes: 'Combines an intense rare-earth permanent magnet with reverse-circulation ports to capture loose dropped tools, slips, bit cones, and metal junk.',
    howItsUsed: 'Tagged gently onto small ferrous "fish" (like a dropped pipe wrench or slip die) to recover debris before running cement stingers.',
    actionLabel: 'Energize Magnetic Pull & Capture Junk',
    activeTelemetry: 'JUNK CAPTURED · 650 lb Magnetic Hold · Wrench & Metal Debris Secured',
    idleTelemetry: 'LOWERING TO FISH TOP · Flush Guide Skirt Clear',
    photoUrl: WELL_ABD_IMAGES.fishingMagnet,
    photoCaption: 'Permanent downhole fishing magnet with cut-lip circulating guide skirt, brass pole ring & captured steel debris'
  },
  {
    id: 'casing_cutter',
    name: 'Hydraulic Internal Casing Cutter',
    category: 'downhole_tools',
    shortTag: 'Downhole Pipe Sever',
    regulatoryRef: '14 CCR § 1723.5 (Casing Recovery)',
    whatItDoes: 'Pump pressure extends three spring-loaded tungsten-carbide knife blades outward while rotating to cleanly sever steel casing from the inside.',
    howItsUsed: 'Used when uncemented casing must be cut and pulled (or severed 6\' below ground) prior to plugging across freshwater sands.',
    actionLabel: 'Extend Carbide Blades & Spin Cut',
    activeTelemetry: 'CUTTING CASING · 90 RPM · 1,100 psi Blade Extension · Torque Drop = Cut Complete!',
    idleTelemetry: 'BLADES RETRACTED · Positioned Inside 5-1/2" J-55 Casing',
    photoUrl: WELL_ABD_IMAGES.casingCutter,
    photoCaption: 'Hydraulic internal casing cutter showing three milled body windows with pivoted tungsten-carbide cutting knives swung outward'
  },
  {
    id: 'dump_bailer',
    name: 'Wireline Glass-Disc Cement Dump Bailer',
    category: 'downhole_tools',
    shortTag: 'Precision Wireline Plug',
    regulatoryRef: '14 CCR § 1723 (CIBP Cap)',
    whatItDoes: 'Carries a measured volume of Class G cement on wireline and shatters a bottom glass disc upon tagging a bridge plug to deposit a clean cap.',
    howItsUsed: 'Frequently used to place a 10–35 ft cement cap directly atop a cast-iron bridge plug without mobilizing a full cementing pump truck.',
    actionLabel: 'Tag Bridge Plug & Dump Cement Cap',
    activeTelemetry: 'DISC SHATTERED · 3.5 CF Class G Slurry Deposited on Bridge Plug',
    idleTelemetry: 'LOADED ON WIRELINE · 15.8 ppg Slurry Sealed Above Glass Disc',
    photoUrl: WELL_ABD_IMAGES.dumpBailer,
    photoCaption: 'Stainless wireline tubular cement dump bailer with rope socket, brass shear firing head & spare tempered glass rupture disc'
  },

  // SURFACE MACHINERY
  {
    id: 'workover_rig',
    name: 'Double-Derrick Mobile Workover Rig & 3M BOPE',
    category: 'surface_machinery',
    shortTag: 'P&A Rig Unit',
    regulatoryRef: 'P&A Program Step 1 / 14 CCR § 1722.5',
    whatItDoes: 'Hoists and runs 193 joints of 2-3/8" tubing, supports the Class II 3M BOPE stack, and measures exact string weight during CalGEM 3,000 lb cement plug tags.',
    howItsUsed: 'First unit moved onto Terminator 3; pulls production tubing, runs cementing workstrings, tags every witnessed plug, and pulls casing.',
    actionLabel: 'Hoist Traveling Block & Apply Tag Weight',
    activeTelemetry: 'HOIST ACTIVE · Drawworks Engaged · Weight Indicator: 3,400 lb Tag Verified',
    idleTelemetry: 'RIGGED UP OVER CELLAR · 96-ft Mast Guyed · 3M BOPE Tested',
    photoUrl: WELL_ABD_IMAGES.workoverRig,
    photoCaption: 'California mobile workover rig over wellhead alongside cementing pump truck'
  },
  {
    id: 'cement_pump_truck',
    name: 'High-Pressure Cementing Pump Truck & Slurry Blender',
    category: 'surface_machinery',
    shortTag: 'Class G Slurry Unit',
    regulatoryRef: '14 CCR § 1723 (15.8 ppg Class G)',
    whatItDoes: 'Blends dry API Class G Portland cement with fresh water at exact 15.8 ppg (117 pcf) density and pumps calibrated cubic-foot volumes via twin triplex pumps.',
    howItsUsed: 'Pumps Terminator 3\'s 82+ CF bottom plug, 60+40 CF BOFW squeeze plug, and 50\' surface plug while CalGEM witnesses slurry density and total barrels/CF.',
    actionLabel: 'Engage Triplex Pumps & Mix 15.8 ppg Slurry',
    activeTelemetry: 'PUMPING SLURRY · 15.8 ppg (117 PCF) · 2.5 BPM · Treating Pressure: 1,150 psi',
    idleTelemetry: 'BLENDER STANDBY · Mixing Tub Ready · Calibrated Displacement Tanks',
    photoUrl: WELL_ABD_IMAGES.workoverRig,
    photoCaption: 'Red cementing pump truck tied into workover rig standpipe for P&A plug placement'
  },
  {
    id: 'wireline_unit',
    name: 'E-Line Wireline Truck & 3M Pressure Lubricator',
    category: 'surface_machinery',
    shortTag: 'Cased-Hole Logging & Perf',
    regulatoryRef: 'P&A Program Steps 8 & 13',
    whatItDoes: 'Spools armored electric cable through a pressure-sealed 3M grease-head lubricator to run perforating guns, cement bond logs (CBL), and bridge plugs.',
    howItsUsed: 'Runs Terminator 3\'s casing collar locator (CCL) and perforating guns precisely to 1,715\' and 50\' with ±0.5 ft depth accuracy.',
    actionLabel: 'Spool Cable & Pressurize 3M Lubricator',
    activeTelemetry: 'RUNNING IN HOLE · Depth: 1,715.0 ft · CCL Collar Sync Locked',
    idleTelemetry: 'LUBRICATOR RIGGED ON BOPE · Line Speed: 0 ft/min · Tension: 420 lb',
    photoUrl: WELL_ABD_IMAGES.wirelineTruck,
    photoCaption: 'California E-line wireline logging truck rigged with tall 3M pressure lubricator'
  },

  // WELL TYPES
  {
    id: 'well_vertical_gas',
    name: 'Vertical Dry Gas Well (Terminator 3 Model)',
    category: 'well_types',
    shortTag: 'API 04-021-00197',
    regulatoryRef: '14 CCR § 1723.1–1723.5',
    whatItDoes: 'Classic straight-hole California gas well with 9-5/8" surface casing (1,620\') and 5-1/2" production casing (6,152\') through Forbes & Kione sands.',
    howItsUsed: 'Requires bottom hydrocarbon plug (6,024\'–5,410\'), squeezed BOFW plug across 1,665\' (inside & out), 50\' surface plug with backside returns, and 6\' cutoff.',
    actionLabel: 'Animate Gas Migration vs. 3-Barrier Isolation',
    activeTelemetry: '3 PERMANENT BARRIERS VERIFIED · Hydrocarbon + BOFW + Surface Isolated',
    idleTelemetry: 'VERTICAL GAS WELL · TD 6,792 ft · BOFW 1,665 ft · Top Perf 5,510 ft',
    photoUrl: WELL_ABD_IMAGES.subsurfaceCutaway,
    photoCaption: 'Photorealistic geological cutaway of Terminator 3 vertical gas well casings'
  },
  {
    id: 'well_deviated',
    name: 'Deviated / Directional Slant Well',
    category: 'well_types',
    shortTag: 'Kickoff & Dogleg Build',
    regulatoryRef: '14 CCR § 1723 (MD vs. TVD)',
    whatItDoes: 'Drilled vertically then kicked off at an angle (20°–60°) to reach bottomhole targets under urban areas, waterways, or multi-well pads.',
    howItsUsed: 'During P&A, CalGEM requires plug lengths calculated along Measured Depth (MD) AND verified for True Vertical Depth (TVD) across BOFW—gravity slumping increases channeling risk!',
    actionLabel: 'Compare MD vs. TVD & Cement Slump Risk',
    activeTelemetry: 'INCLINATION 38° · 100 ft TVD Barrier Requires 127 ft Measured Cement Plug!',
    idleTelemetry: 'DIRECTIONAL WELL · KOP: 1,200 ft · Max Angle: 38°',
    photoUrl: WELL_ABD_IMAGES.wellTypesCutaway,
    photoCaption: 'Photorealistic geological cross-section comparing vertical, deviated, and injection wells'
  },
  {
    id: 'well_orphan_leaking',
    name: 'Idle / Orphan Well with Corroded Casing & Venting',
    category: 'well_types',
    shortTag: 'Priority Orphan P&A',
    regulatoryRef: 'PRC § 3206 / 14 CCR § 1723.9',
    whatItDoes: 'Legacy deserted well with corroded shallow casing, deteriorated annular cement, and migrating methane or brine threatening freshwater and surface air.',
    howItsUsed: 'State-funded orphan P&A crews clean out obstructions/fish, squeeze remedial cement across corroded holes, cut casing below grade, and remediate stained soil.',
    actionLabel: 'Toggle Remedial Squeeze vs. Active Casing Leak',
    activeTelemetry: 'REMEDIAL SQUEEZE SEALED · Annular Gas Venting Eliminated (0 ppm)',
    idleTelemetry: 'WARNING: SUSTAINED CASING PRESSURE · Brine Seeping into Freshwater Sand',
    photoUrl: WELL_ABD_IMAGES.abandonedWrong,
    photoCaption: 'Field example of non-compliant legacy well with corroded casing & stained soil'
  },
  {
    id: 'well_class2_injection',
    name: 'Class II Water / Steam Injection Well (UIC)',
    category: 'well_types',
    shortTag: 'Injection & Packer P&A',
    regulatoryRef: '14 CCR § 1724.6 & § 1723',
    whatItDoes: 'High-pressure waterflood or cyclic steam well equipped with injection tubing and a downhole tension packer protecting USDWs.',
    howItsUsed: 'Prior to abandonment, the injection packer must be released (or milled out if stuck!) so cement plugs completely seal the injection zone and USDW.',
    actionLabel: 'Unseat Injection Packer & Spot USDW Plug',
    activeTelemetry: 'PACKER PULLED · Injection Zone & USDW Permanently Cemented',
    idleTelemetry: 'CLASS II INJECTION · Packer Set @ 4,100 ft · High-Temp Thermal Casing',
    photoUrl: WELL_ABD_IMAGES.wellTypesCutaway,
    photoCaption: 'Class II injection well architecture showing tubing, tension packer, and shale seal'
  }
];

// ============================================================================
// SITE RESTORATION INSPECTION: ABANDONED RIGHT VS. ABANDONED WRONG
// ============================================================================

export interface RestorationFinding {
  id: string;
  label: string;
  detail: string;
  status: 'pass' | 'fail';
  citation: string;
}

export const SITE_RESTORATION_DATA = {
  right: {
    title: 'Properly Abandoned & Restored Site (PASS)',
    subtitle: 'CalGEM Form OG159 Approved — "Just a Clean California Field"',
    imageUrl: WELL_ABD_IMAGES.abandonedRight,
    summary:
      'When Terminator 3 is plugged and abandoned properly, all casings are cut at least 6 ft below grade, capped with a tack-welded steel plate stamped "00197", and the entire pad is graded, backfilled, and revegetated within 60 days. Zero equipment remains.',
    findings: [
      {
        id: 'r1',
        label: 'Zero Leftover Surface Hardware',
        detail: 'Wellhead, cellar concrete, flowlines, pumpjack pad, and tank steel 100% removed.',
        status: 'pass',
        citation: '14 CCR § 1776(a)'
      },
      {
        id: 'r2',
        label: 'Casings Cut 6 ft Below Grade & Capped',
        detail: 'Both 5-1/2" and 9-5/8" cut 6\' below ground with tack-welded steel plate stamped "00197".',
        status: 'pass',
        citation: '14 CCR § 1723.5'
      },
      {
        id: 'r3',
        label: 'Natural Contour & Clean Soil Verified',
        detail: 'Zero oil-stained dirt, zero sumps, graded to match surrounding California grassland within 60 days.',
        status: 'pass',
        citation: '14 CCR § 1776(f)'
      }
    ] as RestorationFinding[]
  },
  rightMultiWell: {
    title: 'Properly Abandoned Well on Active Multi-Well Lease (PASS)',
    subtitle: 'CalGEM Form OG159 Approved — Active Neighboring Wells Legally Remain Online',
    imageUrl: WELL_ABD_IMAGES.abandonedMultiWell,
    summary:
      'In active California oil & gas fields, a plugged well often sits on a shared lease next to active producing pumpjacks and tank batteries. A well PASSES restoration when its own pad, cellar, concrete, and flowlines are 100% cleared and graded flat—even while neighboring active lease wells keep operating!',
    findings: [
      {
        id: 'rm1',
        label: 'Abandoned Well Pad 100% Cleared & Regraded',
        detail: 'Foreground abandoned well location has casing cut 6\' below grade, welded API plate buried, zero concrete/pipe remnants, and a temporary survey stake.',
        status: 'pass',
        citation: '14 CCR § 1723.5 & § 1776'
      },
      {
        id: 'rm2',
        label: 'Active Neighboring Wells Properly Isolated',
        detail: 'Adjacent producing pumpjacks, Christmas tree, and shared tank battery on the active lease remain compliant and safely segregated from the plugged pad.',
        status: 'pass',
        citation: 'CalGEM Multi-Well Lease Policy'
      },
      {
        id: 'rm3',
        label: 'Flowlines Disconnected & Clean Lease Soil',
        detail: 'Old flowlines serving the abandoned well are purged, capped/removed, and zero hydrocarbon staining or scrap metal remains on the retired footprint.',
        status: 'pass',
        citation: '14 CCR § 1776(a)'
      }
    ] as RestorationFinding[]
  },
  wrong: {
    title: 'Improperly Abandoned Well Site (VIOLATION)',
    subtitle: 'Notice of Violation (NOV) — Unfinished Restoration & Leftover Hazards',
    imageUrl: WELL_ABD_IMAGES.abandonedWrong,
    summary:
      'An improperly abandoned site leaves hazardous surface remnants: corroded casing stubs sticking out of cracked concrete cellars, abandoned rusty flowlines, scrap iron, or oil-stained soil. CalGEM rejects final abandonment sign-off until completely remediated.',
    findings: [
      {
        id: 'w1',
        label: 'Exposed Corroded Casing Stub Above Grade',
        detail: 'Casing was NOT cut 5–10 ft below ground level and lacks a welded API identification plate.',
        status: 'fail',
        citation: 'VIOLATION: 14 CCR § 1723.5'
      },
      {
        id: 'w2',
        label: 'Leftover Pipes, Rusted Tank & Scrap Debris',
        detail: 'Abandoned flowlines, broken concrete cellar walls, and rusty equipment left behind on lease.',
        status: 'fail',
        citation: 'VIOLATION: 14 CCR § 1776(a)'
      },
      {
        id: 'w3',
        label: 'Hydrocarbon-Stained Soil & Unfilled Pit',
        detail: 'Dark oily soil staining around cellar indicates un-remediated surface contamination.',
        status: 'fail',
        citation: 'VIOLATION: 14 CCR § 1775 & § 1776'
      }
    ] as RestorationFinding[]
  },
  cutoffPlate: {
    title: 'Witnessed 6-Foot Casing Cutoff & Welded "00197" Plate',
    subtitle: 'Mandatory Pre-Backfill CalGEM Witness Inspection (Terminator 3 Step 14)',
    imageUrl: WELL_ABD_IMAGES.weldedPlate,
    summary:
      'Before backfilling the field, the CalGEM Field Engineer witnesses the excavated 6-foot trench, verifies solid cement inside both strings, and photographs the tack-welded steel plate bearing the last 5 digits of the API number ("00197").',
    findings: [
      {
        id: 'p1',
        label: 'Excavation Depth Verified at 6.0 ft Below Grade',
        detail: 'Meets 5–10 ft minimum cutoff depth so future farming/plowing cannot strike the steel stub.',
        status: 'pass',
        citation: 'Terminator 3 Permit § 6'
      },
      {
        id: 'p2',
        label: 'Last 5 API Digits ("00197") Welded on Steel Cap',
        detail: 'Steel plate tack-welded to outer 9-5/8" casing with durable weld bead numerals for future identification.',
        status: 'pass',
        citation: '14 CCR § 1723.5'
      },
      {
        id: 'p3',
        label: 'Solid Surface Cement Verified Before Welding',
        detail: '25+ ft surface plug verified solid inside 5-1/2" casing and 5-1/2" × 9-5/8" annulus.',
        status: 'pass',
        citation: '14 CCR § 1723.5'
      }
    ] as RestorationFinding[]
  }
};
