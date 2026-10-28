/**
 * WellControl AR Training Simulator (WCART) — Core Type Definitions
 */

export type SpatialMode = 'studio' | 'camera-ar' | 'webxr-ar' | 'webxr-vr';

export type VisualAppId = 'bope' | 'bope_nipple_up' | 'koomey' | 'wellbore' | 'wellhead' | 'environmental';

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
}

export interface HotspotPin {
  id: string;
  partId: string;
  title: string;
  description: string;
  regulatoryCode: string; // e.g. "14 CCR § 1722.5(c)"
  specTolerance: string;
  position: [number, number, number];
  isPassed?: boolean;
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

export interface WellboreState {
  cleanoutDepthFt: number; // e.g. 4200
  bottomPlugTopFt: number; // e.g. 3000
  tagWeightLbs: number;    // target >= 3000 lbs
  surfacePlugTopFt: number;// e.g. 25
  casingPressurePsi: number;
  fluidLevelPercent: number;
  squeezePressurePsi: number;
  plugLengthVariancePercent: number; // target <= 5%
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
  regulatoryCitation: string;
  requiredAction: string;
  isCompleted: boolean;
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
