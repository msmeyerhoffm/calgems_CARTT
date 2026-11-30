/**
 * WellAbandonmentPanel.tsx — Flagship Interactive Well Abandonment & Cementing Control Workspace
 * Unifies:
 * 1. Terminator 3 Live P&A (14-Step Program + Reactive Cementing & Fluid Displacement Physics)
 * 2. Fishing Lab ("Anything Can Be a Fish" — drop fish, select tool, watch 3D reaction)
 * 3. 3D Tools, Machinery & Well Types Workshop (13 interactive PBR models + real photos)
 * 4. Site Restoration Audit (Real-Photo Abandoned Right vs. Abandoned Wrong)
 */

import React, { useState, useEffect } from 'react';
import { useLesson } from '../context/LessonContext';
import {
  TERMINATOR_3_SPECS,
  TERMINATOR_3_PROGRAM_STEPS,
  FISH_CATALOG,
  FISHING_TOOL_CATALOG,
  PA_ENCYCLOPEDIA_ITEMS,
  STATIC_WATER_LEVEL_FT,
  computeBottomPlugTopFt,
  computeBfwPlugTopFt,
  computeWaterDisplacement,
  computeFishBridgedOutcome,
  evaluatePlugTag,
  buildTerminatorStepState,
  evaluateFishingAttempt
} from '../data/wellAbandonmentData';
import { audioSynth } from '../utils/audioSynth';
import {
  Layers,
  Anchor,
  Wrench,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  Droplets,
  Flame,
  Play,
  RotateCcw,
  Camera,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  Eye,
  Box,
  ArrowDownToLine,
  ShieldAlert,
  Lock
} from 'lucide-react';
import { FishTypeId, FishingToolId, TagTargetId, WellCameraPreset } from '../types/cartt';
import { RestorationModalMode } from './SiteRestorationModal';
import { TactileEmergencyConsole } from './TactileEmergencyConsole';

interface Props {
  onOpenRestorationModal: (mode?: RestorationModalMode) => void;
  onSwitchTo3DAR?: () => void;
}

export const WellAbandonmentPanel: React.FC<Props> = ({
  onOpenRestorationModal,
  onSwitchTo3DAR
}) => {
  const {
    isTraineeLocked,
    wellboreState,
    setWellboreState,
    activeLesson,
    activeStepIndex,
    setQaqcModalOpen
  } = useLesson();
  const [pumpInputCf, setPumpInputCf] = useState<number>(84);
  const [toolCategory, setToolCategory] = useState<'downhole_tools' | 'surface_machinery' | 'well_types'>('downhole_tools');
  const [showPhotoOverlay, setShowPhotoOverlay] = useState<boolean>(true);
  const [showAllControls, setShowAllControls] = useState<boolean>(false);

  // Sync Tools Workshop category automatically to the active slide (e.g. Mod 1 Slide 1.3 = Well Types, Mod 3 Slide 3.2 = Surface Machinery)
  useEffect(() => {
    setShowAllControls(false);
    if (activeLesson.id === 'lesson_mod1_well_abd_intro' && activeStepIndex === 2) {
      setToolCategory('well_types');
    } else if (activeLesson.id === 'lesson_mod3_tools_fishing_lab') {
      if (activeStepIndex === 1) setToolCategory('surface_machinery');
      else if (activeStepIndex === 0) setToolCategory('downhole_tools');
    }
  }, [activeLesson.id, activeStepIndex]);

  const subView = wellboreState.subView || 'terminator3';
  const currentStepData =
    TERMINATOR_3_PROGRAM_STEPS[Math.max(0, Math.min(13, (wellboreState.programStep || 1) - 1))];

  const isMod1 = activeLesson.id === 'lesson_mod1_well_abd_intro';
  const isMod2 = activeLesson.id === 'lesson_mod2_cement_calc_lab';
  const isMod4 = activeLesson.id === 'lesson_mod4_terminator3_14step';
  const isMod5 = activeLesson.id === 'lesson_mod5_site_restoration';

  const showPumpBox =
    showAllControls ||
    (isMod2 && activeStepIndex <= 2) ||
    (isMod4 && activeStepIndex === 1);
  const showTagBox =
    showAllControls ||
    (isMod2 && activeStepIndex === 2) ||
    (isMod4 && (activeStepIndex === 0 || activeStepIndex === 1 || activeStepIndex === 2));
  const showSqueezeCapBox =
    showAllControls ||
    (isMod2 && activeStepIndex === 3) ||
    (isMod4 && (activeStepIndex === 2 || activeStepIndex === 3)) ||
    isMod5;

  const setSubView = (
    next: 'terminator3' | 'fishing' | 'tools_encyclopedia' | 'site_restoration' | 'emergency_drills'
  ) => {
    if (isTraineeLocked) return;
    audioSynth.playSwitchClick();
    if (next === 'site_restoration') {
      onOpenRestorationModal('compare');
      return;
    }
    setWellboreState((prev) => ({
      ...prev,
      subView: next,
      cameraPreset:
        next === 'tools_encyclopedia'
          ? 'tool_closeup'
          : next === 'fishing'
            ? 'fishing_closeup'
            : 'full'
    }));
  };

  const setCameraPreset = (preset: WellCameraPreset) => {
    audioSynth.playSwitchClick();
    setWellboreState((prev) => ({ ...prev, cameraPreset: preset }));
  };

  // Jump to any Terminator 3 Program step (1..14) — locked to Trainer for trainees
  const jumpToStep = (stepNum: number) => {
    if (isTraineeLocked) return;
    audioSynth.playSwitchClick();
    if (stepNum === 8 || stepNum === 13) audioSynth.playPerfBlast();
    else if (stepNum === 14) audioSynth.playSuccessChime();
    setWellboreState((prev) => buildTerminatorStepState(prev, stepNum));
  };

  // Reactive Pump Bottom Cement Plug (exact un-clamped depth, water displacement, fish bridging & stuck tubing!)
  const handlePumpBottomCement = (overrideCf?: number, overrideSpacer?: boolean, forceFishInHole?: boolean) => {
    const cf = typeof overrideCf === 'number' ? overrideCf : pumpInputCf;
    const useSpacer = typeof overrideSpacer === 'boolean' ? overrideSpacer : wellboreState.useSpacerAndBalance;
    audioSynth.playRamActuation();

    const effectiveState = forceFishInHole
      ? {
          ...wellboreState,
          activeFishType: wellboreState.activeFishType === 'none' ? ('dropped_wrench' as const) : wellboreState.activeFishType,
          fishDepthFt: wellboreState.activeFishType === 'none' ? 3250 : wellboreState.fishDepthFt,
          fishStatus: 'downhole' as const
        }
      : wellboreState;

    const fishBridge = computeFishBridgedOutcome(cf, effectiveState);
    if (fishBridge.isFishBlocking) {
      audioSynth.playWarningBeep();
      const disp = computeWaterDisplacement(STATIC_WATER_LEVEL_FT, cf);
      setWellboreState((prev) => ({
        ...prev,
        activeFishType: effectiveState.activeFishType,
        fishDepthFt: effectiveState.fishDepthFt,
        fishStatus: 'downhole',
        programStep: Math.max(prev.programStep, 4),
        cameraPreset: 'full',
        useSpacerAndBalance: useSpacer,
        tubingDepthFt: Math.max(200, fishBridge.bridgedTocFt - 80),
        tubingStuckInCement: false,
        bottomPlugPumpedCf: cf,
        bottomPlugTopFt: fishBridge.bridgedTocFt,
        bottomPlugHardness: 'contaminated',
        bottomPlugTagged: false,
        activeTagTarget: 'bottom_5410',
        tagTestPassed: false,
        tagTestMessage: `FISH BRIDGED FAILURE: Cement bridged on top of unretrieved ${fishBridge.fishName} at ${effectiveState.fishDepthFt.toLocaleString()}' (false TOC ${fishBridge.bridgedTocFt.toLocaleString()}') — 5,510'–6,000' gas perfs remain UNSEALED!`,
        waterFluidLevelFt: disp.newWaterLevelFt,
        waterOverflowBbls: disp.overflowBbls,
        fluidLevelPercent: Math.round(((6792 - disp.newWaterLevelFt) / 6792) * 100),
        cementErrorMode: 'fish_bridged',
        lastPumpEventTs: Date.now()
      }));
      return;
    }

    const toc = computeBottomPlugTopFt(cf);
    const isUnderfilled = toc > 5410;
    const isChanneled = !useSpacer;
    const isOverfilled = cf >= 150;
    const tubingStuck = cf >= 185; // Cement engulfs tubing shoe > 1,380 ft above fill!

    const disp = computeWaterDisplacement(STATIC_WATER_LEVEL_FT, cf);

    const errorMode = isChanneled
      ? 'water_channel'
      : tubingStuck
        ? 'tubing_stuck'
        : isOverfilled
          ? 'overfilled'
          : isUnderfilled
            ? 'underfilled'
            : 'none';

    if (errorMode !== 'none') {
      audioSynth.playWarningBeep();
    } else {
      audioSynth.playSuccessChime();
    }

    const statusMsg = isChanneled
      ? `WATER CHANNELING: Skipped spacer/balance! Cement at ${toc.toLocaleString()}' is contaminated & soft.`
      : tubingStuck
        ? `OVER-FILL EMERGENCY: ${cf} CF pushed TOC to ${toc.toLocaleString()}' — tubing cemented in hole & ${disp.overflowBbls} bbl water spilled at surface!`
        : isOverfilled
          ? `OVER-FILLED: ${cf} CF filled up to ${toc.toLocaleString()}' (far above 5,410' spec) and displaced ${disp.overflowBbls} bbl overflow!`
          : isUnderfilled
            ? `UNDER-FILLED: ${cf} CF only reached ${toc.toLocaleString()}' (${toc > 5510 ? '5,510\'–6,000\' GAS PERFS EXPOSED!' : 'short of 5,410\' cap'}).`
            : `Pumped ${cf} CF → Exact TOC ${toc.toLocaleString()}' (Water rose ${disp.riseFt} ft to ${disp.newWaterLevelFt}' GL). Ready to witness 3,000 lb tag!`;

    setWellboreState((prev) => ({
      ...prev,
      programStep: Math.max(prev.programStep, 4),
      cameraPreset: toc < 2500 ? 'full' : 'hydrocarbon',
      useSpacerAndBalance: useSpacer,
      tubingDepthFt: tubingStuck ? Math.min(5989, toc + 420) : Math.max(200, toc - 80),
      tubingStuckInCement: tubingStuck,
      bottomPlugPumpedCf: cf,
      bottomPlugTopFt: toc,
      bottomPlugHardness: isChanneled ? 'contaminated' : 'hard',
      bottomPlugTagged: false,
      activeTagTarget: 'bottom_5410',
      tagTestPassed: false,
      tagTestMessage: statusMsg,
      waterFluidLevelFt: disp.newWaterLevelFt,
      waterOverflowBbls: disp.overflowBbls,
      fluidLevelPercent: Math.round(((6792 - disp.newWaterLevelFt) / 6792) * 100),
      cementErrorMode: errorMode,
      plugLengthVariancePercent: Number(((Math.abs(toc - 5410) / 614) * 100).toFixed(1)),
      lastPumpEventTs: Date.now()
    }));
  };

  // Run PPT / CalGEM Witnessed Plug Tag (Step 3 Fill 6,024', Step 6 Bottom Plug <= 5,410', Step 11 BOFW <= 1,615')
  const handleExecutePptTag = () => {
    const target: TagTargetId = wellboreState.activeTagTarget || 'bottom_5410';
    const appliedWeight = wellboreState.appliedTagWeightLbs || 3400;
    const res = evaluatePlugTag(target, wellboreState, appliedWeight);

    if (res.passed) {
      audioSynth.playSuccessChime();
    } else {
      audioSynth.playWarningBeep();
    }

    setWellboreState((prev) => ({
      ...prev,
      programStep:
        target === 'fill_6024'
          ? Math.max(prev.programStep, 3)
          : target === 'bottom_5410'
            ? Math.max(prev.programStep, 6)
            : Math.max(prev.programStep, 11),
      cameraPreset: target === 'bfw_1615' ? 'surface_bfw' : 'hydrocarbon',
      bottomPlugTagged: target === 'bottom_5410' ? true : prev.bottomPlugTagged,
      bfwTagged: target === 'bfw_1615' ? res.passed : prev.bfwTagged,
      tubingDepthFt: res.taggedDepthFt,
      tagWeightLbs: res.observedWeightLbs,
      tagTestPassed: res.passed,
      tagTestMessage: `${res.title} — ${res.message}`
    }));
  };

  // Shoot 1,715' Perfs & Squeeze Across BOFW (1,665') — reacts to squeeze pressure (>1,850 psi = FRAC!)
  const handleShootAndSqueezeBfw = () => {
    audioSynth.playPerfBlast();
    const fracTriggered = wellboreState.squeezePressurePsi > TERMINATOR_3_SPECS.fracPressurePsi;
    const isChanneled = !wellboreState.useSpacerAndBalance;
    if (fracTriggered || isChanneled) {
      audioSynth.playWarningBeep();
    } else {
      audioSynth.playSuccessChime();
    }

    const totalBfwCf = 100; // 60 CF balanced inside + 40 CF squeezed outside
    const bfwToc = fracTriggered ? 1685 : computeBfwPlugTopFt(totalBfwCf, true);
    const disp = computeWaterDisplacement(wellboreState.waterFluidLevelFt, totalBfwCf);

    setWellboreState((prev) => ({
      ...prev,
      programStep: Math.max(prev.programStep, 9),
      cameraPreset: 'surface_bfw',
      mudSpottedLower: true,
      perfs1715Shot: true,
      bfwPlugBalancedCf: 60,
      bfwSqueezeCf: 40,
      bfwPlugTopFt: bfwToc,
      bfwTagged: false,
      activeTagTarget: 'bfw_1615',
      tagTestPassed: false,
      tagTestMessage: fracTriggered
        ? `FORMATION FRACTURED (>1,850 psi)! Slurry lost laterally at 1,715' — run Step 11 BOFW Tag to witness deep failure.`
        : `1,715' perfs shot & 100 CF squeezed across 1,665' BOFW (TOC ${bfwToc}'). Run Step 11 BOFW Tag (≥ 3,000 lb) to witness!`,
      tubingDepthFt: Math.max(200, bfwToc - 90),
      waterFluidLevelFt: disp.newWaterLevelFt,
      waterOverflowBbls: disp.overflowBbls,
      fluidLevelPercent: Math.round(((6792 - disp.newWaterLevelFt) / 6792) * 100),
      cementErrorMode: fracTriggered
        ? 'formation_frac'
        : isChanneled
          ? 'water_channel'
          : 'none',
      lastPumpEventTs: Date.now()
    }));
  };

  // Surface Plug @ 50' with Backside Returns
  const handleSurfaceBacksidePlug = () => {
    audioSynth.playPerfBlast();
    setTimeout(() => audioSynth.playSuccessChime(), 250);
    setWellboreState((prev) => ({
      ...prev,
      programStep: 13,
      cameraPreset: 'surface_bfw',
      mudSpottedLower: true,
      mudSpottedUpper: true,
      perfs50Shot: true,
      surfacePlugPumpedCf: 35,
      backsideReturns: true,
      surfacePlugTopFt: 6,
      tubingDepthFt: 0,
      tubingStuckInCement: false,
      waterFluidLevelFt: 0,
      waterOverflowBbls: 0,
      cementErrorMode: 'none',
      tagTestMessage: '50\' surface perforations cemented with clean backside returns up 5-1/2" × 9-5/8" annulus!',
      lastPumpEventTs: Date.now()
    }));
  };

  // Cut Casing 6' Below Grade & Weld "00197" Plate / Restore Field
  const handleCutoffAndWeld = (restoreField: boolean) => {
    audioSynth.playSuccessChime();
    setWellboreState((prev) => ({
      ...prev,
      programStep: 14,
      cameraPreset: 'surface_bfw',
      perfs50Shot: true,
      surfacePlugPumpedCf: Math.max(35, prev.surfacePlugPumpedCf),
      backsideReturns: true,
      tubingDepthFt: 0,
      tubingStuckInCement: false,
      rigMovedIn: false,
      casingCutAt6Ft: true,
      plateWelded: true,
      siteRestored: restoreField,
      waterOverflowBbls: 0,
      cementErrorMode: 'none'
    }));
  };

  // Fishing Lab Handlers
  const handleDropFish = (fishId: Exclude<FishTypeId, 'none'>) => {
    audioSynth.playValveClunk();
    const spec = FISH_CATALOG.find((f) => f.id === fishId);
    setWellboreState((prev) => ({
      ...prev,
      subView: 'fishing',
      cameraPreset: 'fishing_closeup',
      activeFishType: fishId,
      fishDepthFt: spec ? spec.depthFt : 3250,
      fishStatus: 'downhole',
      fishingFeedback: spec
        ? `FISH IN HOLE @ ${spec.depthFt.toLocaleString()}' — ${spec.description}`
        : ''
    }));
  };

  const handleRunFishingTool = (open3D = false) => {
    const res = evaluateFishingAttempt(wellboreState.activeFishType, wellboreState.selectedFishingTool);
    if (res.success) {
      audioSynth.playSuccessChime();
    } else {
      audioSynth.playWarningBeep();
    }
    setWellboreState((prev) => ({
      ...prev,
      subView: 'fishing',
      cameraPreset: 'fishing_closeup',
      fishStatus: res.success ? 'retrieved' : 'missed',
      fishingFeedback: `${res.title}: ${res.explanation}`
    }));
    if (open3D && onSwitchTo3DAR) {
      onSwitchTo3DAR();
    }
  };

  const handleOpen3DFishingCrossSection = () => {
    audioSynth.playSwitchClick();
    setWellboreState((prev) => ({
      ...prev,
      subView: 'fishing',
      cameraPreset: 'fishing_closeup'
    }));
    if (onSwitchTo3DAR) onSwitchTo3DAR();
  };

  // Deploy selected workshop tool directly into live 3D Terminator 3 operations!
  const handleDeployToolInTerminator3 = (toolId: string) => {
    if (toolId === 'perforating_gun') {
      audioSynth.playPerfBlast();
      setWellboreState((prev) => ({
        ...prev,
        subView: 'terminator3',
        cameraPreset: 'surface_bfw',
        programStep: Math.max(prev.programStep, 8),
        perfs1715Shot: true,
        tagTestMessage: 'Hollow-Carrier Perforating Gun fired 4 radial shots @ 1,715\' in Terminator 3!'
      }));
    } else if (toolId === 'overshot_grapple') {
      audioSynth.playRamActuation();
      setWellboreState((prev) => ({
        ...prev,
        subView: 'fishing',
        cameraPreset: 'fishing_closeup',
        activeFishType: 'parted_tubing',
        fishDepthFt: 4820,
        selectedFishingTool: 'overshot',
        fishStatus: 'downhole',
        fishingFeedback: 'Bowen Series 150 Overshot loaded in 3D cross-section above parted 2-3/8" tubing @ 4,820\'. Click Run or click the 3D tool to latch!'
      }));
    } else if (toolId === 'fishing_magnet') {
      audioSynth.playRamActuation();
      setWellboreState((prev) => ({
        ...prev,
        subView: 'fishing',
        cameraPreset: 'fishing_closeup',
        activeFishType: 'dropped_wrench',
        fishDepthFt: 3250,
        selectedFishingTool: 'magnet_basket',
        fishStatus: 'downhole',
        fishingFeedback: 'Permanent Fishing Magnet loaded in 3D cross-section above dropped 24" pipe wrench @ 3,250\'. Click Run or click the 3D tool to capture!'
      }));
    } else if (toolId === 'casing_cutter') {
      audioSynth.playRamActuation();
      setWellboreState((prev) => ({
        ...prev,
        subView: 'terminator3',
        cameraPreset: 'surface_bfw',
        programStep: 14,
        casingCutAt6Ft: true,
        plateWelded: true,
        siteRestored: false,
        tagTestMessage: 'Hydraulic Internal Casing Cutter severed 5-1/2" & 9-5/8" casings 6\' below grade — 00197 plate ready!'
      }));
    } else if (toolId === 'cement_retainer' || toolId === 'dump_bailer') {
      audioSynth.playSuccessChime();
      const toc = computeBottomPlugTopFt(85);
      setWellboreState((prev) => ({
        ...prev,
        subView: 'terminator3',
        cameraPreset: 'hydrocarbon',
        programStep: Math.max(prev.programStep, 4),
        bottomPlugPumpedCf: 85,
        bottomPlugTopFt: toc,
        bottomPlugHardness: 'hard',
        cementErrorMode: 'none',
        tagTestMessage:
          toolId === 'cement_retainer'
            ? `Cast-Iron Cement Retainer set in Terminator 3 & bottom plug spotted to ${toc.toLocaleString()}'!`
            : `Wireline Glass-Disc Dump Bailer deposited a Class G cap to ${toc.toLocaleString()}' atop bridge plug!`
      }));
    } else {
      audioSynth.playSwitchClick();
      setWellboreState((prev) => ({
        ...prev,
        subView: 'terminator3',
        cameraPreset: 'full'
      }));
    }
    if (onSwitchTo3DAR) onSwitchTo3DAR();
  };

  const filteredTools = PA_ENCYCLOPEDIA_ITEMS.filter((it) => it.category === toolCategory);
  const selectedTool =
    PA_ENCYCLOPEDIA_ITEMS.find((it) => it.id === wellboreState.selectedEncyclopediaItem) ||
    PA_ENCYCLOPEDIA_ITEMS[0];

  const hasViolation =
    wellboreState.cementErrorMode !== 'none' ||
    wellboreState.tubingStuckInCement ||
    (wellboreState.bottomPlugTagged && !wellboreState.tagTestPassed);

  const previewToc = computeBottomPlugTopFt(pumpInputCf);
  const previewDisp = computeWaterDisplacement(STATIC_WATER_LEVEL_FT, pumpInputCf);

  return (
    <div className="space-y-3 text-xs">
      {/* LESSON-SCOPED SUB-VIEW HEADER (ZERO UNRELATED TABS) */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#526370]/40">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-[#00B0DA] font-bold uppercase tracking-wider">
            {activeLesson.unitCode}
          </span>
          {!isTraineeLocked && subView === 'terminator3' && !isMod1 && !isMod5 && (
            <button
              onClick={() => {
                audioSynth.playSwitchClick();
                setShowAllControls((v) => !v);
              }}
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1D2731] border border-[#526370]/50 text-[#DDD5C7] hover:text-white"
            >
              {showAllControls ? 'Step-Only Controls' : 'Show All P&A Controls'}
            </button>
          )}
          {!isTraineeLocked && isMod4 && (
            <button
              onClick={() => setSubView(subView === 'emergency_drills' ? 'terminator3' : 'emergency_drills')}
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${
                subView === 'emergency_drills'
                  ? 'bg-[#BB2031] text-white'
                  : 'bg-[#1D2731] text-[#ED4E33] border border-[#ED4E33]/50 hover:bg-[#BB2031]/25'
              }`}
            >
              <ShieldAlert className="w-3 h-3" />
              <span>{subView === 'emergency_drills' ? 'Back to P&A Steps' : 'Emergency Drills (5)'}</span>
            </button>
          )}
        </div>

        {/* Camera Focus Quick-Buttons (Only when viewing cutaway) */}
        {subView === 'terminator3' && (
          <div className="flex items-center gap-1 font-mono text-[10px]">
            <span className="text-[#DDD5C7]/70 mr-1 hidden sm:inline">Focus:</span>
            {(
              [
                ['full', 'Full 6,792\''],
                ['surface_bfw', 'BOFW 1,665\''],
                ['hydrocarbon', 'Perfs 5,510\''],
                ['top_down', 'Look Down Well']
              ] as [WellCameraPreset, string][]
            ).map(([preset, label]) => (
              <button
                key={preset}
                onClick={() => setCameraPreset(preset)}
                className={`px-2 py-1 rounded border transition-colors ${
                  wellboreState.cameraPreset === preset
                    ? 'bg-[#00B0DA]/20 border-[#00B0DA] text-[#00B0DA]'
                    : 'bg-[#1D2731] border-[#526370]/40 text-[#EBF1F5]/75 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* SUB-VIEW 1: TERMINATOR 3 FULL 14-STEP & REACTIVE CEMENTING PHYSICS  */}
      {/* =================================================================== */}
      {subView === 'terminator3' && (
        <div className="space-y-3">
          {/* Header Row: Only show 14-Step Sequencer when on Module 4 (or when Show All is enabled) */}
          {(isMod4 || showAllControls) && (
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                  <span className="text-[#FDB515] font-bold">
                    {TERMINATOR_3_SPECS.wellName} · API {TERMINATOR_3_SPECS.apiNumber}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded font-bold ${
                      currentStepData.calgemWitness === 'SHALL'
                        ? 'bg-[#BB2031]/30 text-[#ED4E33] border border-[#ED4E33]/50'
                        : 'bg-[#3B7EA1]/30 text-[#00B0DA] border border-[#00B0DA]/40'
                    }`}
                  >
                    CalGEM {currentStepData.calgemWitness} WITNESS
                  </span>
                  <span className="text-[#DDD5C7]/80">{currentStepData.citation}</span>
                </div>
                <h4 className="font-serif font-bold text-sm text-white mt-0.5 truncate">
                  Step {currentStepData.step}/14: {currentStepData.title}
                </h4>
                <p className="text-[11px] text-[#EBF1F5]/80 mt-0.5">{currentStepData.explanation}</p>
              </div>

              {isTraineeLocked ? (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#243340] border border-[#526370]/60 text-[11px] font-mono text-[#DDD5C7] shrink-0">
                  <Lock className="w-3.5 h-3.5 text-[#FDB515]" />
                  <span>Step {wellboreState.programStep}/14 · Synced</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => jumpToStep(Math.max(1, wellboreState.programStep - 1))}
                    disabled={wellboreState.programStep <= 1}
                    className="p-1.5 rounded-lg bg-[#243340] hover:bg-[#3B7EA1] disabled:opacity-40 text-white"
                    title="Previous P&A Step"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <select
                    value={wellboreState.programStep}
                    onChange={(e) => jumpToStep(parseInt(e.target.value, 10))}
                    className="bg-[#243340] border border-[#526370]/60 rounded-lg px-2 py-1 text-[11px] font-mono text-white cursor-pointer"
                  >
                    {TERMINATOR_3_PROGRAM_STEPS.map((st) => (
                      <option key={st.step} value={st.step}>
                        {st.shortTitle}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => jumpToStep(Math.min(14, wellboreState.programStep + 1))}
                    disabled={wellboreState.programStep >= 14}
                    className="p-1.5 rounded-lg bg-[#3B7EA1] hover:bg-[#00B0DA] disabled:opacity-40 text-white"
                    title="Next P&A Step"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Module 1 Focused Anatomy Card (No cementing/squeeze clutter yet!) */}
          {isMod1 && !showAllControls && (
            <div className="bg-[#1D2731] p-3 rounded-xl border border-[#526370]/40 grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px] tabular-nums">
              <div className="p-2 rounded-lg bg-[#243340]/70">
                <span className="text-[10px] text-[#DDD5C7] block">SURFACE CASING</span>
                <strong className="text-white">9-5/8&quot; J-55 @ 1,620&apos;</strong>
                <span className="text-[10px] text-[#779A3E] block">Cemented to surface</span>
              </div>
              <div className="p-2 rounded-lg bg-[#243340]/70">
                <span className="text-[10px] text-[#DDD5C7] block">BASE OF FRESH WATER</span>
                <strong className="text-[#00B0DA]">1,665&apos; GL (BOFW)</strong>
                <span className="text-[10px] text-[#FDB515] block">Annulus open 2,696&apos;→1,620&apos;</span>
              </div>
              <div className="p-2 rounded-lg bg-[#243340]/70">
                <span className="text-[10px] text-[#DDD5C7] block">GAS PERFORATIONS</span>
                <strong className="text-[#ED4E33]">5,510&apos;–6,000&apos;</strong>
                <span className="text-[10px] text-[#DDD5C7] block">5-1/2&quot; casing · TD 6,792&apos;</span>
              </div>
            </div>
          )}

          {/* Module 5 Focused Site Restoration & Form OG159 Card */}
          {isMod5 && !showAllControls && (
            <div className="bg-[#1D2731] p-3 rounded-xl border border-[#526370]/40 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-serif font-bold text-sm text-white">
                  Step 14: 6&apos; Cutoff, Tack-Welded &quot;00197&quot; Plate &amp; Site Audit
                </div>
                <p className="text-[11px] text-[#EBF1F5]/75">
                  Sever casings 6 ft below grade, verify welded API plate, compare site restoration photos, and complete Form OG159.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => handleCutoffAndWeld(!wellboreState.casingCutAt6Ft ? false : !wellboreState.siteRestored)}
                  className="px-3 py-1.5 rounded-lg bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-semibold text-xs"
                >
                  {!wellboreState.casingCutAt6Ft
                    ? 'Cut 6\' & Weld 00197'
                    : !wellboreState.siteRestored
                      ? 'Backfill & Restore Field'
                      : 'Show 00197 Plate'}
                </button>
                <button
                  onClick={() => onOpenRestorationModal('compare')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#779A3E] hover:bg-[#688835] text-white font-semibold text-xs"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Site Photos: Right / Multi-Well / Wrong</span>
                </button>
                <button
                  onClick={() => setQaqcModalOpen(true)}
                  className="px-3 py-1.5 rounded-lg bg-[#243340] border border-[#FDB515]/50 text-[#FDB515] font-semibold text-xs hover:bg-[#2E4050]"
                >
                  Form OG159 Checklist
                </button>
              </div>
            </div>
          )}

          {/* LIVE UNDERGROUND PHYSICS TELEMETRY STRIP (Shown only on Cementing & 14-Step Modules) */}
          {(!isMod1 && !isMod5) && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
            <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
              <span className="text-[10px] text-[#DDD5C7] block">WATER DISPLACEMENT</span>
              <span
                className={`text-sm font-bold tabular-nums ${
                  (wellboreState.waterOverflowBbls || 0) > 0 ? 'text-[#ED4E33]' : 'text-[#00B0DA]'
                }`}
              >
                {(wellboreState.waterOverflowBbls || 0) > 0
                  ? `OVERFLOW +${wellboreState.waterOverflowBbls} bbl!`
                  : wellboreState.waterFluidLevelFt === 0
                    ? 'AT SURFACE (0 ft)'
                    : `${wellboreState.waterFluidLevelFt.toLocaleString()} ft GL`}
              </span>
              <span className="text-[9px] text-[#EBF1F5]/65 block">
                {(wellboreState.waterOverflowBbls || 0) > 0
                  ? 'Spilling out surface cellar!'
                  : 'Exact 1:1 hydraulic rise'}
              </span>
            </div>

            <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
              <span className="text-[10px] text-[#DDD5C7] block">BOTTOM PLUG TOC</span>
              <span
                className={`text-sm font-bold tabular-nums ${
                  wellboreState.bottomPlugPumpedCf === 0
                    ? 'text-[#DDD5C7]'
                    : wellboreState.bottomPlugTopFt <= 5410 &&
                        !wellboreState.tubingStuckInCement &&
                        wellboreState.cementErrorMode === 'none'
                      ? 'text-[#779A3E]'
                      : 'text-[#ED4E33]'
                }`}
              >
                {wellboreState.bottomPlugPumpedCf > 0
                  ? `${wellboreState.bottomPlugTopFt.toLocaleString()}' (${wellboreState.bottomPlugPumpedCf} CF)`
                  : 'NOT PUMPED'}
              </span>
              <span className="text-[9px] text-[#EBF1F5]/65 block">
                Target ≤ 5,410&apos; (82–110 CF ideal)
              </span>
            </div>

            <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
              <span className="text-[10px] text-[#DDD5C7] block">WITNESS TAG RESULT</span>
              <span
                className={`text-sm font-bold tabular-nums ${
                  !wellboreState.bottomPlugTagged && !wellboreState.bfwTagged
                    ? 'text-[#FDB515]'
                    : wellboreState.tagTestPassed
                      ? 'text-[#779A3E]'
                      : 'text-[#ED4E33]'
                }`}
              >
                {wellboreState.bottomPlugTagged || wellboreState.bfwTagged
                  ? `${wellboreState.tagWeightLbs.toLocaleString()} lb (${
                      wellboreState.tagTestPassed ? 'PASS' : 'FAIL!'
                    })`
                  : 'PENDING TAG'}
              </span>
              <span className="text-[9px] text-[#EBF1F5]/65 block">PPT Min: ≥ 3,000 lb string wt</span>
            </div>

            <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
              <span className="text-[10px] text-[#DDD5C7] block">COMPLIANCE STATUS</span>
              {hasViolation ? (
                <span className="text-xs font-bold text-[#ED4E33] flex items-center gap-1 mt-0.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {wellboreState.cementErrorMode === 'fish_bridged'
                      ? 'BRIDGED ON FISH!'
                      : wellboreState.cementErrorMode === 'water_channel'
                        ? 'WATER CHANNELED'
                        : wellboreState.cementErrorMode === 'tubing_stuck' || wellboreState.tubingStuckInCement
                          ? 'TUBING STUCK!'
                          : wellboreState.cementErrorMode === 'overfilled'
                            ? 'OVER-FILLED!'
                            : wellboreState.cementErrorMode === 'formation_frac'
                              ? 'FORMATION FRAC!'
                              : 'UNDERFILLED / FAIL'}
                  </span>
                </span>
              ) : (
                <span className="text-xs font-bold text-[#779A3E] flex items-center gap-1 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{wellboreState.siteRestored ? 'OG159 RESTORED' : 'CALGEM COMPLIANT'}</span>
                </span>
              )}
              <span className="text-[9px] text-[#EBF1F5]/65 block">
                {wellboreState.backsideReturns ? '50\' Backside Returns OK' : 'BOFW @ 1,665\' Protected'}
              </span>
            </div>
          </div>
          )}

          {/* REACTIVE CEMENT PUMPING + PPT PLUG TAGGING + BOFW SQUEEZE CONTROLS (Step-Scoped!) */}
          {(showPumpBox || showTagBox || (showSqueezeCapBox && !isMod5)) && (
          <div className={`grid grid-cols-1 gap-2.5 ${
            [showPumpBox, showTagBox, showSqueezeCapBox && !isMod5].filter(Boolean).length === 1
              ? 'lg:grid-cols-1'
              : [showPumpBox, showTagBox, showSqueezeCapBox && !isMod5].filter(Boolean).length === 2
                ? 'lg:grid-cols-2'
                : 'lg:grid-cols-3'
          }`}>
            {/* Box 1: Exact Volume Cement Pump (10..400 CF — real underfill, ideal, & overfill/overflow physics!) */}
            {showPumpBox && (
            <div className="bg-[#1D2731] p-3 rounded-xl border border-[#526370]/40 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-[#00B0DA] flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5" />
                  <span>EXACT CEMENT VOLUME</span>
                </span>
                <label className="flex items-center gap-1.5 text-[10px] font-mono cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wellboreState.useSpacerAndBalance}
                    onChange={(e) => {
                      audioSynth.playSwitchClick();
                      setWellboreState((prev) => ({
                        ...prev,
                        useSpacerAndBalance: e.target.checked
                      }));
                    }}
                    className="accent-[#779A3E]"
                  />
                  <span className={wellboreState.useSpacerAndBalance ? 'text-[#779A3E]' : 'text-[#ED4E33] font-bold'}>
                    {wellboreState.useSpacerAndBalance ? 'Spacer: ON' : 'NO SPACER!'}
                  </span>
                </label>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="10"
                  max="400"
                  step="2"
                  value={pumpInputCf}
                  onChange={(e) => setPumpInputCf(parseInt(e.target.value, 10))}
                  className="flex-1 accent-[#00B0DA] cursor-pointer"
                />
                <span className="font-mono text-[11px] font-bold text-white w-28 text-right tabular-nums">
                  {pumpInputCf} CF → {previewToc.toLocaleString()}&apos;
                </span>
              </div>

              <div className="text-[10px] font-mono text-[#DDD5C7] flex justify-between">
                <span>Water → {previewDisp.newWaterLevelFt.toLocaleString()}&apos; GL</span>
                {previewDisp.overflowBbls > 0 ? (
                  <span className="text-[#ED4E33] font-bold">SPILL +{previewDisp.overflowBbls} bbl!</span>
                ) : previewToc > 5510 ? (
                  <span className="text-[#ED4E33] font-bold">PERFS EXPOSED!</span>
                ) : (
                  <span className="text-[#779A3E]">0.1336 cf/ft exact</span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <button
                  onClick={() => handlePumpBottomCement()}
                  className="flex-1 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-semibold py-1.5 px-2.5 rounded-lg text-[11px] flex items-center justify-center gap-1"
                >
                  <Play className="w-3 h-3" />
                  <span>Pump {pumpInputCf} CF</span>
                </button>
                <button
                  onClick={() => {
                    setPumpInputCf(42);
                    handlePumpBottomCement(42, false);
                  }}
                  className="bg-[#BB2031]/25 hover:bg-[#BB2031]/40 border border-[#ED4E33]/50 text-[#ED4E33] font-mono py-1.5 px-2 rounded-lg text-[10px]"
                  title="Under-fill without spacer: exposes 5,510' gas perfs & creates soft channeled plug"
                >
                  Underfill
                </button>
                <button
                  onClick={() => {
                    setPumpInputCf(260);
                    handlePumpBottomCement(260, true);
                  }}
                  className="bg-[#FDB515]/20 hover:bg-[#FDB515]/35 border border-[#FDB515]/60 text-[#FDB515] font-mono py-1.5 px-2 rounded-lg text-[10px]"
                  title="Over-fill: cements tubing in hole & overflows water at surface cellar"
                >
                  Overfill!
                </button>
                <button
                  onClick={() => handlePumpBottomCement(84, true, true)}
                  className="bg-[#BB2031]/30 hover:bg-[#BB2031]/50 border border-[#ED4E33] text-white font-mono py-1.5 px-2 rounded-lg text-[10px]"
                  title="Simulate pumping cement over an unretrieved fish — cement bridges on top of the fish and leaves gas perfs unsealed!"
                >
                  Pump Over Fish!
                </button>
              </div>
            </div>
            )}

            {/* Box 2: PPT / CalGEM Witnessed Plug Tagging Simulator (Step 3, Step 6, Step 11 + Adjustable Weight) */}
            {showTagBox && (
            <div className="bg-[#1D2731] p-3 rounded-xl border border-[#526370]/40 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-[#FDB515] flex items-center gap-1.5">
                  <ArrowDownToLine className="w-3.5 h-3.5" />
                  <span>PPT PLUG TAGGING (14 CCR § 1723)</span>
                </span>
                <span
                  className={`font-mono text-[10px] font-bold tabular-nums ${
                    (wellboreState.appliedTagWeightLbs || 3400) >= 3000 ? 'text-[#779A3E]' : 'text-[#ED4E33]'
                  }`}
                >
                  {(wellboreState.appliedTagWeightLbs || 3400).toLocaleString()} lb
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1 font-mono text-[10px]">
                {(
                  [
                    ['fill_6024', 'Fill 6,024\''],
                    ['bottom_5410', 'Bot ≤5,410\''],
                    ['bfw_1615', 'BOFW ≤1,615\'']
                  ] as [TagTargetId, string][]
                ).map(([tid, label]) => (
                  <button
                    key={tid}
                    onClick={() => {
                      audioSynth.playSwitchClick();
                      setWellboreState((prev) => ({ ...prev, activeTagTarget: tid }));
                    }}
                    className={`py-1 px-1.5 rounded border text-center transition-colors ${
                      (wellboreState.activeTagTarget || 'bottom_5410') === tid
                        ? 'bg-[#FDB515] text-slate-900 border-[#FDB515] font-bold'
                        : 'bg-[#243340] text-[#EBF1F5]/80 border-[#526370]/50 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 font-mono text-[10px]">
                <span className="text-[#DDD5C7] shrink-0">Tag Wt:</span>
                <input
                  type="range"
                  min="1000"
                  max="5000"
                  step="200"
                  value={wellboreState.appliedTagWeightLbs || 3400}
                  onChange={(e) =>
                    setWellboreState((prev) => ({
                      ...prev,
                      appliedTagWeightLbs: parseInt(e.target.value, 10)
                    }))
                  }
                  className="flex-1 accent-[#FDB515] cursor-pointer"
                />
                <span className="text-[#DDD5C7]/80 shrink-0">Min 3,000</span>
              </div>

              <button
                onClick={handleExecutePptTag}
                className="w-full bg-[#FDB515] hover:bg-[#e5a312] text-slate-900 font-bold py-1.5 px-2.5 rounded-lg text-[11px] flex items-center justify-center gap-1.5"
              >
                <ArrowDownToLine className="w-3.5 h-3.5" />
                <span>
                  Witness Tag ({(wellboreState.appliedTagWeightLbs || 3400).toLocaleString()} lb)
                </span>
              </button>
            </div>
            )}

            {/* Box 3: BOFW 1,715' Squeeze + Surface 50' Backside + 6' Cutoff & Restore */}
            {showSqueezeCapBox && !isMod5 && (
            <div className="bg-[#1D2731] p-3 rounded-xl border border-[#526370]/40 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-[#779A3E] flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#FDB515]" />
                  <span>BOFW SQUEEZE &amp; 6&apos; CAP</span>
                </span>
                <span
                  className={`font-mono text-[10px] font-bold tabular-nums ${
                    wellboreState.squeezePressurePsi > TERMINATOR_3_SPECS.fracPressurePsi
                      ? 'text-[#ED4E33]'
                      : 'text-[#779A3E]'
                  }`}
                >
                  {wellboreState.squeezePressurePsi} psi{' '}
                  {wellboreState.squeezePressurePsi > TERMINATOR_3_SPECS.fracPressurePsi ? '(FRAC!)' : '(SAFE)'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-[#DDD5C7] shrink-0">Sqz PSI:</span>
                <input
                  type="range"
                  min="800"
                  max="2400"
                  step="50"
                  value={wellboreState.squeezePressurePsi || 1150}
                  onChange={(e) =>
                    setWellboreState((prev) => ({
                      ...prev,
                      squeezePressurePsi: parseInt(e.target.value, 10)
                    }))
                  }
                  className="flex-1 accent-[#FDB515] cursor-pointer"
                />
                <span className="text-[10px] font-mono text-[#DDD5C7]/80 shrink-0">Max 1,850</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                <button
                  onClick={handleShootAndSqueezeBfw}
                  className="bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-semibold py-1.5 px-1.5 rounded-lg text-[10px]"
                >
                  1,715&apos; Perf+Sqz
                </button>
                <button
                  onClick={handleSurfaceBacksidePlug}
                  className="bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-semibold py-1.5 px-1.5 rounded-lg text-[10px]"
                >
                  50&apos; Surf Plug
                </button>
                <button
                  onClick={() => handleCutoffAndWeld(!wellboreState.casingCutAt6Ft ? false : !wellboreState.siteRestored)}
                  className="bg-[#779A3E] hover:bg-[#688835] text-white font-bold py-1.5 px-1.5 rounded-lg text-[10px]"
                >
                  {!wellboreState.casingCutAt6Ft
                    ? 'Cut 6\' + 00197'
                    : !wellboreState.siteRestored
                      ? 'Restore Field'
                      : 'Show 00197'}
                </button>
              </div>
            </div>
            )}
          </div>
          )}

          {/* Live Tag & Physics Diagnostic Banner */}
          {wellboreState.tagTestMessage && (
            <div
              className={`px-3 py-2 rounded-xl border font-mono text-[11px] flex items-center gap-2 ${
                hasViolation
                  ? 'bg-[#BB2031]/20 border-[#ED4E33] text-white'
                  : wellboreState.tagTestPassed
                    ? 'bg-[#779A3E]/20 border-[#779A3E] text-white'
                    : 'bg-[#1D2731] border-[#3B7EA1] text-[#EBF1F5]'
              }`}
            >
              {hasViolation ? (
                <AlertTriangle className="w-4 h-4 text-[#ED4E33] shrink-0" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-[#779A3E] shrink-0" />
              )}
              <span>{wellboreState.tagTestMessage}</span>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-VIEW 2: FISHING LAB ("ANYTHING CAN BE A FISH") + 3D CROSS-SECT  */}
      {/* =================================================================== */}
      {subView === 'fishing' && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
            <div>
              <h4 className="font-serif font-bold text-sm text-white">
                Downhole Fishing Operations — &quot;Anything Unwanted in the Wellbore Is a Fish&quot;
              </h4>
              <p className="text-[11px] text-[#EBF1F5]/80">
                Drop a stuck object or tool into Terminator 3, select the matching fishing assembly, and inspect the 3D cross-section cutaway!
              </p>
            </div>
            <div className="flex items-center gap-2">
              {onSwitchTo3DAR && (
                <button
                  onClick={handleOpen3DFishingCrossSection}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00B0DA] hover:bg-[#00c4f2] text-slate-900 font-bold text-[11px] shadow-md"
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>3D Cross-Section Fishing View</span>
                </button>
              )}
              <button
                onClick={() => onOpenRestorationModal('field_ref')}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#243340] border border-[#FDB515]/40 text-[#FDB515] text-[11px] font-medium"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Tools Photo Gallery</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            {/* Step 1: Select Fish to Drop */}
            <div className="md:col-span-5 bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40 space-y-1.5">
              <span className="text-[10px] font-mono text-[#FDB515] uppercase font-bold block">
                1. Choose What Is Stuck Downhole (&quot;The Fish&quot;)
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {FISH_CATALOG.map((fish) => (
                  <button
                    key={fish.id}
                    onClick={() => handleDropFish(fish.id)}
                    className={`text-left p-2 rounded-lg border transition-colors ${
                      wellboreState.activeFishType === fish.id
                        ? 'bg-[#3B7EA1]/30 border-[#00B0DA] text-white'
                        : 'bg-[#243340] border-[#526370]/40 text-[#EBF1F5]/80 hover:border-[#00B0DA]/60'
                    }`}
                  >
                    <div className="text-[11px] font-bold leading-tight">{fish.nickname}</div>
                    <div className="text-[9px] font-mono text-[#00B0DA] mt-0.5">@ {fish.depthFt.toLocaleString()}&apos;</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Choose Fishing Tool & Run */}
            <div className="md:col-span-7 bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40 space-y-2">
              <span className="text-[10px] font-mono text-[#00B0DA] uppercase font-bold block">
                2. Select Fishing Tool &amp; Run on Workstring
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                {FISHING_TOOL_CATALOG.map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => {
                      audioSynth.playSwitchClick();
                      setWellboreState((prev) => ({
                        ...prev,
                        selectedFishingTool: tool.id as FishingToolId,
                        fishStatus: prev.activeFishType !== 'none' ? 'downhole' : 'none'
                      }));
                    }}
                    className={`p-2 rounded-lg border text-center transition-colors ${
                      wellboreState.selectedFishingTool === tool.id
                        ? 'bg-[#FDB515] text-slate-900 border-[#FDB515] font-bold'
                        : 'bg-[#243340] text-[#EBF1F5]/85 border-[#526370]/40 hover:border-[#FDB515]/60'
                    }`}
                  >
                    <div className="text-[10px] leading-tight font-semibold">{tool.name.split(' ')[0]} {tool.name.split(' ')[1]}</div>
                    <div className="text-[9px] opacity-80 mt-0.5">{tool.mechanism}</div>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <button
                  onClick={() => {
                    audioSynth.playRamActuation();
                    const fishId = wellboreState.activeFishType === 'none' ? 'dropped_wrench' : wellboreState.activeFishType;
                    const spec = FISH_CATALOG.find((f) => f.id === fishId) || FISH_CATALOG[0];
                    setWellboreState((prev) => ({
                      ...prev,
                      activeFishType: fishId,
                      fishDepthFt: spec.depthFt,
                      fishingToolDepthFt: spec.depthFt,
                      fishStatus: 'running',
                      fishingFeedback: `Step 2: Lowered ${prev.selectedFishingTool} downhole on line to ${spec.depthFt.toLocaleString()}' — now click Latch/Engage!`
                    }));
                  }}
                  className="bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-bold py-2 px-2.5 rounded-lg text-[11px] flex items-center gap-1"
                >
                  <ArrowDownToLine className="w-3.5 h-3.5" />
                  <span>2. Lower Line</span>
                </button>

                <button
                  onClick={() => {
                    const fishId = wellboreState.activeFishType === 'none' ? 'dropped_wrench' : wellboreState.activeFishType;
                    const res = evaluateFishingAttempt(fishId, wellboreState.selectedFishingTool);
                    if (res.success) audioSynth.playValveClunk();
                    else audioSynth.playWarningBeep();
                    setWellboreState((prev) => ({
                      ...prev,
                      activeFishType: fishId,
                      fishingToolDepthFt: prev.fishDepthFt,
                      fishStatus: res.success ? 'engaged' : 'missed',
                      fishingFeedback: res.success
                        ? `Step 3 LATCHED! ${res.title} — click "4. Pull Out" to retrieve fish to surface.`
                        : `${res.title}: ${res.explanation}`
                    }));
                  }}
                  className="bg-[#FDB515] hover:bg-[#e5a312] text-slate-900 font-bold py-2 px-2.5 rounded-lg text-[11px] flex items-center gap-1"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>3. Latch Fish</span>
                </button>

                <button
                  onClick={() => {
                    if (wellboreState.fishStatus === 'engaged') {
                      audioSynth.playSuccessChime();
                      setWellboreState((prev) => ({
                        ...prev,
                        fishingToolDepthFt: 0,
                        fishStatus: 'retrieved',
                        cementErrorMode: prev.cementErrorMode === 'fish_bridged' ? 'none' : prev.cementErrorMode,
                        fishingFeedback: 'Step 4 COMPLETE: Pulled fish out of hole to surface! Wellbore clear for cementing.'
                      }));
                    } else {
                      handleRunFishingTool(false);
                    }
                  }}
                  disabled={wellboreState.activeFishType === 'none'}
                  className="flex-1 bg-[#779A3E] hover:bg-[#688835] disabled:opacity-40 text-white font-bold py-2 px-2.5 rounded-lg text-[11px] flex items-center justify-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>4. Pull Out (POOH)</span>
                </button>

                {onSwitchTo3DAR && (
                  <button
                    onClick={handleOpen3DFishingCrossSection}
                    className="bg-[#243340] hover:bg-[#00B0DA] hover:text-slate-900 text-[#00B0DA] border border-[#00B0DA]/50 font-bold py-2 px-2.5 rounded-lg text-[11px] flex items-center gap-1"
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>3D View</span>
                  </button>
                )}

                <button
                  onClick={() => {
                    audioSynth.playSwitchClick();
                    setWellboreState((prev) => ({
                      ...prev,
                      fishingToolDepthFt: 0,
                      fishStatus: prev.activeFishType === 'none' ? 'none' : 'downhole',
                      fishingFeedback: 'Workstring tripped back to surface. Select a tool and lower downhole.'
                    }));
                  }}
                  className="p-2 rounded-lg bg-[#243340] hover:bg-[#3B7EA1] text-[#EBF1F5]"
                  title="Reset Fishing Run"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Live Fishing Feedback Banner */}
          {wellboreState.fishingFeedback && (
            <div
              className={`p-2.5 rounded-xl border flex items-start gap-2 text-[11px] ${
                wellboreState.fishStatus === 'retrieved'
                  ? 'bg-[#779A3E]/20 border-[#779A3E] text-white'
                  : wellboreState.fishStatus === 'missed'
                    ? 'bg-[#BB2031]/25 border-[#ED4E33] text-white'
                    : 'bg-[#1D2731] border-[#3B7EA1] text-[#EBF1F5]'
              }`}
            >
              {wellboreState.fishStatus === 'retrieved' ? (
                <CheckCircle2 className="w-4 h-4 text-[#779A3E] shrink-0 mt-0.5" />
              ) : wellboreState.fishStatus === 'missed' ? (
                <AlertTriangle className="w-4 h-4 text-[#ED4E33] shrink-0 mt-0.5" />
              ) : (
                <Anchor className="w-4 h-4 text-[#00B0DA] shrink-0 mt-0.5" />
              )}
              <span>{wellboreState.fishingFeedback}</span>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-VIEW 3: INTERACTIVE 3D TOOLS, MACHINERY & WELL TYPES WORKSHOP   */}
      {/* =================================================================== */}
      {subView === 'tools_encyclopedia' && (
        <div className="space-y-2.5">
          {/* Category Filter + 3D Interactive & Deploy Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {(
                [
                  ['downhole_tools', 'Downhole P&A Tools (6)'],
                  ['surface_machinery', 'Surface Machinery (3)'],
                  ['well_types', 'Well Types (4)']
                ] as const
              ).map(([cat, label]) => (
                <button
                  key={cat}
                  onClick={() => {
                    audioSynth.playSwitchClick();
                    setToolCategory(cat);
                    const first = PA_ENCYCLOPEDIA_ITEMS.find((i) => i.category === cat);
                    if (first) {
                      setWellboreState((prev) => ({
                        ...prev,
                        selectedEncyclopediaItem: first.id,
                        encyclopediaActionActive: false
                      }));
                    }
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                    toolCategory === cat
                      ? 'bg-[#3B7EA1] text-white'
                      : 'bg-[#1D2731] text-[#EBF1F5]/75 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => {
                  audioSynth.playSwitchClick();
                  setShowPhotoOverlay((p) => !p);
                }}
                className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-[#1D2731] border border-[#00B0DA]/50 text-[#00B0DA] text-[11px] font-semibold"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{showPhotoOverlay ? 'Hide Photo' : 'Show Photo'}</span>
              </button>

              {onSwitchTo3DAR && (
                <button
                  onClick={() => {
                    if (selectedTool.id === 'perforating_gun') audioSynth.playPerfBlast();
                    else audioSynth.playRamActuation();
                    setWellboreState((prev) => ({
                      ...prev,
                      subView: 'tools_encyclopedia',
                      cameraPreset: 'tool_closeup',
                      encyclopediaActionActive: true
                    }));
                    onSwitchTo3DAR();
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#00B0DA] hover:bg-[#00c4f2] text-slate-900 font-bold text-[11px] shadow-md"
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>Operate in 3D</span>
                </button>
              )}

              <button
                onClick={() => handleDeployToolInTerminator3(selectedTool.id)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FDB515] hover:bg-[#e5a312] text-slate-900 font-bold text-[11px] shadow-md"
                title="Run this tool directly inside the Terminator 3 3D wellbore!"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Use in Terminator 3</span>
              </button>

              <button
                onClick={() => {
                  const nextActive = !wellboreState.encyclopediaActionActive;
                  if (nextActive) {
                    if (selectedTool.id === 'perforating_gun') audioSynth.playPerfBlast();
                    else audioSynth.playRamActuation();
                  } else {
                    audioSynth.playSwitchClick();
                  }
                  setWellboreState((prev) => ({
                    ...prev,
                    encyclopediaActionActive: nextActive
                  }));
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-md transition-all ${
                  wellboreState.encyclopediaActionActive
                    ? 'bg-[#ED4E33] text-white'
                    : 'bg-[#779A3E] hover:bg-[#688835] text-white'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>
                  {wellboreState.encyclopediaActionActive
                    ? 'Reset Tool'
                    : selectedTool.actionLabel}
                </span>
              </button>
            </div>
          </div>

          {/* Item Selector Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-1.5">
            {filteredTools.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  audioSynth.playSwitchClick();
                  setWellboreState((prev) => ({
                    ...prev,
                    selectedEncyclopediaItem: item.id,
                    encyclopediaActionActive: false
                  }));
                }}
                className={`text-left p-2 rounded-lg border transition-colors ${
                  selectedTool.id === item.id
                    ? 'bg-[#00B0DA]/20 border-[#00B0DA] text-white'
                    : 'bg-[#1D2731] border-[#526370]/40 text-[#EBF1F5]/80 hover:border-[#00B0DA]/50'
                }`}
              >
                <div className="text-[11px] font-bold leading-tight line-clamp-2">{item.name}</div>
                <div className="text-[9px] font-mono text-[#FDB515] mt-0.5">{item.shortTag}</div>
              </button>
            ))}
          </div>

          {/* Selected Tool / Machine / Well Type Details + Real Field Photo */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-[#1D2731] p-3 rounded-xl border border-[#526370]/40">
            <div className={showPhotoOverlay ? 'md:col-span-8 space-y-1.5' : 'md:col-span-12 space-y-1.5'}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-serif font-bold text-sm text-white">{selectedTool.name}</h4>
                <span className="text-[10px] font-mono text-[#FDB515]">{selectedTool.regulatoryRef}</span>
              </div>
              <p className="text-[11px] text-[#EBF1F5]/90">
                <strong className="text-[#00B0DA]">What It Does:</strong> {selectedTool.whatItDoes}
              </p>
              <p className="text-[11px] text-[#EBF1F5]/80">
                <strong className="text-[#779A3E]">How It&apos;s Used in P&amp;A:</strong> {selectedTool.howItsUsed}
              </p>
              <div
                className={`mt-1.5 px-2.5 py-1.5 rounded-lg font-mono text-[10px] flex items-center gap-1.5 ${
                  wellboreState.encyclopediaActionActive
                    ? 'bg-[#779A3E]/25 border border-[#779A3E] text-[#EBF1F5]'
                    : 'bg-[#243340] border border-[#526370]/50 text-[#00B0DA]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#779A3E]" />
                <span>
                  {wellboreState.encyclopediaActionActive
                    ? selectedTool.activeTelemetry
                    : selectedTool.idleTelemetry}
                </span>
              </div>
            </div>

            {showPhotoOverlay && (
              <div className="md:col-span-4 rounded-lg overflow-hidden border border-[#526370]/50 bg-black flex flex-col">
                <img
                  src={selectedTool.photoUrl}
                  alt={selectedTool.photoCaption}
                  referrerPolicy="no-referrer"
                  className="w-full h-28 object-cover"
                />
                <span className="text-[9px] font-mono text-[#DDD5C7] p-1.5 bg-[#243340]">
                  {selectedTool.photoCaption}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-VIEW 4: HANDS-ON EMERGENCY & MUSCLE-MEMORY RIG CONSOLE          */}
      {/* =================================================================== */}
      {subView === 'emergency_drills' && (
        <TactileEmergencyConsole compact onSwitchTo3DAR={onSwitchTo3DAR} />
      )}
    </div>
  );
};
