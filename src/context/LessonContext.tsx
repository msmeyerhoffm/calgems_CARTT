/**
 * LessonContext — Global Coordinator for CARTT
 * Supports both Trainee (Participant) Mode and Trainer (Instructor) Mode,
 * along with Classroom Session management and Attendee Rosters.
 */

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  SpatialMode,
  VisualAppId,
  NippleUpState,
  UserRole,
  Participant,
  ClassroomSession,
  BOPEState,
  BOPComponent,
  BOPComponentType,
  KoomeySkidState,
  WellboreState,
  WellheadState,
  EnvironmentalState,
  UICState,
  ToolExtension,
  LessonConfig,
  HotspotPin,
  FaultInjectionState,
  QAQCChecklistState,
  FieldPhotoEvidence,
  WellstarSubmission
} from '../types/cartt';
import { DEFAULT_LESSONS, DEFAULT_TOOLS } from '../data/defaultLessons';
import { WELL_ABD_IMAGES } from '../data/wellAbandonmentData';
import { DEFAULT_PARTICIPANTS, DEFAULT_SESSION } from '../data/defaultParticipants';
import { INITIAL_EMERGENCY_STATE } from '../data/wellEmergencyData';
import { audioSynth } from '../utils/audioSynth';
import { db } from '../utils/firebase';
import { 
  onSnapshot, 
  doc, 
  setDoc, 
  updateDoc, 
  collection, 
  query, 
  where 
} from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../utils/firebaseError';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../utils/firebase';

interface LessonContextType {
  // Real-time Session Sharing & Code Witnessing
  shareWorkModalOpen: boolean;
  setShareWorkModalOpen: (open: boolean) => void;
  joinSessionByCode: (code: string, role?: UserRole) => void;
  generateNewSessionCode: () => string;

  // Mobile QR Modal
  mobileQrModalOpen: boolean;
  setMobileQrModalOpen: (open: boolean) => void;

  // Nipple-Up Installation Operation
  nippleUpState: NippleUpState;
  setHoistElevation: (heightFt: number) => void;
  setLateralAlignment: (x: number, z: number) => void;
  setTiltAlignment: (pitch: number, roll: number) => void;
  snapToCenterAlignment: () => void;
  selectNippleUpGasket: (type: 'BX-154' | 'RX-45' | 'none', condition?: 'clean' | 'corroded' | 'deformed') => void;
  toggleGasketSeated: () => void;
  torqueNippleUpStud: (index: number) => void;
  torqueAllStudsStarPattern: () => void;
  toggleNippleUpTestPlug: () => void;
  startNippleUpPressureTest: (type: 'low' | 'high') => void;
  resetNippleUpOperation: () => void;
  // User Role & Mode (Trainee vs Trainer)
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  isExternalTraineeLink: boolean;
  isTraineeLocked: boolean;

  // Active Participant Persona (for Trainee Mode)
  activeParticipant: Participant;
  setActiveParticipant: (participant: Participant) => void;
  updateTraineeProfile: (name: string, district?: string) => void;

  // Classroom Session & Attendees
  session: ClassroomSession;
  isRoomLive: boolean;
  sessionExistsInDb: boolean;
  sessionSyncReady: boolean;
  toggleRoomLiveStatus: () => Promise<void>;
  launchNewLiveSession: (customCode?: string) => Promise<string>;
  addParticipant: (p: Partial<Participant>) => void;
  removeParticipant: (id: string) => void;
  broadcastMessageToClass: (msg: string) => void;
  syncStepToAllTrainees: (stepIdx: number) => void;
  injectFaultToParticipant: (participantId: string, faultName: string) => void;

  // Spatial Viewport Mode
  spatialMode: SpatialMode;
  setSpatialMode: (mode: SpatialMode) => void;

  // Active Visual App
  activeVisualApp: VisualAppId;
  setActiveVisualApp: (app: VisualAppId) => void;

  // Equipment Physical State
  bopeState: BOPEState;
  setBopeState: React.Dispatch<React.SetStateAction<BOPEState>>;
  toggleRam: (ramType: 'annular' | 'upper' | 'lower' | 'vbr' | 'hcr' | 'kill' | 'pump') => void;
  setExplodedOffset: (val: number) => void;

  // Koomey Skid & Drawdown
  koomeyState: KoomeySkidState;
  setKoomeyState: React.Dispatch<React.SetStateAction<KoomeySkidState>>;
  advanceDrawdownStep: () => void;
  resetDrawdownTest: () => void;
  toggleTriplexPump: () => void;

  // Subsurface Wellbore
  wellboreState: WellboreState;
  setWellboreState: React.Dispatch<React.SetStateAction<WellboreState>>;

  // Production Wellhead
  wellheadState: WellheadState;
  triggerESD: () => void;
  toggleWellheadValve: (valve: 'upperMaster' | 'lowerMaster' | 'prodWing' | 'killWing' | 'resetEsd') => void;

  // Environmental Lease & Methane
  environmentalState: EnvironmentalState;
  setEnvironmentalState: React.Dispatch<React.SetStateAction<EnvironmentalState>>;
  toggleThermalOgi: () => void;
  toggleThiefHatch: () => void;
  setMethaneLeakRate: (rate: number) => void;

  // UIC Mechanical Integrity Testing
  uicState: UICState;
  setUicState: React.Dispatch<React.SetStateAction<UICState>>;
  toggleChartRecorder: () => void;
  setAnnulusPressure: (psi: number) => void;

  // Module Selection Drawer
  moduleDrawerOpen: boolean;
  setModuleDrawerOpen: (open: boolean) => void;

  // Lessons & Authoring Engine
  lessons: LessonConfig[];
  activeLesson: LessonConfig;
  activeStepIndex: number;
  setActiveStepIndex: (idx: number) => void;
  selectLesson: (lessonId: string) => void;
  saveCustomLesson: (lesson: LessonConfig) => void;
  deleteLesson: (lessonId: string) => void;
  exportLessonsJson: () => string;
  importLessonsJson: (jsonStr: string) => boolean;

  // Trainer Mode & Fault Injection
  trainerMode: boolean;
  setTrainerMode: (enabled: boolean) => void;
  faults: FaultInjectionState;
  injectFault: (faultId: string) => void;
  clearFaults: () => void;

  // Pluggable Tools Registry
  tools: ToolExtension[];
  toggleEquipTool: (toolId: string) => void;
  addCustomTool: (tool: ToolExtension) => void;
  activeHotspot: HotspotPin | null;
  setActiveHotspot: (hs: HotspotPin | null) => void;

  // Modular BOPE Stacker
  addComponent: (type: BOPComponentType) => void;
  removeComponent: (id: string) => void;
  clearStack: () => void;
  toggleModularMode: (enabled: boolean) => void;
  moveComponent: (id: string, direction: 'up' | 'down') => void;

  // QA/QC Review & Simulated WellSTAR / Field Inspection Portal State
  qaqcModalOpen: boolean;
  setQaqcModalOpen: (open: boolean) => void;
  qaqcState: QAQCChecklistState;
  updateQaqcField: <K extends keyof QAQCChecklistState>(field: K, value: QAQCChecklistState[K]) => void;
  toggleQaqcChecklistItem: (section: keyof QAQCChecklistState, itemId: string) => void;
  resetQaqcReview: () => void;
  fieldPhotos: FieldPhotoEvidence[];
  captureFieldPhoto: (caption?: string, customImageUrl?: string) => FieldPhotoEvidence;
  togglePhotoWellstarAttach: (photoId: string) => void;
  deleteFieldPhoto: (photoId: string) => void;
  wellstarSubmissions: WellstarSubmission[];
  submitWellstarInspection: (sub: Omit<WellstarSubmission, 'id' | 'submittedAt'>) => WellstarSubmission;
}

const initialBopeState: BOPEState = {
  annularOpen: true,
  upperPipeRamOpen: true,
  lowerBlindRamOpen: true,
  lowermostVbrOpen: true,
  hcrChokeValveOpen: false,
  killLineMasterOpen: false,
  chokeLineMasterOpen: false,
  casingheadOutletOpen: false,
  standpipeValveOpen: true,
  testPlugSeated: true,
  mudPumpRunning: false,
  wellheadPsi: 2954,
  casingPsi: 1872,
  annulusPsi: 761,
  mudFlowGpm: 450,
  explodedOffset: 0,
  cutawayActive: false,
  components: [],
  isModularMode: false
};

const initialKoomeyState: KoomeySkidState = {
  powerOn: true,
  accumulatorPsi: 3000,
  manifoldPsi: 1500,
  annularRegPsi: 800,
  n2PrechargePsi: 1000,
  totalBottles: 16,
  usableFluidGallons: 49.28,
  drawdownStep: 1,
  stepTimerSeconds: 120,
  stepHistory: [{ step: 1, name: 'Initial Charge', psi: 3000, time: '00:00' }],
  isPassed: false
};

const initialWellboreState: WellboreState = {
  subView: 'terminator3',
  cameraPreset: 'full',
  programStep: 4,
  rigMovedIn: true,
  bopeTested: true,
  casingPressureTested: true,
  tubingDepthFt: 5320,
  waterFluidLevelFt: 571,
  fluidLevelPercent: 92,
  waterOverflowBbls: 0,
  tubingStuckInCement: false,
  cleanoutDepthFt: 6024,
  bottomPlugPumpedCf: 84,
  bottomPlugTopFt: 5395,
  bottomPlugHardness: 'hard',
  bottomPlugTagged: false,
  tagWeightLbs: 3400,
  appliedTagWeightLbs: 3400,
  activeTagTarget: 'bottom_5410',
  tagTestPassed: false,
  tagTestMessage: 'Ready to witness CalGEM 3,000 lb string-weight tag on Bottom Plug (≤ 5,410\').',
  plugLengthVariancePercent: 1.4,
  mudSpottedLower: false,
  perfs1715Shot: false,
  bfwPlugBalancedCf: 0,
  bfwSqueezeCf: 0,
  bfwPlugTopFt: 1715,
  bfwTagged: false,
  mudSpottedUpper: false,
  perfs50Shot: false,
  surfacePlugPumpedCf: 0,
  backsideReturns: false,
  surfacePlugTopFt: 50,
  casingCutAt6Ft: false,
  plateWelded: false,
  siteRestored: false,
  useSpacerAndBalance: true,
  squeezePressurePsi: 1150,
  casingPressurePsi: 0,
  cementErrorMode: 'none',
  lastPumpEventTs: 0,
  activeFishType: 'none',
  fishDepthFt: 3250,
  fishStatus: 'none',
  selectedFishingTool: 'magnet_basket',
  fishingToolDepthFt: 0,
  fishingFeedback: 'Drop a stuck tool or object ("the fish") into Terminator 3, inspect the fishing assembly, lower the line downhole, and retrieve it.',
  selectedEncyclopediaItem: 'perforating_gun',
  encyclopediaActionActive: false,
  restorationViewMode: 'compare',
  emergencyState: INITIAL_EMERGENCY_STATE
};

const initialWellheadState: WellheadState = {
  upperMasterOpen: true,
  lowerMasterOpen: true,
  productionWingOpen: true,
  killWingOpen: false,
  scssvOpen: true,
  esdTriggered: false,
  flowlinePressurePsi: 850,
  highPressureTripPsi: 1200,
  lowPressureTripPsi: 300
};

const initialEnvironmentalState: EnvironmentalState = {
  thermalOgiActive: false,
  methaneLeakRateScfH: 14.2,
  vocPpmConcentration: 420,
  bermLengthFt: 50,
  bermWidthFt: 40,
  bermHeightFt: 3,
  tankVolumeBbl: 500,
  twentyFiveYearRainfallInches: 4.5,
  bermCapacityCompliant: true,
  thiefHatchOpen: false
};

const initialUicState: UICState = {
  annulusPressurePsi: 500,
  testDurationMinutes: 15,
  elapsedSeconds: 0,
  initialPressurePsi: 500,
  currentBleedOffPercent: 2.4,
  packerSeated: true,
  injectionTubingPsi: 820,
  masipCompliant: true,
  chartRecorderRunning: false,
  saptPassed: true
};

const initialQaqcState: QAQCChecklistState = {
  feName: 'Marcus Vance, PE',
  wellstarInspectionId: 'FI-2026-08492',
  supervisorName: 'Sarah Jenkins, SOGE',
  operatorName: 'California Resources Corp.',
  leaseWellName: 'Kern River 44-B',
  reviewDate: new Date().toISOString().split('T')[0],
  reviewTrigger: 'High-Risk Operation Review',
  reviewScope: 'Single Event Review',
  operationsReviewed: ['Cleanout Tag (Tubing)', 'Cement Placement (Tubing)', 'Cement Plug Tag – All Tubing Weight (3,000 lb min)'],
  regulatoryAccuracy: { ra_1: true, ra_2: true, ra_3: true, ra_8: true },
  technicalWitnessing: { tw_1: true, tw_2: true, tw_5: true, tw_6: true, tw_7: true, tw_10: true },
  enforcementDecisions: { ed_1: true, ed_3: true },
  wellstarDocQuality: { wd_1: true, wd_2: true, wd_3: true, wd_4: true, wd_5: true, wd_9: true },
  photoVideoQa: { pv_1: true, pv_2: true, pv_3: true, pv_7: true },
  consistencyPolicy: { cp_1: true, cp_2: true },
  supervisorNotes: 'Field Engineer correctly witnessed plug tag at 3,000 ft with 3,200 lb string weight slump. Documentation completeness meets 98% threshold.',
  overallDetermination: 'pass',
  correctiveActions: [],
  correctiveActionNotes: '',
  signoffDate: new Date().toISOString().split('T')[0]
};

const initialNippleUpState: NippleUpState = {
  hoistHeightFt: 6.5,
  lateralOffsetXIn: 1.2,
  lateralOffsetZIn: -0.8,
  pitchDeg: 1.5,
  rollDeg: -1.0,
  gasketType: 'none',
  gasketCondition: 'clean',
  gasketSeatedInGroove: false,
  isLanded: false,
  guidePinsEngaged: false,
  torquedStuds: [],
  targetTorqueFtLbs: 1450,
  currentTorqueFtLbs: 0,
  testPlugSeated: false,
  lowPressurePsi: 0,
  highPressurePsi: 0,
  pressureTestStatus: 'idle',
  pressureTestTimer: 0,
  casingheadGrooveClean: true,
  killChokeLinesConnected: false
};

/**
 * Recursively strips undefined fields from an object so Firestore setDoc / updateDoc
 * never throws "Unsupported field value: undefined".
 */
function cleanFirestoreData<T>(obj: T): T {
  if (obj === null || obj === undefined) return obj;
  if (Array.isArray(obj)) {
    return obj.map(item => cleanFirestoreData(item)) as unknown as T;
  }
  if (typeof obj === 'object') {
    const clean: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
      if (value !== undefined) {
        clean[key] = cleanFirestoreData(value);
      }
    }
    return clean as T;
  }
  return obj;
}

const LessonContext = createContext<LessonContextType | undefined>(undefined);

export const LessonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Mobile QR Modal State
  const [mobileQrModalOpen, setMobileQrModalOpen] = useState<boolean>(false);
  // Real-time Share Work Modal State
  const [shareWorkModalOpen, setShareWorkModalOpen] = useState<boolean>(false);

  // Detect if user arrived via a trainee/participant QR or direct invite link
  const [isExternalTraineeLink] = useState<boolean>(() => {
    try {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const role = params.get('role');
        return role === 'trainee' || role === 'student' || role === 'participant';
      }
    } catch {}
    return false;
  });

  // Role & Active Persona - Defaults to 'trainer' so instructors open the trainer app directly.
  // Switches to 'trainee' if explicit URL parameter ?role=trainee|student|participant is provided.
  const [userRole, setUserRoleState] = useState<UserRole>(() => {
    return isExternalTraineeLink ? 'trainee' : 'trainer';
  });

  const setUserRole = (role: UserRole) => {
    // Trainees entering via an external trainee QR/link cannot promote themselves to Trainer
    if (isExternalTraineeLink && role === 'trainer') {
      return;
    }
    setUserRoleState(role);
  };

  const [session, setSession] = useState<ClassroomSession>(() => {
    try {
      // Check URL query parameters for ?session= or ?code=
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const code = params.get('session') || params.get('code');
        const roleParam = params.get('role');
        const isTraineeEntry =
          roleParam === 'trainee' || roleParam === 'student' || roleParam === 'participant';
        if (code && code.trim()) {
          const cleanCode = code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
          if (cleanCode) {
            return {
              ...DEFAULT_SESSION,
              sessionId: cleanCode,
              title: `CalGEM Inspection Witnessing [${cleanCode}]`,
              isLive: false,
              status: 'waiting'
            };
          }
        }
        // Trainees must NEVER bypass the waiting room via stale localStorage isLive: true
        if (isTraineeEntry) {
          return { ...DEFAULT_SESSION, isLive: false, status: 'waiting' };
        }
      }
      const saved = localStorage.getItem('cartt_classroom_session');
      if (saved) return JSON.parse(saved);
    } catch {}
    return { ...DEFAULT_SESSION, isLive: false, status: 'waiting' };
  });

  const joinSessionByCode = (code: string, targetRole?: UserRole) => {
    if (!code || !code.trim()) return;
    const cleanCode = code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    if (!cleanCode) return;

    audioSynth.playSwitchClick();
    const effectiveRole = isExternalTraineeLink ? 'trainee' : targetRole || userRole;

    if (effectiveRole === 'trainee') {
      setSessionExistsInDb(false);
      setSessionSyncReady(false);
    }

    setSession((prev) => {
      const updated: ClassroomSession = {
        ...prev,
        sessionId: cleanCode,
        title: `CalGEM Inspection Witnessing [${cleanCode}]`,
        ...(effectiveRole === 'trainee'
          ? { isLive: false, status: 'waiting' as const }
          : {})
      };
      if (effectiveRole === 'trainer') {
        try {
          localStorage.setItem('cartt_classroom_session', JSON.stringify(updated));
        } catch {}
      }
      return updated;
    });

    if (targetRole && !(isExternalTraineeLink && targetRole === 'trainer')) {
      setUserRoleState(targetRole);
    }

    try {
      const url = new URL(window.location.href);
      url.searchParams.set('session', cleanCode);
      if (effectiveRole) url.searchParams.set('role', effectiveRole);
      window.history.replaceState({}, '', url.toString());
    } catch {}
  };

  const generateNewSessionCode = () => {
    const prefixes = ['KERN', 'COAST', 'VENT', 'SAC', 'CALGEM', 'BAK'];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const num = Math.floor(1000 + Math.random() * 9000);
    const newCode = `${prefix}-${num}`;
    joinSessionByCode(newCode);
    return newCode;
  };

  const [activeParticipant, setActiveParticipantState] = useState<Participant>(() => {
    const base = DEFAULT_PARTICIPANTS[0];
    try {
      if (typeof window !== 'undefined') {
        let deviceId = sessionStorage.getItem('cartt_trainee_device_id');
        if (!deviceId) {
          deviceId = `trainee_${Math.random().toString(36).slice(2, 10)}`;
          sessionStorage.setItem('cartt_trainee_device_id', deviceId);
        }
        const savedName = localStorage.getItem('cartt_trainee_name');
        const savedDistrict = localStorage.getItem('cartt_trainee_district');
        return {
          ...base,
          id: deviceId,
          name: savedName || base.name,
          district: savedDistrict || base.district
        };
      }
    } catch {}
    return base;
  });

  // Spatial & Equipment state — Opens directly to Flagship Unit 1: Well Abandonment & Cementing (Terminator 3)
  const [spatialMode, setSpatialMode] = useState<SpatialMode>('studio');
  const [activeVisualApp, setActiveVisualApp] = useState<VisualAppId>('wellbore');
  const [bopeState, setBopeState] = useState<BOPEState>(initialBopeState);
  const [nippleUpState, setNippleUpState] = useState<NippleUpState>(initialNippleUpState);
  const [koomeyState, setKoomeyState] = useState<KoomeySkidState>(initialKoomeyState);
  const [wellboreState, setWellboreState] = useState<WellboreState>(initialWellboreState);
  const [wellheadState, setWellheadState] = useState<WellheadState>(initialWellheadState);
  const [environmentalState, setEnvironmentalState] = useState<EnvironmentalState>(initialEnvironmentalState);
  const [uicState, setUicState] = useState<UICState>(initialUicState);
  const [moduleDrawerOpen, setModuleDrawerOpen] = useState<boolean>(false);

  // Lesson State & LocalStorage (guarantees sequential Module 1 -> Module 7 curriculum is always loaded)
  const [lessons, setLessons] = useState<LessonConfig[]>(() => {
    try {
      const saved = localStorage.getItem('cartt_lessons');
      if (saved) {
        const parsed = JSON.parse(saved) as LessonConfig[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          const hasMod1 = parsed.some((l) => l.id === 'lesson_mod1_well_abd_intro');
          if (hasMod1) return parsed;
          // Preserve any user-authored custom lessons while upgrading to Module 1 -> 7 curriculum
          const customOnly = parsed.filter(
            (l) => !l.id.startsWith('lesson_') || l.id.startsWith('lesson_custom')
          );
          return [...DEFAULT_LESSONS, ...customOnly];
        }
      }
    } catch {}
    return DEFAULT_LESSONS;
  });
  const [activeLessonId, setActiveLessonId] = useState<string>(DEFAULT_LESSONS[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  // Trainer & Faults
  const [trainerMode, setTrainerMode] = useState<boolean>(false);
  const [faults, setFaults] = useState<FaultInjectionState>({
    activeFaults: [],
    hydraulicLeakRateGpm: 0,
    kickInfluxBarrels: 0,
    prechargeLossPsi: 0,
    ramClosureDelaySeconds: 0
  });

  // Tools & Hotspots (upgrade older cached lists to include new P&A tools)
  const [tools, setTools] = useState<ToolExtension[]>(() => {
    try {
      const saved = localStorage.getItem('cartt_tools');
      if (saved) {
        const parsed = JSON.parse(saved) as ToolExtension[];
        if (Array.isArray(parsed) && parsed.some((t) => t.id === 'tool_perf_gun_ccl')) {
          return parsed;
        }
      }
    } catch {}
    return DEFAULT_TOOLS;
  });
  const [activeHotspot, setActiveHotspot] = useState<HotspotPin | null>(null);

  // QA/QC & WellSTAR FI Portal State
  const [qaqcModalOpen, setQaqcModalOpen] = useState<boolean>(false);
  const [qaqcState, setQaqcState] = useState<QAQCChecklistState>(() => {
    try {
      const saved = localStorage.getItem('cartt_qaqc_review');
      if (saved) return JSON.parse(saved);
    } catch {}
    return initialQaqcState;
  });

  const [fieldPhotos, setFieldPhotos] = useState<FieldPhotoEvidence[]>(() => {
    try {
      const saved = localStorage.getItem('cartt_field_photos');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [wellstarSubmissions, setWellstarSubmissions] = useState<WellstarSubmission[]>(() => {
    try {
      const saved = localStorage.getItem('cartt_wellstar_submissions');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  // Track whether the active session doc has synced from Firestore and already exists
  const [sessionSyncReady, setSessionSyncReady] = useState<boolean>(false);
  const [sessionExistsInDb, setSessionExistsInDb] = useState<boolean>(false);
  const sessionDocExistsRef = useRef<boolean>(false);
  const isApplyingRemoteRef = useRef<boolean>(false);

  // Refs to avoid stale closures inside Firestore onSnapshot callbacks
  const userRoleRef = useRef<UserRole>(userRole);
  userRoleRef.current = userRole;
  const lessonsRef = useRef<LessonConfig[]>(lessons);
  lessonsRef.current = lessons;
  const activeLessonIdRef = useRef<string>(activeLessonId);
  activeLessonIdRef.current = activeLessonId;

  // Firebase Real-Time Sync for Classroom Session (Trainer-Authoritative)
  useEffect(() => {
    if (!session.sessionId) return;

    setSessionSyncReady(false);
    setSessionExistsInDb(false);
    sessionDocExistsRef.current = false;

    let unsubSession: (() => void) | undefined;
    let unsubParticipants: (() => void) | undefined;

    const setupListeners = () => {
      // Listen for trainer session updates (module, lesson, exact step, live room gate, equipment state)
      unsubSession = onSnapshot(doc(db, 'sessions', session.sessionId), (snapshot) => {
        if (snapshot.exists()) {
          sessionDocExistsRef.current = true;
          setSessionExistsInDb(true);
          if (snapshot.metadata.hasPendingWrites) {
            setSessionSyncReady(true);
            return;
          }
          isApplyingRemoteRef.current = true;
          const data = snapshot.data() as ClassroomSession & { activeStepIndex?: number };
          const liveFlag = Boolean(data.isLive);

          setSession((prev) => ({
            ...prev,
            createdAt: data.createdAt || prev.createdAt,
            instructorName: data.instructorName || prev.instructorName,
            district: data.district || prev.district,
            activeLessonId: data.activeLessonId || prev.activeLessonId,
            broadcastMessage: data.broadcastMessage,
            title: data.title || prev.title,
            isLive: liveFlag,
            status: liveFlag ? 'live' : 'waiting'
          }));

          // Trainees stay 100% sticky to the trainer's active module, lesson, slide/step & equipment stage
          if (userRoleRef.current === 'trainee') {
            if (data.activeLessonId) {
              const matchedLesson = lessonsRef.current.find((l) => l.id === data.activeLessonId);
              if (data.activeLessonId !== activeLessonIdRef.current) {
                setActiveLessonId(data.activeLessonId);
              }
              if (matchedLesson) {
                setActiveVisualApp(matchedLesson.visualApp);
              }
            }
            if (typeof data.activeStepIndex === 'number') {
              setActiveStepIndex(data.activeStepIndex);
            }

            if (data.bopeState) setBopeState(data.bopeState as BOPEState);
            if (data.nippleUpState) setNippleUpState(data.nippleUpState as NippleUpState);
            if (data.koomeyState) setKoomeyState(data.koomeyState as KoomeySkidState);
            if (data.wellboreState) {
              const incoming = data.wellboreState as Partial<WellboreState>;
              setWellboreState((prev) => ({
                ...initialWellboreState,
                ...prev,
                ...incoming,
                emergencyState: {
                  ...INITIAL_EMERGENCY_STATE,
                  ...(prev.emergencyState || {}),
                  ...(incoming.emergencyState || {}),
                  controls: {
                    ...INITIAL_EMERGENCY_STATE.controls,
                    ...(prev.emergencyState?.controls || {}),
                    ...(incoming.emergencyState?.controls || {})
                  }
                }
              }));
            }
            if (data.wellheadState) setWellheadState(data.wellheadState as WellheadState);
          }
        } else {
          sessionDocExistsRef.current = false;
          setSessionExistsInDb(false);
          if (userRoleRef.current === 'trainee') {
            setSession((prev) => ({
              ...prev,
              isLive: false,
              status: 'waiting'
            }));
          }
        }
        setSessionSyncReady(true);
      }, (error) => {
        handleFirestoreError(error, OperationType.GET, `sessions/${session.sessionId}`);
      });

      // Listen for participants subcollection
      unsubParticipants = onSnapshot(collection(db, 'sessions', session.sessionId, 'participants'), (snapshot) => {
        const attendees: Participant[] = [];
        snapshot.forEach((d) => attendees.push(d.data() as Participant));
        setSession((prev) => ({ ...prev, participants: attendees }));
      }, (error) => {
        handleFirestoreError(error, OperationType.LIST, `sessions/${session.sessionId}/participants`);
      });
    };

    setupListeners();

    return () => {
      if (unsubSession) unsubSession();
      if (unsubParticipants) unsubParticipants();
    };
  }, [session.sessionId]);

  // ONLY the Trainer pushes authoritative session state to Firestore.
  // Trainees are strictly read-only listeners on sessions/{sessionId} so they can touch/interact
  // with their local AR model freely without overwriting the trainer's classroom state!
  useEffect(() => {
    if (userRole !== 'trainer') return;
    if (!session.sessionId || !sessionSyncReady) return;
    if (isApplyingRemoteRef.current) {
      isApplyingRemoteRef.current = false;
      return;
    }

    const sessionRef = doc(db, 'sessions', session.sessionId);
    // Strictly only mutable fields allowed by firestore.rules affectedKeys().hasOnly(...)
    const mutablePayload = cleanFirestoreData({
      title: (session.title || `CalGEM Witnessing [${session.sessionId}]`).slice(0, 100),
      isLive: !!session.isLive,
      status: session.status || (session.isLive ? 'live' : 'waiting'),
      activeLessonId: (activeLessonId || 'lesson_mod1_well_abd_intro').slice(0, 50),
      activeStepIndex,
      broadcastMessage: (session.broadcastMessage || '').slice(0, 500),
      bopeState,
      nippleUpState,
      koomeyState,
      wellboreState,
      wellheadState
    });

    if (sessionDocExistsRef.current) {
      updateDoc(sessionRef, mutablePayload).catch((error) => {
        handleFirestoreError(error, OperationType.UPDATE, `sessions/${session.sessionId}`);
      });
    } else {
      const createPayload = cleanFirestoreData({
        sessionId: session.sessionId,
        instructorName: (session.instructorName || 'Supervising Field Engineer').slice(0, 100),
        district: (session.district || 'Inland District').slice(0, 100),
        createdAt: session.createdAt || new Date().toISOString(),
        ...mutablePayload
      });
      setDoc(sessionRef, createPayload)
        .then(() => {
          sessionDocExistsRef.current = true;
          setSessionExistsInDb(true);
        })
        .catch((error) => {
          updateDoc(sessionRef, mutablePayload)
            .then(() => {
              sessionDocExistsRef.current = true;
              setSessionExistsInDb(true);
            })
            .catch(() => {
              handleFirestoreError(error, OperationType.UPDATE, `sessions/${session.sessionId}`);
            });
        });
    }
  }, [
    userRole,
    sessionSyncReady,
    activeLessonId,
    activeStepIndex,
    session.broadcastMessage,
    session.sessionId,
    session.title,
    session.isLive,
    session.status,
    bopeState,
    nippleUpState,
    koomeyState,
    wellboreState,
    wellheadState
  ]);

  // Report live trainee phone presence into sessions/{sessionId}/participants/{id}
  // Only writes when connected to an existing trainer session (strictly matches firestore.rules isValidParticipant)
  useEffect(() => {
    if (
      userRole === 'trainee' &&
      session.sessionId &&
      sessionExistsInDb &&
      activeParticipant.id
    ) {
      const safeSpatialMode: SpatialMode =
        spatialMode === 'studio' ||
        spatialMode === 'camera-ar' ||
        spatialMode === 'webxr-ar' ||
        spatialMode === 'webxr-vr'
          ? spatialMode
          : 'studio';

      const participantPayload = cleanFirestoreData({
        id: activeParticipant.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128),
        name: (activeParticipant.name || 'Field Engineer Trainee').slice(0, 100),
        email: (activeParticipant.email || 'trainee@conservation.ca.gov').slice(0, 200),
        title: (activeParticipant.title || 'Field Engineer (FE)').slice(0, 100),
        district: (activeParticipant.district || 'CalGEM Field Unit').slice(0, 100),
        avatarColor: activeParticipant.avatarColor || '#00B0DA',
        spatialMode: safeSpatialMode,
        currentStepIndex: activeStepIndex,
        totalSteps: activeParticipant.totalSteps || 7,
        status: session.isLive
          ? safeSpatialMode === 'camera-ar' || safeSpatialMode === 'webxr-ar'
            ? 'online-ar'
            : 'online-desktop'
          : 'offline',
        scorePercent: activeParticipant.scorePercent || 0,
        drawdownPassed: Boolean(activeParticipant.drawdownPassed),
        lastActive: new Date().toISOString(),
        wellheadPsi: bopeState.wellheadPsi,
        accumulatorPsi: koomeyState.accumulatorPsi,
        faultInjected: activeParticipant.faultInjected || null
      });

      setDoc(
        doc(db, 'sessions', session.sessionId, 'participants', participantPayload.id),
        participantPayload,
        { merge: true }
      ).catch((error) => {
        console.warn('Participant presence sync skipped:', error);
      });
    }
  }, [
    activeParticipant.id,
    activeParticipant.name,
    activeParticipant.district,
    spatialMode,
    activeStepIndex,
    bopeState.wellheadPsi,
    koomeyState.accumulatorPsi,
    userRole,
    session.sessionId,
    sessionExistsInDb,
    session.isLive
  ]);

  // Sync to localStorage (trainer only for classroom session so trainees never cache stale isLive: true)
  useEffect(() => {
    if (userRole !== 'trainer') return;
    try {
      localStorage.setItem('cartt_classroom_session', JSON.stringify(session));
    } catch {}
  }, [session, userRole]);

  useEffect(() => {
    try {
      localStorage.setItem('cartt_lessons', JSON.stringify(lessons));
    } catch {}
  }, [lessons]);

  useEffect(() => {
    try {
      localStorage.setItem('cartt_qaqc_review', JSON.stringify(qaqcState));
    } catch {}
  }, [qaqcState]);

  useEffect(() => {
    try {
      localStorage.setItem('cartt_field_photos', JSON.stringify(fieldPhotos));
    } catch {}
  }, [fieldPhotos]);

  useEffect(() => {
    try {
      localStorage.setItem('cartt_wellstar_submissions', JSON.stringify(wellstarSubmissions));
    } catch {}
  }, [wellstarSubmissions]);

  // Set active participant persona (do NOT override synced trainer step index in trainee mode)
  const setActiveParticipant = (p: Participant) => {
    setActiveParticipantState(p);
    if (userRole === 'trainer') {
      setSpatialMode(p.spatialMode);
      setActiveStepIndex(p.currentStepIndex);
    }
    updateQaqcField('feName', p.name);
    audioSynth.playSwitchClick();
  };

  const updateTraineeProfile = (name: string, district?: string) => {
    const cleanName = name.trim().slice(0, 80);
    if (!cleanName) return;
    setActiveParticipantState((prev) => ({
      ...prev,
      name: cleanName,
      district: district ? district.trim().slice(0, 80) : prev.district
    }));
    updateQaqcField('feName', cleanName);
    try {
      localStorage.setItem('cartt_trainee_name', cleanName);
      if (district) localStorage.setItem('cartt_trainee_district', district.trim().slice(0, 80));
    } catch {}
  };

  // Participant & Session Actions
  const addParticipant = (newAttendee: Partial<Participant>) => {
    const fullAttendee: Participant = {
      id: `p_${Date.now()}`,
      name: newAttendee.name || 'New Engineer',
      email: newAttendee.email || 'engineer@conservation.ca.gov',
      title: newAttendee.title || 'Field Engineer (FE)',
      district: newAttendee.district || 'Inland / Bakersfield',
      avatarColor: '#3B7EA1',
      spatialMode: 'camera-ar',
      currentStepIndex: 0,
      totalSteps: 7,
      status: 'online-ar',
      scorePercent: 85,
      drawdownPassed: false,
      lastActive: 'Just joined',
      wellheadPsi: 3000,
      accumulatorPsi: 3000,
      faultInjected: null,
      ...newAttendee
    };

    setSession((prev) => ({
      ...prev,
      participants: [...prev.participants, fullAttendee]
    }));
    audioSynth.playSwitchClick();
  };

  const removeParticipant = (id: string) => {
    setSession((prev) => ({
      ...prev,
      participants: prev.participants.filter((p) => p.id !== id)
    }));
  };

  const broadcastMessageToClass = (msg: string) => {
    setSession((prev) => ({ ...prev, broadcastMessage: msg }));
    audioSynth.playWarningBeep();
  };

  const syncStepToAllTrainees = (stepIdx: number) => {
    setSession((prev) => ({
      ...prev,
      participants: prev.participants.map((p) => ({ ...p, currentStepIndex: stepIdx }))
    }));
    setActiveStepIndex(stepIdx);
    audioSynth.playSwitchClick();
  };

  const injectFaultToParticipant = (participantId: string, faultName: string) => {
    setSession((prev) => ({
      ...prev,
      participants: prev.participants.map((p) =>
        p.id === participantId ? { ...p, faultInjected: faultName } : p
      )
    }));
    audioSynth.playWarningBeep();
  };

  const toggleRoomLiveStatus = async () => {
    if (userRole !== 'trainer') return;
    audioSynth.playSwitchClick();
    const newLive = !session.isLive;
    const newStatus: 'live' | 'waiting' = newLive ? 'live' : 'waiting';
    setSession((prev) => ({
      ...prev,
      isLive: newLive,
      status: newStatus
    }));

    if (session.sessionId) {
      const sessionRef = doc(db, 'sessions', session.sessionId);
      try {
        if (sessionDocExistsRef.current) {
          await updateDoc(sessionRef, {
            isLive: newLive,
            status: newStatus
          });
        } else {
          await setDoc(sessionRef, cleanFirestoreData({
            sessionId: session.sessionId,
            title: (session.title || `CalGEM Witnessing [${session.sessionId}]`).slice(0, 100),
            instructorName: (session.instructorName || 'Supervising Field Engineer').slice(0, 100),
            district: (session.district || 'Inland District').slice(0, 100),
            createdAt: session.createdAt || new Date().toISOString(),
            isLive: newLive,
            status: newStatus,
            activeLessonId: (activeLessonId || 'lesson_mod1_well_abd_intro').slice(0, 50),
            activeStepIndex
          }));
          sessionDocExistsRef.current = true;
          setSessionExistsInDb(true);
        }
      } catch (e) {
        console.warn("Failed to update live room status in Firestore:", e);
      }
    }
  };

  const launchNewLiveSession = async (customCode?: string): Promise<string> => {
    if (userRole !== 'trainer') return session.sessionId;
    audioSynth.playSwitchClick();
    let newCode = customCode?.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    if (!newCode) {
      const prefixes = ['CALGEM', 'KERN', 'COAST', 'VENT', 'SAC', 'BAK'];
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      const num = Math.floor(1000 + Math.random() * 9000);
      newCode = `${prefix}-${num}`;
    }

    const nowIso = new Date().toISOString();
    const newTitle = `CalGEM Witnessing [${newCode}]`.slice(0, 100);

    const updatedSession: ClassroomSession = {
      ...session,
      sessionId: newCode,
      title: newTitle,
      createdAt: nowIso,
      isLive: true,
      status: 'live'
    };

    try {
      await setDoc(doc(db, 'sessions', newCode), cleanFirestoreData({
        sessionId: newCode,
        title: newTitle,
        instructorName: (session.instructorName || 'Supervising Field Engineer').slice(0, 100),
        district: (session.district || 'Inland District').slice(0, 100),
        createdAt: nowIso,
        isLive: true,
        status: 'live',
        activeLessonId: (activeLessonId || 'lesson_mod1_well_abd_intro').slice(0, 50),
        activeStepIndex,
        broadcastMessage: '',
        bopeState,
        nippleUpState,
        koomeyState,
        wellboreState,
        wellheadState
      }));
      sessionDocExistsRef.current = true;
      setSessionExistsInDb(true);
    } catch (e) {
      console.warn("Failed to launch new session in Firestore:", e);
    }

    setSession(updatedSession);

    try {
      localStorage.setItem('cartt_classroom_session', JSON.stringify(updatedSession));
      const url = new URL(window.location.href);
      url.searchParams.set('session', newCode);
      url.searchParams.set('role', 'trainer');
      window.history.replaceState({}, '', url.toString());
    } catch {}

    setShareWorkModalOpen(true);
    return newCode;
  };

  // Active Lesson resolution
  const activeLesson = lessons.find((l) => l.id === activeLessonId) || lessons[0];

  // Guarded step navigation: trainees stay strictly locked to the trainer's current step
  const handleSetActiveStepIndex = (idx: number) => {
    if (userRole === 'trainee') return;
    setActiveStepIndex(idx);
  };

  const selectLesson = (lessonId: string) => {
    if (userRole === 'trainee') return;
    const target = lessons.find((l) => l.id === lessonId);
    if (target) {
      setActiveLessonId(target.id);
      setActiveVisualApp(target.visualApp);
      setActiveStepIndex(0);
      setActiveHotspot(null);
      if (target.visualApp === 'wellbore') {
        if (target.id === 'lesson_mod3_tools_fishing_lab') {
          setWellboreState((prev) => ({ ...prev, subView: 'tools_encyclopedia', cameraPreset: 'tool_closeup' }));
        } else if (target.id === 'lesson_mod5_site_restoration') {
          setWellboreState((prev) => ({
            ...prev,
            subView: 'terminator3',
            programStep: 14,
            casingCutAt6Ft: true,
            plateWelded: true,
            cameraPreset: 'surface_bfw'
          }));
        } else {
          setWellboreState((prev) => ({ ...prev, subView: 'terminator3', cameraPreset: 'full' }));
        }
      }
      audioSynth.playSwitchClick();
    }
  };

  const saveCustomLesson = (lesson: LessonConfig) => {
    setLessons((prev) => {
      const idx = prev.findIndex((l) => l.id === lesson.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = lesson;
        return next;
      }
      return [...prev, lesson];
    });
    setActiveLessonId(lesson.id);
    setActiveVisualApp(lesson.visualApp);
  };

  const deleteLesson = (lessonId: string) => {
    setLessons((prev) => prev.filter((l) => l.id !== lessonId));
    if (activeLessonId === lessonId) {
      setActiveLessonId(DEFAULT_LESSONS[0].id);
      setActiveVisualApp(DEFAULT_LESSONS[0].visualApp);
    }
  };

  const exportLessonsJson = () => {
    return JSON.stringify(lessons, null, 2);
  };

  const importLessonsJson = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (Array.isArray(parsed) && parsed.length > 0) {
        setLessons(parsed);
        setActiveLessonId(parsed[0].id);
        setActiveVisualApp(parsed[0].visualApp);
        return true;
      }
    } catch {}
    return false;
  };

  // Physical Ram Toggle with Realistic Pressure & Flow Response
  const toggleRam = (ramType: 'annular' | 'upper' | 'lower' | 'vbr' | 'hcr' | 'kill' | 'pump') => {
    audioSynth.playRamActuation();
    setBopeState((prev) => {
      let next = { ...prev };
      switch (ramType) {
        case 'annular':
          next.annularOpen = !prev.annularOpen;
          break;
        case 'upper':
          next.upperPipeRamOpen = !prev.upperPipeRamOpen;
          break;
        case 'lower':
          next.lowerBlindRamOpen = !prev.lowerBlindRamOpen;
          break;
        case 'vbr':
          next.lowermostVbrOpen = !prev.lowermostVbrOpen;
          break;
        case 'hcr':
          next.hcrChokeValveOpen = !prev.hcrChokeValveOpen;
          if (next.hcrChokeValveOpen) audioSynth.playHighPressureHiss(0.35);
          break;
        case 'kill':
          next.killLineMasterOpen = !prev.killLineMasterOpen;
          break;
        case 'pump': {
          const nextPump = !prev.mudPumpRunning;
          if (nextPump) audioSynth.startPumpRumble();
          else audioSynth.stopPumpRumble();
          next.mudPumpRunning = nextPump;
          break;
        }
        default:
          return prev;
      }

      // Compute realistic hydraulic pressure & flowline reaction across the stack
      const anyBarrierSealed =
        !next.annularOpen || !next.upperPipeRamOpen || !next.lowerBlindRamOpen || !next.lowermostVbrOpen;
      const fullySealed = !next.lowerBlindRamOpen;
      if (fullySealed) {
        next.wellheadPsi = next.hcrChokeValveOpen ? 1120 : 3240;
        next.casingPsi = next.hcrChokeValveOpen ? 940 : 2180;
        next.annulusPsi = next.hcrChokeValveOpen ? 410 : 890;
        next.mudFlowGpm = next.hcrChokeValveOpen ? 165 : 0;
      } else if (anyBarrierSealed) {
        next.wellheadPsi = next.hcrChokeValveOpen ? 1850 : 3080;
        next.casingPsi = next.hcrChokeValveOpen ? 1290 : 1960;
        next.annulusPsi = next.hcrChokeValveOpen ? 520 : 810;
        next.mudFlowGpm = next.hcrChokeValveOpen ? 240 : next.mudPumpRunning ? 120 : 0;
      } else {
        next.wellheadPsi = next.mudPumpRunning ? 3150 : 2954;
        next.casingPsi = next.killLineMasterOpen ? 2040 : 1872;
        next.annulusPsi = next.hcrChokeValveOpen ? 610 : 761;
        next.mudFlowGpm = next.mudPumpRunning ? 620 : 450;
      }

      // Also drop Koomey accumulator slightly when cycling a real hydraulic ram
      if (ramType === 'annular' || ramType === 'upper' || ramType === 'lower' || ramType === 'vbr' || ramType === 'hcr') {
        const drop = ramType === 'annular' ? 140 : ramType === 'hcr' ? 25 : 65;
        setKoomeyState((k) => ({
          ...k,
          accumulatorPsi: k.powerOn
            ? Math.max(2750, k.accumulatorPsi - Math.round(drop * 0.25))
            : Math.max(1000, k.accumulatorPsi - drop)
        }));
      }

      return next;
    });
  };

  const setExplodedOffset = (val: number) => {
    setBopeState((prev) => ({ ...prev, explodedOffset: Math.max(0, Math.min(1, val)) }));
  };

  // Koomey 5-Step Drawdown execution
  const advanceDrawdownStep = () => {
    audioSynth.playSwitchClick();
    setKoomeyState((prev) => {
      const current = prev.drawdownStep;
      if (current >= 7) return prev;

      let nextPsi = prev.accumulatorPsi;
      let stepName = '';

      if (current === 1) {
        stepName = 'Step 1: Power Cut';
        nextPsi = 3000;
        audioSynth.playSwitchClick();
      } else if (current === 2) {
        stepName = 'Step 2: Close Bag (-18.7 gal)';
        nextPsi = 1980;
        audioSynth.playRamActuation();
        setBopeState((b) => ({ ...b, annularOpen: false }));
      } else if (current === 3) {
        stepName = 'Step 3: Close Pipe (-4.57 gal)';
        nextPsi = 1810;
        audioSynth.playRamActuation();
        setBopeState((b) => ({ ...b, upperPipeRamOpen: false }));
      } else if (current === 4) {
        stepName = 'Step 4: Open Pipe (-4.57 gal)';
        nextPsi = 1700;
        audioSynth.playRamActuation();
        setBopeState((b) => ({ ...b, upperPipeRamOpen: true }));
      } else if (current === 5) {
        stepName = 'Step 5: Actuate HCR (-0.2 gal)';
        nextPsi = 1660;
        audioSynth.playHighPressureHiss(0.4);
        setBopeState((b) => ({ ...b, hcrChokeValveOpen: true }));
      } else if (current === 6) {
        stepName = 'Step 6: Record Final PSI';
        nextPsi = 1660;
      }

      const passed = nextPsi >= (prev.n2PrechargePsi + 200);
      const newHistory = [
        ...prev.stepHistory,
        {
          step: current + 1,
          name: stepName || `Step ${current + 1}`,
          psi: nextPsi,
          time: new Date().toTimeString().split(' ')[0]
        }
      ];

      return {
        ...prev,
        drawdownStep: current + 1,
        accumulatorPsi: nextPsi,
        stepHistory: newHistory,
        isPassed: passed
      };
    });
  };

  const resetDrawdownTest = () => {
    audioSynth.playSwitchClick();
    setKoomeyState({
      ...initialKoomeyState,
      stepHistory: [{ step: 1, name: 'Initial Charge', psi: 3000, time: '00:00' }]
    });
    setBopeState((b) => ({
      ...b,
      annularOpen: true,
      upperPipeRamOpen: true,
      lowerBlindRamOpen: true,
      hcrChokeValveOpen: false
    }));
  };

  const toggleTriplexPump = () => {
    audioSynth.playSwitchClick();
    setKoomeyState((prev) => {
      const nextPower = !prev.powerOn;
      if (nextPower) audioSynth.startPumpRumble();
      else audioSynth.stopPumpRumble();
      return { ...prev, powerOn: nextPower };
    });
  };

  // Production Wellhead ESD & Individual Valve Actuation
  const triggerESD = () => {
    audioSynth.playWarningBeep();
    setWellheadState((prev) => ({
      ...prev,
      esdTriggered: true,
      upperMasterOpen: false,
      productionWingOpen: false,
      scssvOpen: false,
      flowlinePressurePsi: 0
    }));
  };

  const toggleWellheadValve = (
    valve: 'upperMaster' | 'lowerMaster' | 'prodWing' | 'killWing' | 'resetEsd'
  ) => {
    audioSynth.playValveClunk();
    setWellheadState((prev) => {
      if (valve === 'resetEsd') {
        return {
          ...prev,
          esdTriggered: false,
          upperMasterOpen: true,
          lowerMasterOpen: true,
          productionWingOpen: true,
          scssvOpen: true,
          flowlinePressurePsi: 850
        };
      }
      const next = { ...prev };
      if (valve === 'upperMaster') next.upperMasterOpen = !prev.upperMasterOpen;
      if (valve === 'lowerMaster') next.lowerMasterOpen = !prev.lowerMasterOpen;
      if (valve === 'prodWing') next.productionWingOpen = !prev.productionWingOpen;
      if (valve === 'killWing') next.killWingOpen = !prev.killWingOpen;

      const flowOpen = next.upperMasterOpen && next.lowerMasterOpen && next.productionWingOpen && next.scssvOpen;
      next.esdTriggered = !next.upperMasterOpen && !next.scssvOpen;
      next.flowlinePressurePsi = flowOpen ? 850 : next.killWingOpen ? 420 : 0;
      return next;
    });
  };

  // Environmental Lease & Methane Handlers
  const toggleThermalOgi = () => {
    audioSynth.playSwitchClick();
    setEnvironmentalState((prev) => ({
      ...prev,
      thermalOgiActive: !prev.thermalOgiActive
    }));
  };

  const toggleThiefHatch = () => {
    audioSynth.playValveClunk();
    setEnvironmentalState((prev) => {
      const open = !prev.thiefHatchOpen;
      return {
        ...prev,
        thiefHatchOpen: open,
        methaneLeakRateScfH: open ? 24.5 : 0.8,
        vocPpmConcentration: open ? 1250 : 45
      };
    });
  };

  const setMethaneLeakRate = (rate: number) => {
    setEnvironmentalState((prev) => ({
      ...prev,
      methaneLeakRateScfH: rate,
      vocPpmConcentration: Math.round(rate * 45)
    }));
  };

  // UIC Mechanical Integrity Testing Handlers
  const toggleChartRecorder = () => {
    audioSynth.playSwitchClick();
    setUicState((prev) => ({
      ...prev,
      chartRecorderRunning: !prev.chartRecorderRunning
    }));
  };

  const setAnnulusPressure = (psi: number) => {
    setUicState((prev) => ({
      ...prev,
      annulusPressurePsi: psi,
      currentBleedOffPercent: Math.max(0, Number(((1 - psi / prev.initialPressurePsi) * 100).toFixed(1)))
    }));
  };

  const handleSetActiveVisualApp = (app: VisualAppId) => {
    if (userRole === 'trainee') return;
    setActiveVisualApp(app);
    setActiveStepIndex(0);
    setActiveHotspot(null);
    // Find matching lesson and start cleanly on Slide 1
    const match = lessons.find((l) => l.visualApp === app);
    if (match && activeLesson.visualApp !== app) {
      setActiveLessonId(match.id);
      if (app === 'wellbore') {
        setWellboreState((prev) => ({ ...prev, subView: 'terminator3', cameraPreset: 'full' }));
      }
    }
  };

  // Tool extensions
  const toggleEquipTool = (toolId: string) => {
    audioSynth.playSwitchClick();
    setTools((prev) => {
      const next = prev.map((t) => (t.id === toolId ? { ...t, isEquipped: !t.isEquipped } : t));
      try {
        localStorage.setItem('cartt_tools', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const addCustomTool = (tool: ToolExtension) => {
    setTools((prev) => {
      const next = [...prev, tool];
      try {
        localStorage.setItem('cartt_tools', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  // Fault injection
  const injectFault = (faultId: string) => {
    audioSynth.playWarningBeep();
    setFaults((prev) => ({
      ...prev,
      activeFaults: prev.activeFaults.includes(faultId)
        ? prev.activeFaults.filter((f) => f !== faultId)
        : [...prev.activeFaults, faultId]
    }));
  };

  const clearFaults = () => {
    audioSynth.playSwitchClick();
    setFaults({
      activeFaults: [],
      hydraulicLeakRateGpm: 0,
      kickInfluxBarrels: 0,
      prechargeLossPsi: 0,
      ramClosureDelaySeconds: 0
    });
  };

  // QA/QC state helpers
  const updateQaqcField = <K extends keyof QAQCChecklistState>(
    field: K,
    value: QAQCChecklistState[K]
  ) => {
    setQaqcState((prev) => ({ ...prev, [field]: value }));
  };

  const toggleQaqcChecklistItem = (
    section: keyof QAQCChecklistState,
    itemId: string
  ) => {
    setQaqcState((prev) => {
      const currentSection = prev[section] as Record<string, boolean>;
      return {
        ...prev,
        [section]: {
          ...currentSection,
          [itemId]: !currentSection?.[itemId]
        }
      };
    });
  };

  const resetQaqcReview = () => {
    audioSynth.playSwitchClick();
    setQaqcState(initialQaqcState);
  };

  // Simulated Field Camera Capture (attaches timestamped telemetry photo to WellSTAR FI record!)
  const captureFieldPhoto = (caption?: string, customImageUrl?: string): FieldPhotoEvidence => {
    audioSynth.playSwitchClick();
    // Try capturing live WebGL canvas snapshot if currently in 3D/AR view
    let imageUrl = customImageUrl || '';
    if (!imageUrl) {
      const moduleDefaultImg: Record<VisualAppId, string> = {
        wellbore:
          wellboreState.siteRestored
            ? WELL_ABD_IMAGES.abandonedRight
            : wellboreState.casingCutAt6Ft
              ? WELL_ABD_IMAGES.weldedPlate
              : WELL_ABD_IMAGES.subsurfaceCutaway,
        bope: WELL_ABD_IMAGES.realBopeStack,
        bope_nipple_up: WELL_ABD_IMAGES.realBopeNippleUp,
        koomey: WELL_ABD_IMAGES.realKoomeySkid,
        wellhead: WELL_ABD_IMAGES.realWellheadTree,
        environmental: WELL_ABD_IMAGES.realEnvironmentalLease,
        uic: WELL_ABD_IMAGES.gaugesBench
      };
      imageUrl = moduleDefaultImg[activeVisualApp];
    }

    const telemetryByModule: Record<VisualAppId, string> = {
      wellbore: `Step ${wellboreState.programStep}/14 · Bot TOC: ${wellboreState.bottomPlugTopFt}' (${wellboreState.bottomPlugPumpedCf} CF) · Tag: ${wellboreState.tagWeightLbs} lb · Water: ${wellboreState.waterFluidLevelFt}' GL`,
      bope: `Annular: ${bopeState.annularOpen ? 'OPEN' : 'SEALED'} · Pipe Ram: ${bopeState.upperPipeRamOpen ? 'OPEN' : 'SEALED'} · Blind: ${bopeState.lowerBlindRamOpen ? 'OPEN' : 'SHUT'} · HCR: ${bopeState.hcrChokeValveOpen ? 'OPEN' : 'CLOSED'} · WHP: ${bopeState.wellheadPsi} psi`,
      bope_nipple_up: `Hoist: ${nippleUpState.hoistHeightFt.toFixed(1)}' · Gasket: ${nippleUpState.gasketType} (${nippleUpState.gasketCondition}) · Studs: ${nippleUpState.torquedStuds.length}/12 · Test: ${nippleUpState.pressureTestStatus.toUpperCase()}`,
      koomey: `Accum: ${koomeyState.accumulatorPsi} psi · Pre-Charge: ${koomeyState.n2PrechargePsi} psi · Step ${koomeyState.drawdownStep}/7 · Usable: ${koomeyState.usableFluidGallons} gal`,
      wellhead: `ESD: ${wellheadState.esdTriggered ? 'TRIPPED' : 'ARMED'} · Upper Master: ${wellheadState.upperMasterOpen ? 'OPEN' : 'CLOSED'} · SCSSV: ${wellheadState.scssvOpen ? 'OPEN' : 'SHUT'} · Flowline: ${wellheadState.flowlinePressurePsi} psi`,
      environmental: `FLIR OGI: ${environmentalState.thermalOgiActive ? 'ACTIVE' : 'OFF'} · Hatch: ${environmentalState.thiefHatchOpen ? 'OPEN' : 'SEALED'} · VOC: ${environmentalState.vocPpmConcentration} ppm · CH4: ${environmentalState.methaneLeakRateScfH} scf/hr`,
      uic: `Annulus: ${uicState.annulusPressurePsi} psi · Bleed-Off: ${uicState.currentBleedOffPercent}% · Barton: ${uicState.chartRecorderRunning ? 'RECORDING' : 'STANDBY'}`
    };

    const wellName = activeVisualApp === 'wellbore' ? 'Terminator 3 (Sec 39 Unit 3)' : qaqcState.leaseWellName;
    const apiNum = activeVisualApp === 'wellbore' ? '04-021-00197' : '04-029-48102';

    const photo: FieldPhotoEvidence = {
      id: `photo_${Date.now()}`,
      moduleId: activeVisualApp,
      wellApi: apiNum,
      leaseWellName: wellName,
      timestamp: new Date().toLocaleString(),
      caption:
        caption ||
        `CalGEM Witness Photo — ${activeLesson.unitCode} (${activeVisualApp.replace('_', ' ').toUpperCase()})`,
      telemetrySummary: telemetryByModule[activeVisualApp],
      imageUrl,
      attachedToWellstar: true
    };

    setFieldPhotos((prev) => [photo, ...prev].slice(0, 24));
    return photo;
  };

  const togglePhotoWellstarAttach = (photoId: string) => {
    audioSynth.playSwitchClick();
    setFieldPhotos((prev) =>
      prev.map((p) => (p.id === photoId ? { ...p, attachedToWellstar: !p.attachedToWellstar } : p))
    );
  };

  const deleteFieldPhoto = (photoId: string) => {
    audioSynth.playSwitchClick();
    setFieldPhotos((prev) => prev.filter((p) => p.id !== photoId));
  };

  const submitWellstarInspection = (
    sub: Omit<WellstarSubmission, 'id' | 'submittedAt'>
  ): WellstarSubmission => {
    audioSynth.playSuccessChime();
    const record: WellstarSubmission = {
      ...sub,
      id: `ws_${Date.now()}`,
      submittedAt: new Date().toLocaleString()
    };
    setWellstarSubmissions((prev) => [record, ...prev].slice(0, 25));
    return record;
  };

  // Nipple-Up Action Handlers
  const setHoistElevation = (heightFt: number) => {
    setNippleUpState((prev) => {
      const clampedHeight = Math.max(0, Math.min(15, heightFt));
      const landed =
        clampedHeight <= 0.05 &&
        Math.abs(prev.lateralOffsetXIn) <= 0.25 &&
        Math.abs(prev.lateralOffsetZIn) <= 0.25 &&
        Math.abs(prev.pitchDeg) <= 0.5 &&
        Math.abs(prev.rollDeg) <= 0.5;

      if (landed && !prev.isLanded) {
        audioSynth.playRamImpact();
      }

      return {
        ...prev,
        hoistHeightFt: clampedHeight,
        guidePinsEngaged: clampedHeight <= 0.5,
        isLanded: landed
      };
    });
  };

  const setLateralAlignment = (x: number, z: number) => {
    setNippleUpState((prev) => {
      const landed =
        prev.hoistHeightFt <= 0.05 &&
        Math.abs(x) <= 0.25 &&
        Math.abs(z) <= 0.25 &&
        Math.abs(prev.pitchDeg) <= 0.5 &&
        Math.abs(prev.rollDeg) <= 0.5;
      return {
        ...prev,
        lateralOffsetXIn: Math.max(-6, Math.min(6, x)),
        lateralOffsetZIn: Math.max(-6, Math.min(6, z)),
        isLanded: landed
      };
    });
  };

  const setTiltAlignment = (pitch: number, roll: number) => {
    setNippleUpState((prev) => {
      const landed =
        prev.hoistHeightFt <= 0.05 &&
        Math.abs(prev.lateralOffsetXIn) <= 0.25 &&
        Math.abs(prev.lateralOffsetZIn) <= 0.25 &&
        Math.abs(pitch) <= 0.5 &&
        Math.abs(roll) <= 0.5;
      return {
        ...prev,
        pitchDeg: Math.max(-10, Math.min(10, pitch)),
        rollDeg: Math.max(-10, Math.min(10, roll)),
        isLanded: landed
      };
    });
  };

  const snapToCenterAlignment = () => {
    audioSynth.playSwitchClick();
    setNippleUpState((prev) => ({
      ...prev,
      lateralOffsetXIn: 0,
      lateralOffsetZIn: 0,
      pitchDeg: 0,
      rollDeg: 0,
      isLanded: prev.hoistHeightFt <= 0.05
    }));
  };

  const selectNippleUpGasket = (
    type: 'BX-154' | 'RX-45' | 'none',
    condition: 'clean' | 'corroded' | 'deformed' = 'clean'
  ) => {
    audioSynth.playSwitchClick();
    setNippleUpState((prev) => ({
      ...prev,
      gasketType: type,
      gasketCondition: condition,
      gasketSeatedInGroove: type !== 'none'
    }));
  };

  const toggleGasketSeated = () => {
    audioSynth.playSwitchClick();
    setNippleUpState((prev) => ({
      ...prev,
      gasketSeatedInGroove: !prev.gasketSeatedInGroove
    }));
  };

  const torqueNippleUpStud = (index: number) => {
    audioSynth.playSwitchClick();
    setNippleUpState((prev) => {
      const already = prev.torquedStuds.includes(index);
      const newStuds = already
        ? prev.torquedStuds.filter((i) => i !== index)
        : [...prev.torquedStuds, index];
      const newTorque = Math.round((newStuds.length / 12) * prev.targetTorqueFtLbs);
      return {
        ...prev,
        torquedStuds: newStuds,
        currentTorqueFtLbs: newTorque
      };
    });
  };

  const torqueAllStudsStarPattern = () => {
    audioSynth.playRamImpact();
    setNippleUpState((prev) => ({
      ...prev,
      torquedStuds: [0, 6, 3, 9, 1, 7, 4, 10, 2, 8, 5, 11],
      currentTorqueFtLbs: 1450
    }));
  };

  const toggleNippleUpTestPlug = () => {
    audioSynth.playSwitchClick();
    setNippleUpState((prev) => ({
      ...prev,
      testPlugSeated: !prev.testPlugSeated
    }));
  };

  const startNippleUpPressureTest = (type: 'low' | 'high') => {
    audioSynth.playSwitchClick();
    setNippleUpState((prev) => {
      const validSeal =
        prev.isLanded &&
        prev.gasketType === 'BX-154' &&
        prev.gasketCondition === 'clean' &&
        prev.gasketSeatedInGroove &&
        prev.currentTorqueFtLbs >= 1400 &&
        prev.testPlugSeated;

      if (type === 'low') {
        if (!validSeal) audioSynth.playKlaxon();
        return {
          ...prev,
          pressureTestStatus: validSeal ? 'passed' : 'leaking',
          lowPressurePsi: validSeal ? 250 : 35,
          highPressurePsi: 0
        };
      } else {
        if (!validSeal) audioSynth.playKlaxon();
        return {
          ...prev,
          pressureTestStatus: validSeal ? 'passed' : 'leaking',
          highPressurePsi: validSeal ? 5000 : 750
        };
      }
    });
  };

  const resetNippleUpOperation = () => {
    audioSynth.playSwitchClick();
    setNippleUpState(initialNippleUpState);
  };

  // Modular Stacker Handlers
  const addComponent = (type: BOPComponentType) => {
    const heights: Record<BOPComponentType, number> = {
      annular: 1.5,
      pipe_ram: 1.0,
      blind_ram: 1.0,
      shear_ram: 1.0,
      vbr_ram: 1.0,
      drilling_spool: 0.8,
      casing_head: 1.2,
      double_ram: 1.8,
      adapter_flange: 0.4
    };

    const newComp: BOPComponent = {
      id: `comp_${Date.now()}`,
      type,
      sizeInches: 11,
      pressureRatingPsi: 5000,
      heightFt: heights[type] || 1.0,
      label: type.replace('_', ' ').toUpperCase(),
      isOpen: true
    };

    setBopeState((prev) => ({
      ...prev,
      components: [...prev.components, newComp]
    }));
    audioSynth.playSwitchClick();
  };

  const removeComponent = (id: string) => {
    setBopeState((prev) => ({
      ...prev,
      components: prev.components.filter((c) => c.id !== id)
    }));
    audioSynth.playSwitchClick();
  };

  const clearStack = () => {
    setBopeState((prev) => ({ ...prev, components: [] }));
    audioSynth.playSwitchClick();
  };

  const toggleModularMode = (enabled: boolean) => {
    setBopeState((prev) => ({ ...prev, isModularMode: enabled }));
    if (enabled && bopeState.components.length === 0) {
      // Default initial stack for modular mode
      addComponent('casing_head');
      addComponent('drilling_spool');
      addComponent('pipe_ram');
      addComponent('annular');
    }
    audioSynth.playSwitchClick();
  };

  const moveComponent = (id: string, direction: 'up' | 'down') => {
    setBopeState((prev) => {
      const idx = prev.components.findIndex((c) => c.id === id);
      if (idx === -1) return prev;
      const next = [...prev.components];
      const targetIdx = direction === 'up' ? idx + 1 : idx - 1;
      if (targetIdx < 0 || targetIdx >= next.length) return prev;
      [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
      return { ...prev, components: next };
    });
    audioSynth.playSwitchClick();
  };

  return (
    <LessonContext.Provider
      value={{
        mobileQrModalOpen,
        setMobileQrModalOpen,
        shareWorkModalOpen,
        setShareWorkModalOpen,
        joinSessionByCode,
        generateNewSessionCode,
        nippleUpState,
        setHoistElevation,
        setLateralAlignment,
        setTiltAlignment,
        snapToCenterAlignment,
        selectNippleUpGasket,
        toggleGasketSeated,
        torqueNippleUpStud,
        torqueAllStudsStarPattern,
        toggleNippleUpTestPlug,
        startNippleUpPressureTest,
        resetNippleUpOperation,
        addComponent,
        removeComponent,
        clearStack,
        toggleModularMode,
        moveComponent,
        userRole,
        setUserRole,
        isExternalTraineeLink,
        isTraineeLocked: userRole === 'trainee',
        activeParticipant,
        setActiveParticipant,
        updateTraineeProfile,
        session,
        isRoomLive: !!session.isLive,
        sessionExistsInDb,
        sessionSyncReady,
        toggleRoomLiveStatus,
        launchNewLiveSession,
        addParticipant,
        removeParticipant,
        broadcastMessageToClass,
        syncStepToAllTrainees,
        injectFaultToParticipant,
        spatialMode,
        setSpatialMode,
        activeVisualApp,
        setActiveVisualApp: handleSetActiveVisualApp,
        bopeState,
        setBopeState,
        toggleRam,
        setExplodedOffset,
        koomeyState,
        setKoomeyState,
        advanceDrawdownStep,
        resetDrawdownTest,
        toggleTriplexPump,
        wellboreState,
        setWellboreState,
        wellheadState,
        triggerESD,
        toggleWellheadValve,
        environmentalState,
        setEnvironmentalState,
        toggleThermalOgi,
        toggleThiefHatch,
        setMethaneLeakRate,
        uicState,
        setUicState,
        toggleChartRecorder,
        setAnnulusPressure,
        moduleDrawerOpen,
        setModuleDrawerOpen,
        lessons,
        activeLesson,
        activeStepIndex,
        setActiveStepIndex: handleSetActiveStepIndex,
        selectLesson,
        saveCustomLesson,
        deleteLesson,
        exportLessonsJson,
        importLessonsJson,
        trainerMode,
        setTrainerMode,
        faults,
        injectFault,
        clearFaults,
        tools,
        toggleEquipTool,
        addCustomTool,
        activeHotspot,
        setActiveHotspot,
        qaqcModalOpen,
        setQaqcModalOpen,
        qaqcState,
        updateQaqcField,
        toggleQaqcChecklistItem,
        resetQaqcReview,
        fieldPhotos,
        captureFieldPhoto,
        togglePhotoWellstarAttach,
        deleteFieldPhoto,
        wellstarSubmissions,
        submitWellstarInspection
      }}
    >
      {children}
    </LessonContext.Provider>
  );
};

export const useLesson = () => {
  const context = useContext(LessonContext);
  if (!context) {
    throw new Error('useLesson must be used within a LessonProvider');
  }
  return context;
};
