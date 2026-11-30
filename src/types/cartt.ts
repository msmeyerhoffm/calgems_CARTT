/**
 * CalGEM AR Training Tool (CARTT) — Core Type Definitions
 */

export type SpatialMode = 'studio' | 'camera-ar' | 'webxr-ar' | 'webxr-vr';

export type VisualAppId = 'bope' | 'bope_nipple_up' | 'koomey' | 'wellbore' | 'wellhead' | 'environmental' | 'uic';

export interface EnvironmentalState {
  thermalOgiActive: boolean; // FLIR GF320 infrared view
  methaneLeakRateScfH: number; // e.g. 12.5 scf/hr
  vocPpmConcentration: number; // EPA Method 21 reading
  bermLengthFt: number; // e.g. 50 ft
  bermWidthFt: number; // e.g. 40 ft
  bermHeightFt: number; // e.g. 3 ft
  tankVolumeBbl: number; // 500 bbl
  twentyFiveYearRainfallInches: number; // 4.5 inches
  bermCapacityCompliant: boolean; // >= 110% of largest tank + storm rain
  thiefHatchOpen: boolean;
}

export interface UICState {
  annulusPressurePsi: number; // 500 psi nominal SAPT
  testDurationMinutes: number; // 15 minutes per CalGEM 14 CCR § 1724.10
  elapsedSeconds: number;
  initialPressurePsi: number; // 500 psi
  currentBleedOffPercent: number; // target < 10%
  packerSeated: boolean;
  injectionTubingPsi: number;
  masipCompliant: boolean;
  chartRecorderRunning: boolean;
  saptPassed?: boolean;
}

export interface NippleUpState {
  hoistHeightFt: number; // 0 (seated on flange) to 15 ft (fully hoisted)
  lateralOffsetXIn: number; // lateral displacement in inches (-6 to +6)
  lateralOffsetZIn: number;
  pitchDeg: number; // tilt in degrees (-10 to +10)
  rollDeg: number;
  gasketType: 'BX-154' | 'RX-45' | 'none';
  gasketCondition: 'clean' | 'corroded' | 'deformed';
  gasketSeatedInGroove: boolean;
  isLanded: boolean;
  guidePinsEngaged: boolean;
  torquedStuds: number[]; // indices 0 to 11 of tightened studs in 12-bolt star pattern
  targetTorqueFtLbs: number; // 1450 ft-lbs nominal
  currentTorqueFtLbs: number;
  testPlugSeated: boolean; // drill-pipe retrievable test plug inside casing bowl
  lowPressurePsi: number; // 250 psi low test
  highPressurePsi: number; // 5000 psi high test
  pressureTestStatus: 'idle' | 'holding_low' | 'holding_high' | 'passed' | 'leaking';
  pressureTestTimer: number; // seconds elapsed
  casingheadGrooveClean: boolean;
  killChokeLinesConnected: boolean;
}

export type UserRole = 'trainee' | 'trainer';

export interface Participant {
  id: string;
  name: string;
  email: string;
  title: string; // e.g. 'Field Engineer (FE)', 'Associate Oil & Gas Engineer (AOGE)'
  district: string; // e.g. 'Inland / Bakersfield', 'Coastal / Orcutt', 'Southern / Long Beach', 'Northern / Sacramento'
  avatarColor: string;
  spatialMode: SpatialMode;
  currentStepIndex: number;
  totalSteps: number;
  status: 'online-ar' | 'online-studio' | 'online-vr' | 'idle';
  scorePercent: number;
  drawdownPassed: boolean;
  lastActive: string;
  wellheadPsi: number;
  accumulatorPsi: number;
  faultInjected?: string | null;
}

export interface ClassroomSession {
  sessionId: string;
  title: string;
  instructorName: string;
  district: string;
  activeLessonId: string;
  participants: Participant[];
  createdAt: string;
  broadcastMessage?: string | null;
  isLive?: boolean;
  status?: 'waiting' | 'live' | 'closed';
  // Shared States
  bopeState?: BOPEState;
  nippleUpState?: NippleUpState;
  koomeyState?: KoomeySkidState;
  wellboreState?: WellboreState;
  wellheadState?: WellheadState;
  environmentalState?: EnvironmentalState;
  uicState?: UICState;
}

export interface HotspotPin {
  id: string;
  partId: string;
  title: string;
  description: string;
  regulatoryCode?: string; // e.g. "14 CCR § 1722.5(c)"
  specTolerance: string;
  position: [number, number, number];
  isPassed?: boolean;
  calgemCode?: string; // Alias for regulatoryCode
}

export type BOPComponentType = 
  | 'annular' 
  | 'pipe_ram' 
  | 'blind_ram' 
  | 'shear_ram' 
  | 'vbr_ram' 
  | 'drilling_spool' 
  | 'casing_head'
  | 'double_ram'
  | 'adapter_flange';

export interface BOPComponent {
  id: string;
  type: BOPComponentType;
  sizeInches: number; // e.g. 11, 13.625
  pressureRatingPsi: number; // e.g. 3000, 5000, 10000
  heightFt: number; // Vertical height for stacking
  label: string;
  isOpen?: boolean;
  isLocked?: boolean;
}

export interface BOPEState {
  annularOpen: boolean;
  upperPipeRamOpen: boolean;
  lowerBlindRamOpen: boolean;
  lowermostVbrOpen: boolean;
  hcrChokeValveOpen: boolean;
  killLineMasterOpen: boolean;
  chokeLineMasterOpen: boolean;
  casingheadOutletOpen: boolean;
  standpipeValveOpen: boolean;
  testPlugSeated: boolean;
  mudPumpRunning: boolean;
  wellheadPsi: number;
  casingPsi: number;
  annulusPsi: number;
  mudFlowGpm: number;
  explodedOffset: number; // 0 to 1
  cutawayActive: boolean;
  // Modular Stacker
  components: BOPComponent[];
  isModularMode: boolean;
}

export interface KoomeySkidState {
  powerOn: boolean;
  accumulatorPsi: number; // 3000 nominal
  manifoldPsi: number;    // 1500 nominal
  annularRegPsi: number;  // 800 nominal
  n2PrechargePsi: number; // 1000 nominal
  totalBottles: number;   // 16 bottles, 10 gal each
  usableFluidGallons: number; // 49.28 calculated
  drawdownStep: number;   // 1 to 7
  stepTimerSeconds: number; // countdown
  stepHistory: { step: number; name: string; psi: number; time: string }[];
  isPassed?: boolean;
}

export type WellAbandonmentSubView =
  | 'terminator3'
  | 'fishing'
  | 'tools_encyclopedia'
  | 'site_restoration'
  | 'emergency_drills';

export type WellEmergencyScenarioId =
  | 'none'
  | 'gas_kick_swab'
  | 'h2s_sour_release'
  | 'bofw_frac_lost_circ'
  | 'cement_overfill_stuck'
  | 'trapped_pressure_scp';

export interface WellEmergencyControls {
  hoistBrake: 'hoisting' | 'locked' | 'pull_free';
  tiwValve: 'open' | 'closed';
  bopRamLever: 'open' | 'closed';
  chokeTurns: number; // 0 = Full Open, 50 = Controlled Bleed, 100 = Full Closed
  pumpThrottleBpm: number; // 0.0 to 5.0 BPM
  circManifold: 'forward' | 'hesitation' | 'reverse';
  esdPressed: boolean;
  ventDiverter: 'atmosphere' | 'flare_contain';
  crewProtocolLogged: boolean;
}

export interface WellEmergencyState {
  activeScenario: WellEmergencyScenarioId;
  drillMode: 'guided' | 'stress_test';
  status: 'standby' | 'active' | 'secured' | 'escalated';
  currentStepIndex: number;
  elapsedSeconds: number;
  mistakes: number;
  hazardLevelPercent: number;
  casingPsi: number;
  pumpPsi: number;
  pitGainBbls: number;
  h2sPpm: number;
  hookloadKlbs: number;
  lastFeedback: string;
  controls: WellEmergencyControls;
}

export type CementErrorMode =
  | 'none'
  | 'underfilled'
  | 'overfilled'
  | 'tubing_stuck'
  | 'water_channel'
  | 'formation_frac'
  | 'fish_bridged';

export type FishTypeId = 'none' | 'parted_tubing' | 'dropped_wrench' | 'wireline_ball' | 'stuck_packer';

export type FishingToolId = 'overshot' | 'spear' | 'magnet_basket' | 'wireline_grab' | 'junk_mill';

export type WellCameraPreset = 'full' | 'surface_bfw' | 'hydrocarbon' | 'tool_closeup' | 'fishing_closeup' | 'top_down';

export type TagTargetId = 'fill_6024' | 'bottom_5410' | 'bfw_1615';

export interface WellboreState {
  // Active sub-workspace inside Well Abandonment
  subView: WellAbandonmentSubView;
  cameraPreset: WellCameraPreset;

  // Terminator 3 P&A Program progression (Steps 1-14)
  programStep: number;
  rigMovedIn: boolean;
  bopeTested: boolean;
  casingPressureTested: boolean;
  tubingDepthFt: number; // 0 to 6024 ft (starts at 5989 ft KB)

  // Reactive fluid displacement (water rises toward 0 ft as cement pumps in, overflows surface cellar if over-pumped!)
  waterFluidLevelFt: number; // Depth from surface to top of water column
  fluidLevelPercent: number; // 0-100%
  waterOverflowBbls: number; // > 0 when displaced water spills out surface cellar!
  tubingStuckInCement: boolean; // True when excessive cement engulfs the tubing shoe!

  // Bottom Hydrocarbon Plug (Step 4-6: 6,024' to <= 5,410')
  cleanoutDepthFt: number; // 6024 ft tagged fill
  bottomPlugPumpedCf: number; // Exact pumped CF (82 CF min -> 5,410' inside 5-1/2" casing)
  bottomPlugTopFt: number; // Computed live to exact depth from pumped CF
  bottomPlugHardness: 'none' | 'wet' | 'hard' | 'contaminated';
  bottomPlugTagged: boolean;
  tagWeightLbs: number; // Resulting string weight observed on indicator (target >= 3000 lbs)
  appliedTagWeightLbs: number; // User-selected string weight applied during PPT tag test
  activeTagTarget: TagTargetId; // Step 3 Fill / Step 6 Bottom Plug / Step 11 BOFW Plug
  tagTestPassed: boolean;
  tagTestMessage: string;
  plugLengthVariancePercent: number; // target <= 5%

  // Abandonment Mud & BFW Squeeze Plug (Steps 7-11: 1,715' perfs across 1,665' BOFW)
  mudSpottedLower: boolean; // 72 pcf mud from bottom TOC to 1,715'
  perfs1715Shot: boolean;
  bfwPlugBalancedCf: number; // target 60 CF balanced inside 5-1/2"
  bfwSqueezeCf: number; // target 40 CF squeezed outside 5-1/2" across BOFW
  bfwPlugTopFt: number; // target <= 1,615'
  bfwTagged: boolean;
  mudSpottedUpper: boolean; // 72 pcf mud from BFW TOC to 50'

  // Surface Plug, Backside Returns, 6' Cutoff & Site Restoration (Steps 12-14)
  perfs50Shot: boolean;
  surfacePlugPumpedCf: number; // Circulated down 5-1/2" until returns up 5-1/2" x 9-5/8"
  backsideReturns: boolean;
  surfacePlugTopFt: number; // 0-50 ft
  casingCutAt6Ft: boolean;
  plateWelded: boolean; // 00197 tack-welded plate on 9-5/8" casing
  siteRestored: boolean; // Clean revegetated field (OG159)

  // Reactive Cementing Physics & Failure Simulation
  useSpacerAndBalance: boolean; // Turning OFF causes water channeling / soft cement!
  squeezePressurePsi: number; // > 1,850 psi causes formation fracture!
  casingPressurePsi: number;
  cementErrorMode: CementErrorMode;
  lastPumpEventTs: number; // Triggers visual pump surge animation

  // Interactive Fishing Lab ("Anything Can Be a Fish")
  activeFishType: FishTypeId;
  fishDepthFt: number;
  fishStatus: 'none' | 'downhole' | 'running' | 'engaged' | 'retrieved' | 'missed';
  selectedFishingTool: FishingToolId;
  fishingToolDepthFt: number;
  fishingFeedback: string;

  // Interactive 3D Tools, Machinery & Well Types Workshop
  selectedEncyclopediaItem: string;
  encyclopediaActionActive: boolean;

  // Site Restoration Photo Inspection Mode
  restorationViewMode: 'compare' | 'right' | 'right_multiwell' | 'wrong' | 'cutoff_plate';

  // Tactile Emergency & Muscle-Memory Drill State (Zero undefined fields for Firestore safety)
  emergencyState: WellEmergencyState;
}

export interface WellheadState {
  upperMasterOpen: boolean;
  lowerMasterOpen: boolean;
  productionWingOpen: boolean;
  killWingOpen: boolean;
  scssvOpen: boolean; // Surface-Controlled Subsurface Safety Valve
  esdTriggered: boolean;
  flowlinePressurePsi: number;
  highPressureTripPsi: number;
  lowPressureTripPsi: number;
}

export interface ToolExtension {
  id: string;
  name: string;
  category: 'measurement' | 'diagnostics' | 'safety' | 'mechanical';
  icon: string;
  description: string;
  readingLabel: string;
  currentValue: string;
  unit: string;
  calibrated: boolean;
  isEquipped: boolean;
  targetTolerance: string;
}

export interface LessonStep {
  id: string;
  title: string;
  instruction: string;
  regulatoryCitation?: string;
  requiredAction: string;
  isCompleted: boolean;
  calgemCitation?: string; // Alias for regulatoryCitation
  expectedStateMatch?: (bope: BOPEState, koomey: KoomeySkidState) => boolean;
}

export interface LessonConfig {
  id: string;
  title: string;
  description: string;
  unitCode: string;
  visualApp: VisualAppId;
  author: string;
  dateCreated: string;
  steps: LessonStep[];
  hotspots: HotspotPin[];
  isCustom?: boolean;
}

export interface FaultInjectionState {
  activeFaults: string[];
  hydraulicLeakRateGpm: number;
  kickInfluxBarrels: number;
  prechargeLossPsi: number;
  ramClosureDelaySeconds: number;
}

export interface QAQCChecklistState {
  feName: string;
  wellstarInspectionId: string;
  supervisorName: string;
  operatorName: string;
  leaseWellName: string;
  reviewDate: string;
  reviewTrigger: string;
  reviewScope: string;
  operationsReviewed: string[];
  regulatoryAccuracy: { [key: string]: boolean };
  technicalWitnessing: { [key: string]: boolean };
  enforcementDecisions: { [key: string]: boolean };
  wellstarDocQuality: { [key: string]: boolean };
  photoVideoQa: { [key: string]: boolean };
  consistencyPolicy: { [key: string]: boolean };
  supervisorNotes: string;
  overallDetermination: 'pass' | 'minor-deficiency' | 'conditional-pass' | 'fail' | null;
  correctiveActions: string[];
  correctiveActionNotes: string;
  signoffDate: string;
}

export interface FieldPhotoEvidence {
  id: string;
  moduleId: VisualAppId;
  wellApi: string;
  leaseWellName: string;
  timestamp: string;
  caption: string;
  telemetrySummary: string;
  imageUrl: string;
  attachedToWellstar: boolean;
}

export interface WellstarSubmission {
  id: string;
  wellstarRecordId: string;
  moduleId: VisualAppId;
  formCode: string;
  apiNumber: string;
  operatorName: string;
  leaseWellName: string;
  inspectorName: string;
  inspectionDate: string;
  result: 'pass' | 'deficiency' | 'nov';
  witnessedSummary: string;
  photoIds: string[];
  submittedAt: string;
}
