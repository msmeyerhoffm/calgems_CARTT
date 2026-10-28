/**
 * LessonContext — Global Coordinator for CARTT
 * Supports both Trainee (Participant) Mode and Trainer (Instructor) Mode,
 * along with Classroom Session management and Attendee Rosters.
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  SpatialMode,
  VisualAppId,
  NippleUpState,
  UserRole,
  Participant,
  ClassroomSession,
  BOPEState,
  KoomeySkidState,
  WellboreState,
  WellheadState,
  ToolExtension,
  LessonConfig,
  HotspotPin,
  FaultInjectionState,
  QAQCChecklistState
} from '../types/cartt';
import { DEFAULT_LESSONS, DEFAULT_TOOLS } from '../data/defaultLessons';
import { DEFAULT_PARTICIPANTS, DEFAULT_SESSION } from '../data/defaultParticipants';
import { audioSynth } from '../utils/audioSynth';

interface LessonContextType {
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

  // Active Participant Persona (for Trainee Mode)
  activeParticipant: Participant;
  setActiveParticipant: (participant: Participant) => void;

  // Classroom Session & Attendees
  session: ClassroomSession;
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
  toggleRam: (ramType: 'annular' | 'upper' | 'lower' | 'vbr' | 'hcr' | 'pump') => void;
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
  activeHotspot: HotspotPin | null;
  setActiveHotspot: (hs: HotspotPin | null) => void;

  // QA/QC Review Modal State
  qaqcModalOpen: boolean;
  setQaqcModalOpen: (open: boolean) => void;
  qaqcState: QAQCChecklistState;
  updateQaqcField: <K extends keyof QAQCChecklistState>(field: K, value: QAQCChecklistState[K]) => void;
  toggleQaqcChecklistItem: (section: keyof QAQCChecklistState, itemId: string) => void;
  resetQaqcReview: () => void;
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
  cutawayActive: false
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
  isPassed: undefined
};

const initialWellboreState: WellboreState = {
  cleanoutDepthFt: 4200,
  bottomPlugTopFt: 3000,
  tagWeightLbs: 3200,
  surfacePlugTopFt: 25,
  casingPressurePsi: 0,
  fluidLevelPercent: 100,
  squeezePressurePsi: 1050,
  plugLengthVariancePercent: 1.8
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

const LessonContext = createContext<LessonContextType | undefined>(undefined);

export const LessonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Mobile QR Modal State
  const [mobileQrModalOpen, setMobileQrModalOpen] = useState<boolean>(false);

  // Role & Active Persona
  const [userRole, setUserRole] = useState<UserRole>('trainee');
  const [session, setSession] = useState<ClassroomSession>(() => {
    try {
      const saved = localStorage.getItem('cartt_classroom_session');
      if (saved) return JSON.parse(saved);
    } catch {}
    return DEFAULT_SESSION;
  });
  const [activeParticipant, setActiveParticipantState] = useState<Participant>(DEFAULT_PARTICIPANTS[0]);

  // Spatial & Equipment state
  const [spatialMode, setSpatialMode] = useState<SpatialMode>('studio');
  const [activeVisualApp, setActiveVisualApp] = useState<VisualAppId>('bope');
  const [bopeState, setBopeState] = useState<BOPEState>(initialBopeState);
  const [nippleUpState, setNippleUpState] = useState<NippleUpState>(initialNippleUpState);
  const [koomeyState, setKoomeyState] = useState<KoomeySkidState>(initialKoomeyState);
  const [wellboreState, setWellboreState] = useState<WellboreState>(initialWellboreState);
  const [wellheadState, setWellheadState] = useState<WellheadState>(initialWellheadState);

  // Lesson State & LocalStorage
  const [lessons, setLessons] = useState<LessonConfig[]>(() => {
    try {
      const saved = localStorage.getItem('cartt_lessons');
      if (saved) return JSON.parse(saved);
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

  // Tools & Hotspots
  const [tools, setTools] = useState<ToolExtension[]>(() => {
    try {
      const saved = localStorage.getItem('cartt_tools');
      if (saved) return JSON.parse(saved);
    } catch {}
    return DEFAULT_TOOLS;
  });
  const [activeHotspot, setActiveHotspot] = useState<HotspotPin | null>(null);

  // QA/QC Modal
  const [qaqcModalOpen, setQaqcModalOpen] = useState<boolean>(false);
  const [qaqcState, setQaqcState] = useState<QAQCChecklistState>(() => {
    try {
      const saved = localStorage.getItem('cartt_qaqc_review');
      if (saved) return JSON.parse(saved);
    } catch {}
    return initialQaqcState;
  });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('cartt_classroom_session', JSON.stringify(session));
    } catch {}
  }, [session]);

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

  // Set active participant persona and adjust viewport/QAQC data to match
  const setActiveParticipant = (p: Participant) => {
    setActiveParticipantState(p);
    setSpatialMode(p.spatialMode);
    setActiveStepIndex(p.currentStepIndex);
    updateQaqcField('feName', p.name);
    audioSynth.playSwitchClick();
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

  // Active Lesson resolution
  const activeLesson = lessons.find((l) => l.id === activeLessonId) || lessons[0];

  const selectLesson = (lessonId: string) => {
    const target = lessons.find((l) => l.id === lessonId);
    if (target) {
      setActiveLessonId(target.id);
      setActiveVisualApp(target.visualApp);
      setActiveStepIndex(0);
      setActiveHotspot(null);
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

  // Physical Ram Toggle
  const toggleRam = (ramType: 'annular' | 'upper' | 'lower' | 'vbr' | 'hcr' | 'pump') => {
    audioSynth.playRamActuation();
    setBopeState((prev) => {
      switch (ramType) {
        case 'annular':
          return { ...prev, annularOpen: !prev.annularOpen };
        case 'upper':
          return { ...prev, upperPipeRamOpen: !prev.upperPipeRamOpen };
        case 'lower':
          return { ...prev, lowerBlindRamOpen: !prev.lowerBlindRamOpen };
        case 'vbr':
          return { ...prev, lowermostVbrOpen: !prev.lowermostVbrOpen };
        case 'hcr':
          return { ...prev, hcrChokeValveOpen: !prev.hcrChokeValveOpen };
        case 'pump': {
          const nextPump = !prev.mudPumpRunning;
          if (nextPump) audioSynth.startPumpRumble();
          else audioSynth.stopPumpRumble();
          return { ...prev, mudPumpRunning: nextPump };
        }
        default:
          return prev;
      }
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

  // Production Wellhead ESD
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

  // Tool extensions
  const toggleEquipTool = (toolId: string) => {
    audioSynth.playSwitchClick();
    setTools((prev) =>
      prev.map((t) => (t.id === toolId ? { ...t, isEquipped: !t.isEquipped } : t))
    );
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

  return (
    <LessonContext.Provider
      value={{
        mobileQrModalOpen,
        setMobileQrModalOpen,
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
        userRole,
        setUserRole,
        activeParticipant,
        setActiveParticipant,
        session,
        addParticipant,
        removeParticipant,
        broadcastMessageToClass,
        syncStepToAllTrainees,
        injectFaultToParticipant,
        spatialMode,
        setSpatialMode,
        activeVisualApp,
        setActiveVisualApp,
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
        lessons,
        activeLesson,
        activeStepIndex,
        setActiveStepIndex,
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
        activeHotspot,
        setActiveHotspot,
        qaqcModalOpen,
        setQaqcModalOpen,
        qaqcState,
        updateQaqcField,
        toggleQaqcChecklistItem,
        resetQaqcReview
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
