/**
 * PhotorealisticWellCutaway.tsx — Photorealistic Interactive Underground Cutaway,
 * Live Excel-Style Cementing Calculator, Photorealistic Fishing Lab,
 * Photorealistic Tools/Machinery/Well Types Stage & Embedded Official Diagrams/PPTs.
 *
 * Includes full User Zoom (50%–250%), Directional Pan/Scroll (← → ↑ ↓),
 * native horizontal/vertical scrollbars, and collapsible calculator panel.
 */

import React, { useState, useRef, useEffect } from 'react';
import { useLesson } from '../context/LessonContext';
import {
  WELL_ABD_IMAGES,
  WELL_ABD_DOCUMENTS,
  TERMINATOR_3_SPECS,
  TERMINATOR_3_EXCEL_PRESETS,
  PA_ENCYCLOPEDIA_ITEMS,
  FISH_CATALOG,
  FISHING_TOOL_CATALOG,
  SITE_RESTORATION_DATA,
  STATIC_WATER_LEVEL_FT,
  CementCalcPreset,
  computeBottomPlugTopFt,
  computeBfwPlugTopFt,
  computeWaterDisplacement,
  computeFishBridgedOutcome,
  evaluatePlugTag,
  evaluateFishingAttempt
} from '../data/wellAbandonmentData';
import { audioSynth } from '../utils/audioSynth';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Calculator,
  Play,
  AlertTriangle,
  CheckCircle2,
  Droplets,
  Flame,
  FileText,
  Layers,
  Image as ImageIcon,
  Wrench,
  Anchor,
  Maximize2,
  Minimize2,
  Zap,
  ShieldCheck,
  Box,
  ArrowDownToLine,
  ShieldAlert,
  Camera,
  Eye,
  Lock,
  Video
} from 'lucide-react';
import { TagTargetId } from '../types/cartt';
import { TactileEmergencyConsole } from './TactileEmergencyConsole';
import { INITIAL_EMERGENCY_STATE } from '../data/wellEmergencyData';

interface Props {
  uiMinimized: boolean;
  onToggleUiMinimized: () => void;
  onSwitchTo3DAR: () => void;
  onEnterLivePhoneAR?: () => void;
}

/** Map Terminator 3 real depth (0 ft .. 6,792 ft) to percentage Y inside the cutaway steel casing */
function depthToPct(depthFt: number): number {
  const clamped = Math.max(0, Math.min(6792, depthFt));
  // Cutaway image top of casing (surface cellar) is ~24.5%, TD bottom is ~89.5%
  // Piece-wise mapping matches the generated rock strata layers visually!
  if (clamped <= 1665) {
    // 0' -> 24.5%, 1665' BOFW -> 47.0%
    return 24.5 + (clamped / 1665) * (47.0 - 24.5);
  }
  if (clamped <= 2936) {
    // 1665' -> 47.0%, 2936' Kione -> 58.0%
    return 47.0 + ((clamped - 1665) / (2936 - 1665)) * (58.0 - 47.0);
  }
  if (clamped <= 6024) {
    // 2936' -> 58.0%, 6024' Fill -> 82.5%
    return 58.0 + ((clamped - 2936) / (6024 - 2936)) * (82.5 - 58.0);
  }
  // 6024' -> 82.5%, 6792' TD -> 89.5%
  return 82.5 + ((clamped - 6024) / (6792 - 6024)) * (89.5 - 82.5);
}

export const PhotorealisticWellCutaway: React.FC<Props> = ({
  uiMinimized,
  onToggleUiMinimized,
  onSwitchTo3DAR,
  onEnterLivePhoneAR
}) => {
  const {
    isTraineeLocked,
    wellboreState,
    setWellboreState,
    setActiveHotspot,
    activeLesson,
    activeStepIndex,
    captureFieldPhoto,
    setQaqcModalOpen
  } = useLesson();

  // Viewport Zoom & Scroll Controls
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [zoomPct, setZoomPct] = useState<number>(100);
  const [useAltCutaway, setUseAltCutaway] = useState<boolean>(false);
  const [showTopDownLook, setShowTopDownLook] = useState<boolean>(false);
  const [photoSavedToast, setPhotoSavedToast] = useState<boolean>(false);
  // Only open the Excel Calculator automatically on Module 2 (Cementing Math Lab)
  const [showCalcDrawer, setShowCalcDrawer] = useState<boolean>(
    activeLesson.id === 'lesson_mod2_cement_calc_lab'
  );
  const [showDocsOverlay, setShowDocsOverlay] = useState<boolean>(false);
  const [activeDocId, setActiveDocId] = useState<string>(WELL_ABD_DOCUMENTS[0].id);

  // Progressive disclosure: sync visible stage view cleanly to the active Well ABD lesson & slide
  // For trainees, keep trainer-synced wellboreState.subView authoritative instead of resetting it locally.
  useEffect(() => {
    setShowTopDownLook(false);
    setUseAltCutaway(false);

    if (activeLesson.id === 'lesson_mod1_well_abd_intro') {
      setShowCalcDrawer(false);
      if (activeStepIndex === 1) {
        setShowDocsOverlay(true);
        setActiveDocId(WELL_ABD_DOCUMENTS[0].id);
        if (!isTraineeLocked) setWellboreState((prev) => ({ ...prev, subView: 'terminator3' }));
      } else if (activeStepIndex === 2) {
        setShowDocsOverlay(false);
        if (!isTraineeLocked) setWellboreState((prev) => ({ ...prev, subView: 'tools_encyclopedia' }));
      } else {
        setShowDocsOverlay(false);
        if (!isTraineeLocked) setWellboreState((prev) => ({ ...prev, subView: 'terminator3' }));
      }
    } else if (activeLesson.id === 'lesson_mod2_cement_calc_lab') {
      setShowDocsOverlay(false);
      setShowCalcDrawer(true);
      if (!isTraineeLocked) setWellboreState((prev) => ({ ...prev, subView: 'terminator3' }));
    } else if (activeLesson.id === 'lesson_mod3_tools_fishing_lab') {
      setShowDocsOverlay(false);
      setShowCalcDrawer(false);
      if (!isTraineeLocked) {
        if (activeStepIndex === 2) {
          setWellboreState((prev) => ({ ...prev, subView: 'fishing' }));
        } else {
          setWellboreState((prev) => ({ ...prev, subView: 'tools_encyclopedia' }));
        }
      }
    } else if (activeLesson.id === 'lesson_mod4_terminator3_14step') {
      setShowDocsOverlay(false);
      setShowCalcDrawer(false);
      if (!isTraineeLocked) setWellboreState((prev) => ({ ...prev, subView: 'terminator3' }));
    } else if (activeLesson.id === 'lesson_mod5_site_restoration') {
      setShowDocsOverlay(false);
      setShowCalcDrawer(false);
      if (!isTraineeLocked) {
        setWellboreState((prev) => ({
          ...prev,
          subView: 'terminator3',
          programStep: 14,
          casingCutAt6Ft: true,
          plateWelded: true
        }));
      }
    }
  }, [activeLesson.id, activeStepIndex, isTraineeLocked]);

  // Live Excel-Style Cementing Calculator State
  const [activePresetId, setActivePresetId] = useState<CementCalcPreset['id']>('bottom_plug');
  const activePreset =
    TERMINATOR_3_EXCEL_PRESETS.find((p) => p.id === activePresetId) || TERMINATOR_3_EXCEL_PRESETS[0];

  const [sacks, setSacks] = useState<number>(activePreset.defaultSacks);
  const [yieldCfPerSk, setYieldCfPerSk] = useState<number>(activePreset.defaultYieldCfPerSk);
  const [excessPct, setExcessPct] = useState<number>(activePreset.defaultExcessPct);

  const selectPreset = (preset: CementCalcPreset) => {
    audioSynth.playSwitchClick();
    setActivePresetId(preset.id);
    setSacks(preset.defaultSacks);
    setYieldCfPerSk(preset.defaultYieldCfPerSk);
    setExcessPct(preset.defaultExcessPct);
  };

  // Real-Time Spreadsheet Math (Matches Terminator 3 P&A Program Page 2)
  const rawSlurryCf = sacks * yieldCfPerSk;
  const totalSlurryCf = Number((rawSlurryCf * (1 + excessPct / 100)).toFixed(1));
  const netFillCf = Math.max(0, totalSlurryCf - activePreset.shoeSubtractCf);
  const slurryBbls = Number((totalSlurryCf / 5.6146).toFixed(1));
  const linearFillFt = Math.round(netFillCf / activePreset.capacityCfPerFt);
  const calculatedTocFt = Math.max(0, activePreset.bottomDepthFt - linearFillFt);
  const waterDisplacedBbls = slurryBbls;
  const waterRiseFt = Math.round(totalSlurryCf / TERMINATOR_3_SPECS.productionCasing.capacityCfPerFt);

  const isCalcOverfill = activePreset.id === 'bottom_plug' && totalSlurryCf >= 150;
  const calcMeetsTarget =
    activePreset.id === 'orig_prod_csg'
      ? Math.abs(calculatedTocFt - 2696) <= 120
      : calculatedTocFt <= activePreset.targetTocFt && !isCalcOverfill;

  // Pump calculated Excel spreadsheet volume directly into the photorealistic underground cutaway!
  const handlePumpFromCalculator = () => {
    audioSynth.playRamActuation();
    const isChanneled = !wellboreState.useSpacerAndBalance;
    const fracTriggered = wellboreState.squeezePressurePsi > TERMINATOR_3_SPECS.fracPressurePsi;

    if (activePreset.id === 'bottom_plug') {
      const fishBridge = computeFishBridgedOutcome(totalSlurryCf, wellboreState);
      if (fishBridge.isFishBlocking) {
        audioSynth.playWarningBeep();
        const disp = computeWaterDisplacement(STATIC_WATER_LEVEL_FT, totalSlurryCf);
        setWellboreState((prev) => ({
          ...prev,
          subView: 'terminator3',
          programStep: Math.max(prev.programStep, 4),
          bottomPlugPumpedCf: Math.round(totalSlurryCf),
          bottomPlugTopFt: fishBridge.bridgedTocFt,
          bottomPlugHardness: 'contaminated',
          bottomPlugTagged: false,
          tubingDepthFt: Math.max(200, fishBridge.bridgedTocFt - 70),
          tubingStuckInCement: false,
          waterFluidLevelFt: disp.newWaterLevelFt,
          waterOverflowBbls: disp.overflowBbls,
          fluidLevelPercent: Math.round(((6792 - disp.newWaterLevelFt) / 6792) * 100),
          cementErrorMode: 'fish_bridged',
          activeTagTarget: 'bottom_5410',
          tagTestPassed: false,
          tagTestMessage: `FISH BRIDGED FAILURE: Cement bridged on top of unretrieved ${fishBridge.fishName} at ${wellboreState.fishDepthFt.toLocaleString()}' (false TOC ${fishBridge.bridgedTocFt.toLocaleString()}') — 5,510'–6,000' gas perfs remain UNSEALED!`,
          lastPumpEventTs: Date.now()
        }));
        return;
      }

      const toc = computeBottomPlugTopFt(totalSlurryCf);
      const isUnderfilled = toc > 5410;
      const isOverfilled = totalSlurryCf >= 150;
      const tubingStuck = totalSlurryCf >= 185;
      const err = isChanneled
        ? 'water_channel'
        : tubingStuck
          ? 'tubing_stuck'
          : isOverfilled
            ? 'overfilled'
            : isUnderfilled
              ? 'underfilled'
              : 'none';
      if (err !== 'none') audioSynth.playWarningBeep();
      else audioSynth.playSuccessChime();

      const disp = computeWaterDisplacement(STATIC_WATER_LEVEL_FT, totalSlurryCf);
      const msg = isChanneled
        ? `WATER CHANNELING: Skipped spacer — soft contaminated cement @ ${toc.toLocaleString()}'!`
        : tubingStuck
          ? `OVER-FILL EMERGENCY: ${totalSlurryCf} CF pushed TOC to ${toc.toLocaleString()}' — tubing stuck in cement & +${disp.overflowBbls} bbl water spilled at cellar!`
          : isOverfilled
            ? `OVER-FILLED: ${totalSlurryCf} CF raised TOC to ${toc.toLocaleString()}' (above 5,410' target) with +${disp.overflowBbls} bbl surface overflow!`
            : isUnderfilled
              ? `UNDER-FILLED: ${totalSlurryCf} CF stopped at ${toc.toLocaleString()}' (${toc > 5510 ? '5,510\'–6,000\' gas perfs EXPOSED!' : 'short of 5,410\' cap'}).`
              : `Exact fill: ${totalSlurryCf} CF (${sacks} sx) reached ${toc.toLocaleString()}' KB. Displaced water rose ${disp.riseFt} ft to ${disp.newWaterLevelFt}' GL.`;

      setWellboreState((prev) => ({
        ...prev,
        subView: 'terminator3',
        programStep: Math.max(prev.programStep, 4),
        bottomPlugPumpedCf: Math.round(totalSlurryCf),
        bottomPlugTopFt: toc,
        bottomPlugHardness: isChanneled ? 'contaminated' : 'hard',
        bottomPlugTagged: false,
        tubingDepthFt: tubingStuck ? Math.min(5989, toc + 420) : Math.max(200, toc - 70),
        tubingStuckInCement: tubingStuck,
        waterFluidLevelFt: disp.newWaterLevelFt,
        waterOverflowBbls: disp.overflowBbls,
        fluidLevelPercent: Math.round(((6792 - disp.newWaterLevelFt) / 6792) * 100),
        cementErrorMode: err,
        activeTagTarget: 'bottom_5410',
        tagTestPassed: false,
        tagTestMessage: msg,
        plugLengthVariancePercent: Number(((Math.abs(toc - 5410) / 614) * 100).toFixed(1)),
        lastPumpEventTs: Date.now()
      }));
    } else if (activePreset.id === 'bofw_squeeze') {
      audioSynth.playPerfBlast();
      const balancedCf = Math.round(totalSlurryCf * 0.6);
      const squeezedCf = Math.round(totalSlurryCf * 0.4);
      const bfwToc = fracTriggered ? 1685 : computeBfwPlugTopFt(totalSlurryCf, true);
      const isUnder = bfwToc > 1615;
      const err = fracTriggered
        ? 'formation_frac'
        : isChanneled
          ? 'water_channel'
          : isUnder
            ? 'underfilled'
            : 'none';
      if (err !== 'none') audioSynth.playWarningBeep();
      else audioSynth.playSuccessChime();

      const disp = computeWaterDisplacement(wellboreState.waterFluidLevelFt, totalSlurryCf);
      setWellboreState((prev) => ({
        ...prev,
        subView: 'terminator3',
        programStep: Math.max(prev.programStep, 9),
        mudSpottedLower: true,
        perfs1715Shot: true,
        bfwPlugBalancedCf: balancedCf,
        bfwSqueezeCf: squeezedCf,
        bfwPlugTopFt: bfwToc,
        bfwTagged: false,
        activeTagTarget: 'bfw_1615',
        tagTestPassed: false,
        tagTestMessage: fracTriggered
          ? `FRAC FAILURE (>1,850 psi): Slurry bled laterally into sandstone at 1,715' — run Step 11 BOFW tag!`
          : isUnder
            ? `BOFW UNDER-FILLED: ${totalSlurryCf} CF only reached ${bfwToc}' (needs ≤ 1,615' above 1,665' BOFW).`
            : `1,715' squeeze placed ${totalSlurryCf} CF to ${bfwToc}' KB across 1,665' BOFW. Ready for Step 11 tag!`,
        tubingDepthFt: Math.max(150, bfwToc - 75),
        waterFluidLevelFt: disp.newWaterLevelFt,
        waterOverflowBbls: disp.overflowBbls,
        fluidLevelPercent: Math.round(((6792 - disp.newWaterLevelFt) / 6792) * 100),
        cementErrorMode: err,
        lastPumpEventTs: Date.now()
      }));
    } else if (activePreset.id === 'surface_plug') {
      audioSynth.playPerfBlast();
      if (totalSlurryCf >= 21.5) audioSynth.playSuccessChime();
      else audioSynth.playWarningBeep();
      const surfTop = totalSlurryCf >= 21.5 ? 6 : Math.max(6, Math.round(50 - totalSlurryCf / 0.4296));
      setWellboreState((prev) => ({
        ...prev,
        subView: 'terminator3',
        programStep: 13,
        mudSpottedLower: true,
        mudSpottedUpper: true,
        perfs50Shot: true,
        surfacePlugPumpedCf: Math.round(totalSlurryCf),
        backsideReturns: totalSlurryCf >= 21.5,
        surfacePlugTopFt: surfTop,
        waterFluidLevelFt: 0,
        waterOverflowBbls: totalSlurryCf > 45 ? Number(((totalSlurryCf - 45) / 5.6146).toFixed(1)) : 0,
        tubingDepthFt: 0,
        tubingStuckInCement: false,
        cementErrorMode: totalSlurryCf < 21.5 ? 'underfilled' : 'none',
        tagTestMessage:
          totalSlurryCf < 21.5
            ? `50' SURFACE PLUG SHORT: ${totalSlurryCf} CF reached ${surfTop}' — NO backside returns at surface!`
            : `50' surface plug circulated ${totalSlurryCf} CF with solid backside returns!`,
        lastPumpEventTs: Date.now()
      }));
    } else {
      audioSynth.playSuccessChime();
      setWellboreState((prev) => ({
        ...prev,
        subView: 'terminator3',
        lastPumpEventTs: Date.now()
      }));
    }
  };

  // Run CalGEM PPT Plug Tag directly from Calculator Drawer
  const handleRunDrawerTag = () => {
    const target: TagTargetId = wellboreState.activeTagTarget || 'bottom_5410';
    const wt = wellboreState.appliedTagWeightLbs || 3400;
    const res = evaluatePlugTag(target, wellboreState, wt);
    if (res.passed) audioSynth.playSuccessChime();
    else audioSynth.playWarningBeep();

    setWellboreState((prev) => ({
      ...prev,
      programStep:
        target === 'fill_6024'
          ? Math.max(prev.programStep, 3)
          : target === 'bottom_5410'
            ? Math.max(prev.programStep, 6)
            : Math.max(prev.programStep, 11),
      bottomPlugTagged: target === 'bottom_5410' ? true : prev.bottomPlugTagged,
      bfwTagged: target === 'bfw_1615' ? res.passed : prev.bfwTagged,
      tubingDepthFt: res.taggedDepthFt,
      tagWeightLbs: res.observedWeightLbs,
      tagTestPassed: res.passed,
      tagTestMessage: `${res.title} — ${res.message}`
    }));
  };

  // Directional Scroll Helper for easy scrolling to right/left/top/bottom of zoomed cutaway
  const scrollByDelta = (dx: number, dy: number) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: dx, top: dy, behavior: 'smooth' });
    }
  };

  const resetZoomAndScroll = () => {
    audioSynth.playSwitchClick();
    setZoomPct(100);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, top: 0, behavior: 'smooth' });
    }
  };

  const subView = wellboreState.subView || 'terminator3';
  const selectedTool =
    PA_ENCYCLOPEDIA_ITEMS.find((it) => it.id === wellboreState.selectedEncyclopediaItem) ||
    PA_ENCYCLOPEDIA_ITEMS[0];
  const activeFish = FISH_CATALOG.find((f) => f.id === wellboreState.activeFishType) || FISH_CATALOG[1];
  const activeFishingTool =
    FISHING_TOOL_CATALOG.find((t) => t.id === wellboreState.selectedFishingTool) || FISHING_TOOL_CATALOG[2];
  const activeDoc = WELL_ABD_DOCUMENTS.find((d) => d.id === activeDocId) || WELL_ABD_DOCUMENTS[0];

  // Computed Y positions inside the photorealistic cutaway
  const ySurface = depthToPct(0);
  const y50 = depthToPct(50);
  const y1620 = depthToPct(1620);
  const y1665 = depthToPct(1665);
  const y1715 = depthToPct(1715);
  const y2696 = depthToPct(2696);
  const y2936 = depthToPct(2936);
  const y4694 = depthToPct(4694);
  const y5410 = depthToPct(5410);
  const y5510 = depthToPct(5510);
  const y6000 = depthToPct(6000);
  const y6024 = depthToPct(6024);
  const y6152 = depthToPct(6152);
  const y6792 = depthToPct(6792);

  const yWaterTop = depthToPct(wellboreState.waterFluidLevelFt);
  const yBottomPlugTop = depthToPct(wellboreState.bottomPlugTopFt);
  const yBfwPlugTop = depthToPct(wellboreState.bfwPlugTopFt);
  const ySurfPlugTop = depthToPct(wellboreState.surfacePlugTopFt);
  const yTubingEnd = depthToPct(wellboreState.tubingDepthFt);

  const isChanneled =
    wellboreState.cementErrorMode === 'water_channel' ||
    wellboreState.bottomPlugHardness === 'contaminated';
  const isFishBridged = wellboreState.cementErrorMode === 'fish_bridged';
  const isUnderfilled = wellboreState.bottomPlugPumpedCf > 0 && wellboreState.bottomPlugTopFt > 5410;
  const isFrac = wellboreState.cementErrorMode === 'formation_frac';
  const yFishDepth = depthToPct(wellboreState.fishDepthFt || 3250);
  const yToolDepth = depthToPct(wellboreState.fishingToolDepthFt || 0);

  return (
    <div className="relative w-full h-full bg-[#1D2731] flex flex-col overflow-hidden select-none">
      {/* ===================================================================== */}
      {/* CLEAN VIEWPORT TOOLBAR: SINGLE LESSON-SCOPED VIEW SELECTOR + ZOOM     */}
      {/* ===================================================================== */}
      {(() => {
        // Only expose stage view choices that actually belong to the active Well ABD lesson!
        const viewOptions: { value: string; label: string }[] = [];
        if (activeLesson.id === 'lesson_mod1_well_abd_intro') {
          viewOptions.push(
            { value: 'cutaway_studio', label: 'Terminator 3 Underground Cutaway' },
            { value: 'cutaway_ref', label: 'Uploaded Reference Cutaway' },
            { value: 'top_down', label: 'Look Down Wellbore' }
          );
          if (activeStepIndex >= 1) {
            viewOptions.push({ value: 'docs', label: 'Official Wellbore Diagram PDF' });
          }
          if (activeStepIndex >= 2) {
            viewOptions.push({ value: 'tools', label: '4 California Well Types' });
          }
        } else if (activeLesson.id === 'lesson_mod2_cement_calc_lab') {
          viewOptions.push(
            { value: 'cutaway_studio', label: 'Terminator 3 Cement Fill Cutaway' },
            { value: 'top_down', label: 'Look Down Wellbore' },
            { value: 'docs', label: 'P&A Program Math Reference' }
          );
        } else if (activeLesson.id === 'lesson_mod3_tools_fishing_lab') {
          viewOptions.push(
            { value: 'tools', label: 'Downhole Tools & Surface Rigs' },
            { value: 'fishing', label: 'Fishing Lab Cross-Section' },
            { value: 'top_down', label: 'Look Down Wellbore' }
          );
        } else if (activeLesson.id === 'lesson_mod4_terminator3_14step') {
          viewOptions.push(
            { value: 'cutaway_studio', label: 'Terminator 3 14-Step Cutaway' },
            { value: 'top_down', label: 'Look Down Wellbore' },
            { value: 'emergency', label: 'Well Control Emergency Drills (5)' },
            { value: 'docs', label: 'Official P&A Permit & Diagrams' }
          );
        } else if (activeLesson.id === 'lesson_mod5_site_restoration') {
          viewOptions.push(
            { value: 'cutaway_studio', label: '6\' Cutoff & 00197 Surface Cap' },
            { value: 'docs', label: 'Site Restoration Field Photos & PDFs' }
          );
        } else {
          viewOptions.push(
            { value: 'cutaway_studio', label: 'Terminator 3 Underground Cutaway' },
            { value: 'top_down', label: 'Look Down Wellbore' },
            { value: 'tools', label: 'Tools & Well Types' },
            { value: 'fishing', label: 'Fishing Lab' },
            { value: 'emergency', label: 'Emergency Drills (5)' },
            { value: 'docs', label: 'Official Diagrams & PPTs' }
          );
        }

        const currentStageValue = showDocsOverlay
          ? 'docs'
          : showTopDownLook
            ? 'top_down'
            : subView === 'emergency_drills'
              ? 'emergency'
              : subView === 'tools_encyclopedia'
                ? 'tools'
                : subView === 'fishing'
                  ? 'fishing'
                  : useAltCutaway
                    ? 'cutaway_ref'
                    : 'cutaway_studio';

        const handleStageViewChange = (val: string) => {
          audioSynth.playSwitchClick();
          if (val === 'docs') {
            setShowDocsOverlay(true);
            setShowTopDownLook(false);
          } else if (val === 'top_down') {
            setShowDocsOverlay(false);
            setShowTopDownLook(true);
            if (subView !== 'terminator3' && subView !== 'fishing') {
              setWellboreState((prev) => ({ ...prev, subView: 'terminator3' }));
            }
          } else if (val === 'emergency') {
            setShowDocsOverlay(false);
            setShowTopDownLook(false);
            setWellboreState((prev) => ({ ...prev, subView: 'emergency_drills' }));
          } else if (val === 'tools') {
            setShowDocsOverlay(false);
            setShowTopDownLook(false);
            setWellboreState((prev) => ({ ...prev, subView: 'tools_encyclopedia' }));
          } else if (val === 'fishing') {
            setShowDocsOverlay(false);
            setShowTopDownLook(false);
            setWellboreState((prev) => ({ ...prev, subView: 'fishing' }));
          } else if (val === 'cutaway_ref') {
            setShowDocsOverlay(false);
            setShowTopDownLook(false);
            setUseAltCutaway(true);
            setWellboreState((prev) => ({ ...prev, subView: 'terminator3' }));
          } else {
            setShowDocsOverlay(false);
            setShowTopDownLook(false);
            setUseAltCutaway(false);
            setWellboreState((prev) => ({ ...prev, subView: 'terminator3' }));
          }
        };

        const showCalcToggle =
          !showDocsOverlay &&
          subView === 'terminator3' &&
          (activeLesson.id === 'lesson_mod2_cement_calc_lab' ||
            activeLesson.id === 'lesson_mod4_terminator3_14step');

        const activeStageLabel =
          viewOptions.find((o) => o.value === currentStageValue)?.label ||
          viewOptions[0]?.label ||
          'Terminator 3 Cutaway';

        return (
          <div className="z-20 shrink-0 px-3 py-1.5 bg-[#161F27] border-b border-[#526370]/50 flex flex-wrap items-center justify-between gap-2 text-xs">
            {/* Left: Single Lesson-Scoped Stage View Dropdown (Read-only for trainees) + 3D/AR & Live Phone AR */}
            <div className="flex items-center gap-2">
              {isTraineeLocked ? (
                <div className="flex items-center gap-1.5 bg-[#243340] border border-[#526370]/70 rounded-lg px-2.5 py-1 text-xs font-semibold text-white">
                  <Lock className="w-3.5 h-3.5 text-[#FDB515] shrink-0" />
                  <span className="truncate max-w-[190px]">{activeStageLabel}</span>
                </div>
              ) : (
                <div className="relative flex items-center">
                  <select
                    aria-label="Select view for current lesson"
                    value={currentStageValue}
                    onChange={(e) => handleStageViewChange(e.target.value)}
                    className="appearance-none bg-[#243340] hover:bg-[#2B3C4B] border border-[#526370]/70 focus:border-[#00B0DA] focus:outline-none rounded-lg pl-2.5 pr-7 py-1 text-xs font-semibold text-white cursor-pointer"
                  >
                    {viewOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#00B0DA] pointer-events-none absolute right-2" />
                </div>
              )}

              {onEnterLivePhoneAR && (
                <button
                  onClick={() => {
                    audioSynth.playSwitchClick();
                    onEnterLivePhoneAR();
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-bold bg-[#00B0DA] hover:bg-[#00B0DA]/90 text-slate-900 transition-colors whitespace-nowrap"
                  title="Project 3D Wellbore Model Live in Front of You via Phone Camera AR"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Live Phone AR</span>
                </button>
              )}

              <button
                onClick={() => {
                  audioSynth.playSwitchClick();
                  onSwitchTo3DAR();
                }}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold bg-[#243340] hover:bg-[#00B0DA] hover:text-slate-900 text-[#00B0DA] border border-[#00B0DA]/40 transition-colors whitespace-nowrap"
                title="Switch to Interactive 3D Orbit / Camera AR / VR View"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>3D Orbit</span>
              </button>

              {showCalcToggle && (
                <button
                  onClick={() => {
                    audioSynth.playSwitchClick();
                    setShowCalcDrawer((v) => !v);
                  }}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                    showCalcDrawer
                      ? 'bg-[#779A3E] text-white'
                      : 'bg-[#243340] text-[#EBF1F5] border border-[#526370]/50 hover:border-[#00B0DA]'
                  }`}
                  title="Toggle Live Excel Cementing Calculator"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>{showCalcDrawer ? 'Hide Calculator' : 'Cement Calculator'}</span>
                </button>
              )}
            </div>

            {/* Right: Compact Zoom (+ Pan arrows only when zoomed), Capture Photo, Focus */}
            <div className="flex items-center gap-1.5">
              {!showDocsOverlay && (
                <div className="flex items-center gap-1 bg-[#243340] border border-[#526370]/50 rounded-lg px-2 py-0.5">
                  <button
                    onClick={() => setZoomPct((z) => Math.max(50, z - 20))}
                    className="p-0.5 text-[#EBF1F5] hover:text-[#00B0DA]"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <input
                    type="range"
                    min={50}
                    max={240}
                    step={5}
                    value={zoomPct}
                    onChange={(e) => setZoomPct(parseInt(e.target.value, 10))}
                    className="w-16 accent-[#00B0DA] cursor-pointer"
                    aria-label="Viewport Zoom Percentage"
                  />
                  <button
                    onClick={() => setZoomPct((z) => Math.min(240, z + 20))}
                    className="p-0.5 text-[#EBF1F5] hover:text-[#00B0DA]"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono text-[10px] text-[#00B0DA] w-8 text-right tabular-nums">
                    {zoomPct}%
                  </span>
                  {zoomPct !== 100 && (
                    <button
                      onClick={resetZoomAndScroll}
                      className="p-0.5 text-[#DDD5C7] hover:text-white"
                      title="Reset Zoom"
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}

              {!showDocsOverlay && zoomPct > 100 && (
                <div className="flex items-center gap-0.5 bg-[#243340] border border-[#526370]/50 rounded-lg px-1 py-0.5">
                  <button onClick={() => scrollByDelta(-220, 0)} className="p-0.5 text-[#EBF1F5]/80 hover:text-[#00B0DA]" title="Scroll Left">
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => scrollByDelta(0, -180)} className="p-0.5 text-[#EBF1F5]/80 hover:text-[#00B0DA]" title="Scroll Up">
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => scrollByDelta(0, 180)} className="p-0.5 text-[#EBF1F5]/80 hover:text-[#00B0DA]" title="Scroll Down">
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => scrollByDelta(220, 0)} className="p-0.5 text-[#EBF1F5]/80 hover:text-[#00B0DA]" title="Scroll Right">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {!showDocsOverlay && (
                <button
                  onClick={() => {
                    captureFieldPhoto(
                      `Terminator 3 Step ${wellboreState.programStep}/14 · TOC ${wellboreState.bottomPlugTopFt.toLocaleString()}' · Water ${wellboreState.waterFluidLevelFt}' GL`,
                      showTopDownLook ? WELL_ABD_IMAGES.realWellboreTopDown : WELL_ABD_IMAGES.subsurfaceCutaway
                    );
                    setPhotoSavedToast(true);
                    setTimeout(() => setPhotoSavedToast(false), 3200);
                  }}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#243340] hover:bg-[#779A3E] text-[#EBF1F5] hover:text-white border border-[#526370]/60 font-semibold text-[11px] whitespace-nowrap transition-colors"
                  title="Capture Field Inspection photo into WellSTAR"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Capture Photo</span>
                </button>
              )}

              <button
                onClick={() => {
                  audioSynth.playSwitchClick();
                  onToggleUiMinimized();
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                  uiMinimized
                    ? 'bg-[#FDB515] text-slate-900'
                    : 'bg-[#243340] hover:bg-[#3B7EA1] text-[#EBF1F5] border border-[#526370]/60'
                }`}
                title={uiMinimized ? 'Show Lesson Panel' : 'Focus Mode (Hide Lesson Panel)'}
              >
                {uiMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{uiMinimized ? 'Show Panel' : 'Focus'}</span>
              </button>
            </div>
          </div>
        );
      })()}

      {/* ===================================================================== */}
      {/* VIEW 0: EMBEDDED OFFICIAL TERMINATOR 3 DIAGRAMS, PERMIT & PPT DECKS   */}
      {/* ===================================================================== */}
      {showDocsOverlay ? (
        <div className="flex-1 overflow-auto p-4 pb-36 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Document Selector List */}
          <div className="lg:col-span-4 space-y-2.5">
            <div className="bg-[#243340] border border-[#526370]/50 rounded-xl p-3">
              <h3 className="font-serif font-bold text-sm text-white">
                Loaded Lesson Diagrams, Permits &amp; PPTs
              </h3>
              <p className="text-[11px] text-[#EBF1F5]/75 mt-0.5">
                Inspect all uploaded Terminator 3 engineering documents and field restoration photos right inside the AR stage.
              </p>
            </div>

            {WELL_ABD_DOCUMENTS.map((doc) => (
              <button
                key={doc.id}
                onClick={() => {
                  audioSynth.playSwitchClick();
                  setActiveDocId(doc.id);
                }}
                className={`w-full text-left p-3 rounded-xl border transition-colors ${
                  activeDocId === doc.id
                    ? 'bg-[#2D3F4F] border-[#00B0DA]'
                    : 'bg-[#243340] border-[#526370]/40 hover:border-[#3B7EA1]'
                }`}
              >
                <div className="font-serif font-bold text-xs text-white">{doc.title}</div>
                <div className="font-mono text-[10px] text-[#00B0DA] mt-0.5">{doc.subtitle}</div>
                <ul className="mt-2 space-y-1 text-[11px] text-[#EBF1F5]/80 list-disc pl-4">
                  {doc.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </button>
            ))}

            {/* Quick Real-Photo Strip: Abandoned Right / Multi-Well Lease / Wrong */}
            <div className="bg-[#243340] border border-[#526370]/50 rounded-xl p-3 space-y-2">
              <div className="font-mono text-[10px] text-[#FDB515] font-bold uppercase">
                Field Reference: Clean Field · Multi-Well Lease · Wrong
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="rounded-lg overflow-hidden border border-[#779A3E]/60 bg-[#1D2731]">
                  <img
                    src={SITE_RESTORATION_DATA.right.imageUrl}
                    alt="Properly abandoned clean California field"
                    referrerPolicy="no-referrer"
                    className="w-full h-20 object-cover"
                  />
                  <div className="p-1 text-[9px] font-mono text-[#779A3E] font-bold">
                    ✓ Clean Field
                  </div>
                </div>
                <div className="rounded-lg overflow-hidden border border-[#00B0DA]/60 bg-[#1D2731]">
                  <img
                    src={SITE_RESTORATION_DATA.rightMultiWell.imageUrl}
                    alt="Properly abandoned well on an active multi-well lease"
                    referrerPolicy="no-referrer"
                    className="w-full h-20 object-cover"
                  />
                  <div className="p-1 text-[9px] font-mono text-[#00B0DA] font-bold">
                    ✓ Multi-Well
                  </div>
                </div>
                <div className="rounded-lg overflow-hidden border border-[#ED4E33]/60 bg-[#1D2731]">
                  <img
                    src={SITE_RESTORATION_DATA.wrong.imageUrl}
                    alt="Improperly abandoned well site with debris"
                    referrerPolicy="no-referrer"
                    className="w-full h-20 object-cover"
                  />
                  <div className="p-1 text-[9px] font-mono text-[#ED4E33] font-bold">
                    ✕ Violation
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Interactive PDF / Diagram Viewer */}
          <div className="lg:col-span-8 bg-[#243340] border border-[#526370]/60 rounded-xl overflow-hidden flex flex-col min-h-[540px]">
            <div className="px-4 py-2.5 bg-[#161F27] border-b border-[#526370]/50 flex items-center justify-between gap-2">
              <div>
                <div className="font-serif font-bold text-sm text-white">{activeDoc.title}</div>
                <div className="font-mono text-[10px] text-[#DDD5C7]">{activeDoc.subtitle}</div>
              </div>
              <a
                href={activeDoc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-lg bg-[#3B7EA1] hover:bg-[#00B0DA] text-white text-xs font-semibold"
              >
                Open Full PDF
              </a>
            </div>
            <iframe
              src={activeDoc.url}
              title={activeDoc.title}
              className="w-full flex-1 bg-white min-h-[500px]"
            />
          </div>
        </div>
      ) : (
        /* =================================================================== */
        /* MAIN SCROLLABLE & ZOOMABLE PHOTOREALISTIC VIEWPORT                  */
        /* =================================================================== */
        <div className="flex-1 flex overflow-hidden relative">
          {/* Scrollable Main Canvas Area (supports both horizontal & vertical scroll!) */}
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-auto p-4 pb-44"
          >
            {/* Saved Photo Toast Banner */}
            {photoSavedToast && (
              <div className="max-w-4xl mx-auto mb-3 px-3.5 py-2 rounded-xl bg-[#1D2E20] border border-[#779A3E] flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#779A3E] font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Field Inspection Witness Photo attached to WellSTAR draft!</span>
                </span>
                <button
                  onClick={() => setQaqcModalOpen(true)}
                  className="px-2.5 py-1 rounded-lg bg-[#779A3E] hover:bg-[#688835] text-white font-bold text-[11px]"
                >
                  Open WellSTAR &amp; FI Form
                </button>
              </div>
            )}

            {/* PHOTOREALISTIC TOP-DOWN "LOOK DOWN THE WELLBORE" INSPECTION VIEW */}
            {showTopDownLook && (subView === 'terminator3' || subView === 'fishing') && (
              <div className="max-w-4xl mx-auto mb-4 rounded-2xl overflow-hidden border-2 border-[#00B0DA] bg-[#141C23] shadow-2xl grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 relative bg-black flex items-center justify-center p-3">
                  <div className="relative w-full max-w-[440px] aspect-square rounded-full overflow-hidden border-4 border-[#526370] shadow-inner">
                    <img
                      src={WELL_ABD_IMAGES.realWellboreTopDown}
                      alt="Photorealistic top-down view looking directly down inside steel well casing"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    {/* Concentric Live Wellbore Status Rings reacting to water, cement, fish & fishing line */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      {/* Water reflection ring */}
                      <div
                        className="rounded-full border-2 border-[#00B0DA]/80 bg-[#00B0DA]/15 transition-all duration-700"
                        style={{
                          width: `${Math.max(24, Math.min(72, 72 - (wellboreState.waterFluidLevelFt / 6792) * 48))}%`,
                          height: `${Math.max(24, Math.min(72, 72 - (wellboreState.waterFluidLevelFt / 6792) * 48))}%`
                        }}
                      />
                    </div>

                    {/* Rising Cement Plug Surface inside Bore */}
                    {wellboreState.bottomPlugPumpedCf > 0 && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div
                          className={`rounded-full border-2 transition-all duration-700 flex items-center justify-center ${
                            isFishBridged || isChanneled
                              ? 'border-[#ED4E33] bg-[#7f1d1d]/55'
                              : 'border-[#779A3E] bg-[#94a3b8]/45'
                          }`}
                          style={{
                            width: `${Math.max(16, Math.min(58, 58 - (wellboreState.bottomPlugTopFt / 6792) * 42))}%`,
                            height: `${Math.max(16, Math.min(58, 58 - (wellboreState.bottomPlugTopFt / 6792) * 42))}%`
                          }}
                        />
                      </div>
                    )}

                    {/* Stuck Fish Silhouette Visible Downhole */}
                    {wellboreState.activeFishType !== 'none' && wellboreState.fishStatus !== 'retrieved' && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="px-2 py-1 rounded bg-[#BB2031]/95 border border-[#FDB515] font-mono text-[9px] font-bold text-white shadow-xl">
                          FISH @ {wellboreState.fishDepthFt.toLocaleString()}&apos;
                        </div>
                      </div>
                    )}

                    {/* Descending Wireline / Fishing Tool Head */}
                    {wellboreState.fishingToolDepthFt > 0 && wellboreState.fishStatus !== 'retrieved' && (
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-1/2 flex flex-col items-center pointer-events-none">
                        <div className="w-1 flex-1 bg-gradient-to-b from-[#CBD5E1] to-[#FDB515]" />
                        <div className="w-5 h-5 rounded-full bg-[#FDB515] border-2 border-slate-900 shadow-lg" />
                      </div>
                    )}

                    {/* Top-Down Crosshair Depth Readout */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-[#161F27]/90 border border-[#00B0DA]/60 font-mono text-[10px] text-[#00B0DA] font-bold tabular-nums whitespace-nowrap">
                      5-1/2&quot; CASING ID · WATER {wellboreState.waterFluidLevelFt.toLocaleString()}&apos; GL
                    </div>
                  </div>
                </div>

                <div className="md:col-span-5 p-4 flex flex-col justify-between bg-[#1D2731] space-y-3">
                  <div>
                    <div className="font-mono text-[10px] text-[#00B0DA] font-bold uppercase">
                      TOP-DOWN BOREHOLE INSPECTION · API {TERMINATOR_3_SPECS.apiNumber}
                    </div>
                    <h3 className="font-serif font-bold text-base text-white mt-0.5">
                      Looking Directly Down Inside Terminator 3 Casing
                    </h3>
                    <p className="text-xs text-[#EBF1F5]/80 mt-1 leading-relaxed">
                      Observe live fluid level rise, Class G cement column fill, unretrieved downhole fish obstructions, and wireline/workstring deployment looking straight down the 5-1/2&quot; steel bore from the rig floor.
                    </p>
                  </div>

                  <div className="space-y-1.5 font-mono text-[11px] tabular-nums">
                    <div className="flex justify-between p-2 rounded-lg bg-[#243340] border border-[#526370]/40">
                      <span className="text-[#DDD5C7]">Fluid Surface Depth:</span>
                      <span className="text-[#00B0DA] font-bold">{wellboreState.waterFluidLevelFt.toLocaleString()} ft GL</span>
                    </div>
                    <div className="flex justify-between p-2 rounded-lg bg-[#243340] border border-[#526370]/40">
                      <span className="text-[#DDD5C7]">Bottom Cement TOC:</span>
                      <span className={isFishBridged ? 'text-[#ED4E33] font-bold' : 'text-[#779A3E] font-bold'}>
                        {wellboreState.bottomPlugPumpedCf > 0
                          ? `${wellboreState.bottomPlugTopFt.toLocaleString()} ft (${wellboreState.bottomPlugPumpedCf} CF)`
                          : 'Not Pumped'}
                      </span>
                    </div>
                    <div className="flex justify-between p-2 rounded-lg bg-[#243340] border border-[#526370]/40">
                      <span className="text-[#DDD5C7]">Downhole Obstruction:</span>
                      <span className={wellboreState.activeFishType !== 'none' && wellboreState.fishStatus !== 'retrieved' ? 'text-[#ED4E33] font-bold' : 'text-[#779A3E] font-bold'}>
                        {wellboreState.activeFishType !== 'none' && wellboreState.fishStatus !== 'retrieved'
                          ? `${activeFish.nickname} @ ${wellboreState.fishDepthFt.toLocaleString()}'`
                          : 'Bore Clear'}
                      </span>
                    </div>
                    <div className="flex justify-between p-2 rounded-lg bg-[#243340] border border-[#526370]/40">
                      <span className="text-[#DDD5C7]">Fishing Line Depth:</span>
                      <span className="text-[#FDB515] font-bold">{wellboreState.fishingToolDepthFt.toLocaleString()} ft</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setWellboreState((prev) => ({ ...prev, cameraPreset: 'top_down' }));
                        onSwitchTo3DAR();
                      }}
                      className="flex-1 py-2 px-3 rounded-lg bg-[#00B0DA] hover:bg-[#00c4f2] text-slate-900 font-bold text-xs flex items-center justify-center gap-1.5"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>3D Top-Down Camera</span>
                    </button>
                    <button
                      onClick={() => setShowTopDownLook(false)}
                      className="py-2 px-3 rounded-lg bg-[#243340] hover:bg-[#3B7EA1] text-white font-semibold text-xs border border-[#526370]/60"
                    >
                      Back to Cutaway
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* SUB-VIEW A: TERMINATOR 3 PHOTOREALISTIC UNDERGROUND CUTAWAY   */}
            {/* ------------------------------------------------------------- */}
            {subView === 'terminator3' && !showTopDownLook && (
              <div
                style={{
                  width: `${Math.round(780 * (zoomPct / 100))}px`,
                  minWidth: `${Math.round(780 * (zoomPct / 100))}px`
                }}
                className="mx-auto transition-all duration-150"
              >
                {/* Photorealistic Subsurface Frame */}
                <div className="relative rounded-2xl overflow-hidden border border-[#526370]/60 bg-[#151D24] shadow-2xl">
                  {/* Base High-Res Photorealistic Geological Cutaway */}
                  <img
                    src={
                      useAltCutaway
                        ? WELL_ABD_IMAGES.referenceCutaway
                        : WELL_ABD_IMAGES.subsurfaceCutaway
                    }
                    alt="Photorealistic subsurface geological cutaway of Terminator 3 natural gas well"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block select-none"
                  />

                  {/* LIVE ANIMATED UNDERGROUND PHYSICS & WELLBORE OVERLAY */}
                  {!useAltCutaway && (
                    <div className="absolute inset-0 pointer-events-none">
                      {/* 1. LEFT DEPTH RULER & FORMATION HORIZONS */}
                      {[
                        { ft: 0, label: "0' GL · Wellhead / Cellar", color: '#EBF1F5' },
                        { ft: 1620, label: "1,620' · 9-5/8\" Surface Shoe", color: '#DDD5C7' },
                        { ft: 1665, label: "1,665' · BOFW Freshwater", color: '#00B0DA' },
                        { ft: 2696, label: "2,696' · Orig. Annulus TOC", color: '#FDB515' },
                        { ft: 2936, label: "2,936' · Kione Sandstone", color: '#FDB515' },
                        { ft: 4694, label: "4,694' · Forbes Shale", color: '#DDD5C7' },
                        { ft: 5510, label: "5,510'–6,000' · Gas Perfs", color: '#ED4E33' },
                        { ft: 6024, label: "6,024' · Existing Fill", color: '#DDD5C7' },
                        { ft: 6792, label: "6,792' · Total Depth (TD)", color: '#9FB0BE' }
                      ].map((mark) => {
                        const y = depthToPct(mark.ft);
                        return (
                          <div
                            key={mark.ft}
                            style={{ top: `${y}%` }}
                            className="absolute left-2 right-2 flex items-center pointer-events-auto"
                          >
                            <button
                              onClick={() => {
                                const hs = activeLesson.hotspots[0];
                                if (hs) setActiveHotspot(hs);
                              }}
                              className="px-2 py-0.5 rounded bg-[#161F27]/90 border border-[#526370]/70 font-mono text-[10px] font-bold shadow-md hover:border-[#00B0DA] text-left"
                              style={{ color: mark.color }}
                            >
                              {mark.label}
                            </button>
                            <div
                              className="flex-1 border-t border-dashed opacity-35 ml-1"
                              style={{ borderColor: mark.color }}
                            />
                          </div>
                        );
                      })}

                      {/* 2. CENTRAL STEEL WELLBORE LIVE FLUID, CEMENT & TUBING COLUMN */}
                      {/* Precisely aligned inside the hollow 5-1/2" casing center (left 46.8%, width 6.4%) */}
                      <div
                        className="absolute"
                        style={{
                          left: '46.7%',
                          width: '6.6%',
                          top: `${ySurface}%`,
                          height: `${y6792 - ySurface}%`
                        }}
                      >
                        {/* Existing Deep Plugs (6,094' - 6,792') */}
                        <div
                          className="absolute left-0 right-0 bg-[#606B74]/90 border-t border-[#9FB0BE]"
                          style={{
                            top: `${((y6024 - ySurface) / (y6792 - ySurface)) * 100}%`,
                            bottom: '0%'
                          }}
                        />

                        {/* Displaced Blue Water Column (Sits cleanly above cement TOC and rises toward 0 ft!) */}
                        <div
                          className="absolute left-[4%] right-[4%] transition-all duration-700 overflow-hidden"
                          style={{
                            top: `${Math.max(0, ((yWaterTop - ySurface) / (y6792 - ySurface)) * 100)}%`,
                            bottom: `${100 - (((wellboreState.bottomPlugPumpedCf > 0 ? yBottomPlugTop : y6024) - ySurface) / (y6792 - ySurface)) * 100}%`,
                            background:
                              'linear-gradient(180deg, rgba(0,176,218,0.68) 0%, rgba(14,116,144,0.78) 100%)'
                          }}
                        >
                          {/* Animated Upward Water Displacement Chevrons */}
                          {wellboreState.bottomPlugPumpedCf > 0 && (
                            <div className="w-full h-full flex flex-col items-center justify-around text-[11px] font-bold text-white/90">
                              <span>▲</span>
                              <span>▲</span>
                              <span>▲</span>
                              <span>▲</span>
                            </div>
                          )}
                        </div>

                        {/* Animated Gas Leak Bubbles rising inside wellbore when 5,510'-6,000' perfs are exposed */}
                        {(wellboreState.bottomPlugPumpedCf === 0 ||
                          wellboreState.bottomPlugTopFt > 5510 ||
                          isChanneled) &&
                          !wellboreState.siteRestored && (
                            <div
                              className="absolute left-[22%] right-[22%] flex flex-col items-center justify-around pointer-events-none"
                              style={{
                                top: `${Math.max(0, ((yWaterTop - ySurface) / (y6792 - ySurface)) * 100)}%`,
                                height: `${Math.max(6, ((y6000 - Math.max(ySurface, yWaterTop)) / (y6792 - ySurface)) * 100)}%`
                              }}
                            >
                              {[0, 1, 2, 3, 4].map((idx) => (
                                <span
                                  key={idx}
                                  className="w-2.5 h-2.5 rounded-full bg-[#FDB515] border border-[#ED4E33] shadow-[0_0_8px_#ED4E33] animate-bounce"
                                  style={{ animationDelay: `${idx * 160}ms` }}
                                />
                              ))}
                            </div>
                          )}

                        {/* 72 PCF Lower Bentonite Abandonment Mud (5,410' -> 1,715') */}
                        {wellboreState.mudSpottedLower && (
                          <div
                            className="absolute left-[4%] right-[4%] transition-all duration-700"
                            style={{
                              top: `${((y1715 - ySurface) / (y6792 - ySurface)) * 100}%`,
                              height: `${((yBottomPlugTop - y1715) / (y6792 - ySurface)) * 100}%`,
                              background:
                                'linear-gradient(180deg, rgba(138,118,68,0.85) 0%, rgba(107,90,50,0.9) 100%)'
                            }}
                          />
                        )}

                        {/* 72 PCF Upper Bentonite Abandonment Mud (1,615' -> 50') */}
                        {wellboreState.mudSpottedUpper && (
                          <div
                            className="absolute left-[4%] right-[4%] transition-all duration-700"
                            style={{
                              top: `${((y50 - ySurface) / (y6792 - ySurface)) * 100}%`,
                              height: `${((yBfwPlugTop - y50) / (y6792 - ySurface)) * 100}%`,
                              background:
                                'linear-gradient(180deg, rgba(138,118,68,0.85) 0%, rgba(107,90,50,0.9) 100%)'
                            }}
                          />
                        )}

                        {/* BOTTOM CLASS G HYDROCARBON CEMENT PLUG (6,024' -> bottomPlugTopFt OR Bridged atop Fish!) */}
                        {wellboreState.bottomPlugPumpedCf > 0 && (
                          <div
                            className="absolute left-0 right-0 transition-all duration-700 border-t-2"
                            style={{
                              top: `${((yBottomPlugTop - ySurface) / (y6792 - ySurface)) * 100}%`,
                              height: `${Math.max(
                                1.5,
                                (((isFishBridged ? yFishDepth : y6024) - yBottomPlugTop) / (y6792 - ySurface)) * 100
                              )}%`,
                              borderColor: isFishBridged
                                ? '#ED4E33'
                                : isChanneled
                                  ? '#00B0DA'
                                  : isUnderfilled
                                    ? '#ED4E33'
                                    : '#779A3E',
                              background: isFishBridged
                                ? 'repeating-linear-gradient(135deg, #991b1b 0px, #991b1b 6px, #475569 6px, #475569 11px)'
                                : isChanneled
                                  ? 'repeating-linear-gradient(135deg, #64748b 0px, #64748b 6px, #0284c7 6px, #0284c7 11px)'
                                  : isUnderfilled
                                    ? 'linear-gradient(180deg, #b91c1c 0%, #7f1d1d 100%)'
                                    : 'linear-gradient(180deg, #94a3b8 0%, #64748b 100%)'
                            }}
                          />
                        )}

                        {/* UNRETRIEVED FISH OBSTRUCTION INSIDE CASING (Visible in Terminator 3 Cutaway!) */}
                        {wellboreState.activeFishType !== 'none' && wellboreState.fishStatus !== 'retrieved' && (
                          <div
                            className="absolute -left-2 -right-2 h-3.5 rounded bg-[#BB2031] border-2 border-[#FDB515] shadow-lg flex items-center justify-center text-[7px] font-mono font-bold text-white"
                            style={{
                              top: `${((yFishDepth - ySurface) / (y6792 - ySurface)) * 100}%`
                            }}
                          >
                            FISH
                          </div>
                        )}

                        {/* BOFW BALANCED INSIDE PLUG (1,715' -> bfwPlugTopFt) */}
                        {wellboreState.bfwPlugBalancedCf > 0 && (
                          <div
                            className="absolute left-0 right-0 transition-all duration-700 border-t-2 border-[#779A3E]"
                            style={{
                              top: `${((yBfwPlugTop - ySurface) / (y6792 - ySurface)) * 100}%`,
                              height: `${Math.max(1.5, ((y1715 - yBfwPlugTop) / (y6792 - ySurface)) * 100)}%`,
                              background: isFrac
                                ? 'repeating-linear-gradient(45deg, #dc2626 0px, #dc2626 5px, #64748b 5px, #64748b 10px)'
                                : 'linear-gradient(180deg, #779A3E 0%, #5b782d 100%)'
                            }}
                          />
                        )}

                        {/* 50' SURFACE PLUG INSIDE 5-1/2" */}
                        {wellboreState.surfacePlugPumpedCf > 0 && (
                          <div
                            className="absolute left-0 right-0 transition-all duration-700 border-t-2 border-[#FDB515]"
                            style={{
                              top: `${((ySurfPlugTop - ySurface) / (y6792 - ySurface)) * 100}%`,
                              height: `${Math.max(1.8, ((y50 - ySurfPlugTop) / (y6792 - ySurface)) * 100)}%`,
                              background: 'linear-gradient(180deg, #cbd5e1 0%, #64748b 100%)'
                            }}
                          />
                        )}

                        {/* 2-3/8" MOVABLE TUBING STRING */}
                        {wellboreState.tubingDepthFt > 0 && (
                          <div
                            className="absolute left-[38%] w-[24%] bg-gradient-to-r from-[#94a3b8] via-[#f1f5f9] to-[#475569] transition-all duration-700 shadow"
                            style={{
                              top: '0%',
                              height: `${Math.min(100, ((yTubingEnd - ySurface) / (y6792 - ySurface)) * 100)}%`
                            }}
                          />
                        )}
                      </div>

                      {/* 3. OUTSIDE ANNULUS EFFECTS (1,715' BOFW SQUEEZE, FRAC CRACKS & 50' BACKSIDE RETURNS) */}
                      {/* 1,715' Squeeze Annular Cement Wings Outside 5-1/2" Casing */}
                      {wellboreState.bfwSqueezeCf > 0 && (
                        <>
                          <div
                            className="absolute transition-all duration-700 rounded-l"
                            style={{
                              left: '41.5%',
                              width: '5.0%',
                              top: `${yBfwPlugTop}%`,
                              height: `${Math.max(2.2, y1715 - yBfwPlugTop)}%`,
                              background: isFrac ? 'rgba(237,78,51,0.85)' : 'rgba(119,154,62,0.85)'
                            }}
                          />
                          <div
                            className="absolute transition-all duration-700 rounded-r"
                            style={{
                              left: '53.5%',
                              width: '5.0%',
                              top: `${yBfwPlugTop}%`,
                              height: `${Math.max(2.2, y1715 - yBfwPlugTop)}%`,
                              background: isFrac ? 'rgba(237,78,51,0.85)' : 'rgba(119,154,62,0.85)'
                            }}
                          />
                        </>
                      )}

                      {/* 1,715' Radial Perforation Flash Indicators */}
                      {wellboreState.perfs1715Shot && (
                        <div
                          style={{ top: `${y1715}%` }}
                          className="absolute left-[38%] right-[38%] -translate-y-1/2 flex items-center justify-between"
                        >
                          <div className="w-8 h-1.5 bg-[#FDB515] rounded-full shadow-[0_0_10px_#FDB515]" />
                          <div className="w-8 h-1.5 bg-[#FDB515] rounded-full shadow-[0_0_10px_#FDB515]" />
                        </div>
                      )}

                      {/* FORMATION FRACTURE CRACKS IF SQUEEZE PSI > 1,850 PSI */}
                      {isFrac && (
                        <div
                          style={{ top: `${y1715 - 1}%` }}
                          className="absolute left-[22%] right-[22%] flex items-center justify-between"
                        >
                          <div className="px-2 py-1 rounded bg-[#BB2031] border border-[#ED4E33] text-[10px] font-mono font-bold text-white shadow-lg">
                            ▲ FRACTURE &gt; 1,850 PSI!
                          </div>
                          <div className="px-2 py-1 rounded bg-[#BB2031] border border-[#ED4E33] text-[10px] font-mono font-bold text-white shadow-lg">
                            SANDSTONE BROKEN ▲
                          </div>
                        </div>
                      )}

                      {/* 50' BACKSIDE ANNULUS CEMENT RETURNS */}
                      {wellboreState.backsideReturns && (
                        <>
                          <div
                            className="absolute rounded-t bg-[#FDB515]/85 border border-white/50"
                            style={{ left: '43.4%', width: '3.1%', top: `${ySurface}%`, height: `${Math.max(2.5, y50 - ySurface + 2.2)}%` }}
                          />
                          <div
                            className="absolute rounded-t bg-[#FDB515]/85 border border-white/50"
                            style={{ left: '53.5%', width: '3.1%', top: `${ySurface}%`, height: `${Math.max(2.5, y50 - ySurface + 2.2)}%` }}
                          />
                        </>
                      )}

                      {/* Surface Cellar Water/Slurry Overflow Visual Splash + Alert when over-pumped */}
                      {(wellboreState.waterOverflowBbls || 0) > 0 && !wellboreState.siteRestored && (
                        <>
                          <div
                            style={{ top: `${ySurface - 0.8}%` }}
                            className="absolute left-[34%] right-[34%] h-3 rounded-full bg-gradient-to-r from-transparent via-[#00B0DA]/90 to-transparent border-y border-white/60 shadow-[0_0_14px_#00B0DA]"
                          />
                          <div
                            style={{ top: `${Math.max(15, ySurface - 4.5)}%` }}
                            className="absolute left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg bg-[#BB2031]/95 border-2 border-[#00B0DA] font-mono text-[10px] font-bold text-white shadow-2xl whitespace-nowrap"
                          >
                            ▲ CELLAR OVERFLOW: +{wellboreState.waterOverflowBbls} bbl WATER DISPLACED OUT SURFACE!
                          </div>
                        </>
                      )}

                      {/* Live CalGEM PPT Tag Weight Caliper Marker Line at Tagged Depth */}
                      {(wellboreState.bottomPlugTagged || wellboreState.bfwTagged) && (
                        <div
                          style={{ top: `${yTubingEnd}%` }}
                          className="absolute left-[31%] right-[31%] -translate-y-1/2 flex items-center justify-between pointer-events-none"
                        >
                          <div
                            className={`px-2 py-0.5 rounded font-mono text-[9px] font-bold border shadow-lg whitespace-nowrap ${
                              wellboreState.tagTestPassed
                                ? 'bg-[#1D2E20] border-[#779A3E] text-[#779A3E]'
                                : 'bg-[#3A1419] border-[#ED4E33] text-[#ED4E33]'
                            }`}
                          >
                            TAG @ {wellboreState.tubingDepthFt.toLocaleString()}&apos; · {wellboreState.tagWeightLbs.toLocaleString()} lb
                          </div>
                          <div
                            className="flex-1 border-t-2 border-dashed mx-1"
                            style={{ borderColor: wellboreState.tagTestPassed ? '#779A3E' : '#ED4E33' }}
                          />
                        </div>
                      )}

                      {/* Exposed Gas Perforation Leak Warning when TOC > 5,510' OR Bridged on Fish */}
                      {(wellboreState.bottomPlugPumpedCf === 0 ||
                        wellboreState.bottomPlugTopFt > 5510 ||
                        isFishBridged) &&
                        !wellboreState.siteRestored && (
                          <div
                            style={{ top: `${y5510}%` }}
                            className="absolute left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-[#BB2031]/95 border border-[#FDB515] font-mono text-[10px] font-bold text-[#FDB515] shadow-xl whitespace-nowrap"
                          >
                            {isFishBridged
                              ? `✕ CEMENT BRIDGED ON FISH @ ${wellboreState.fishDepthFt.toLocaleString()}' — 5,510' PERFS UNSEALED!`
                              : `▲ GAS MIGRATING FROM EXPOSED 5,510'–6,000' PERFS!`}
                          </div>
                        )}

                      {/* Tubing Cemented / Stuck in Hole Warning */}
                      {wellboreState.tubingStuckInCement && (
                        <div
                          style={{ top: `${Math.max(28, yBottomPlugTop - 4)}%` }}
                          className="absolute left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-[#BB2031] border-2 border-[#FDB515] font-mono text-[10px] font-bold text-white shadow-2xl whitespace-nowrap"
                        >
                          ✕ TUBING CEMENTED IN HOLE! (OVER-FILLED)
                        </div>
                      )}

                      {/* Water Displacement Callout */}
                      <div
                        style={{ top: `${Math.max(23, yWaterTop)}%` }}
                        className={`absolute right-3 bg-[#161F27]/95 rounded-lg px-2.5 py-1.5 shadow-xl max-w-[195px] border ${
                          (wellboreState.waterOverflowBbls || 0) > 0 ? 'border-[#ED4E33]' : 'border-[#00B0DA]'
                        }`}
                      >
                        <div className="font-mono text-[9px] text-[#00B0DA] font-bold uppercase">
                          WATER COLUMN LEVEL
                        </div>
                        <div className="font-mono text-xs font-bold text-white tabular-nums">
                          {(wellboreState.waterOverflowBbls || 0) > 0
                            ? `SPILL +${wellboreState.waterOverflowBbls} bbl!`
                            : wellboreState.waterFluidLevelFt === 0
                              ? 'AT SURFACE (RETURNS OK)'
                              : `${wellboreState.waterFluidLevelFt.toLocaleString()} ft GL (RISING ▲)`}
                        </div>
                      </div>

                      {/* Bottom Plug TOC & Tag Weight Caliper Callout */}
                      {wellboreState.bottomPlugPumpedCf > 0 && (
                        <div
                          style={{ top: `${Math.max(28, Math.min(76, yBottomPlugTop - 2))}%` }}
                          className={`absolute right-3 rounded-lg px-2.5 py-1.5 shadow-xl border max-w-[220px] ${
                            isChanneled || isUnderfilled || wellboreState.tubingStuckInCement
                              ? 'bg-[#3A1419]/95 border-[#ED4E33]'
                              : 'bg-[#161F27]/95 border-[#779A3E]'
                          }`}
                        >
                          <div className="font-mono text-[9px] font-bold uppercase text-[#FDB515]">
                            {wellboreState.bottomPlugTagged ? 'CALIPER TAG DEPTH' : 'EXACT BOTTOM PLUG TOC'}
                          </div>
                          <div className="font-mono text-xs font-bold text-white tabular-nums">
                            TOC: {wellboreState.bottomPlugTopFt.toLocaleString()} ft ({wellboreState.bottomPlugPumpedCf} CF)
                          </div>
                          <div
                            className={`font-mono text-[10px] font-bold mt-0.5 ${
                              isChanneled ||
                              isUnderfilled ||
                              wellboreState.tubingStuckInCement ||
                              (wellboreState.bottomPlugTagged && !wellboreState.tagTestPassed)
                                ? 'text-[#ED4E33]'
                                : 'text-[#779A3E]'
                            }`}
                          >
                            {isChanneled
                              ? '✕ WATER CHANNELED · SOFT PLUG!'
                              : wellboreState.tubingStuckInCement
                                ? '✕ OVER-FILLED · TUBING STUCK!'
                                : isUnderfilled
                                  ? wellboreState.bottomPlugTopFt > 5510
                                    ? '✕ PERFS EXPOSED (>5,510\')!'
                                    : '✕ SHORT OF 5,410\' CAP'
                                  : wellboreState.bottomPlugTagged
                                    ? wellboreState.tagTestPassed
                                      ? `✓ HARD TAG: ${wellboreState.tagWeightLbs.toLocaleString()} lb PASS`
                                      : `✕ TAG FAIL: ${wellboreState.tagWeightLbs.toLocaleString()} lb (<3,000 lb)`
                                    : '✓ COVERS 5,510\' PERFS + 100\' CAP'}
                          </div>
                        </div>
                      )}

                      {/* 6-FOOT CUTOFF / WELDED "00197" PLATE & CLEAN RESTORED FIELD PHOTO INSET */}
                      {(wellboreState.casingCutAt6Ft || wellboreState.siteRestored) && (
                        <div className="absolute top-3 right-3 w-52 rounded-xl overflow-hidden border-2 border-[#779A3E] bg-[#161F27] shadow-2xl pointer-events-auto">
                          <img
                            src={
                              wellboreState.siteRestored
                                ? WELL_ABD_IMAGES.abandonedRight
                                : WELL_ABD_IMAGES.weldedPlate
                            }
                            alt={
                              wellboreState.siteRestored
                                ? 'Properly restored California field'
                                : '6-foot casing cutoff with tack-welded 00197 steel plate'
                            }
                            referrerPolicy="no-referrer"
                            className="w-full h-28 object-cover"
                          />
                          <div className="p-2 font-mono text-[10px]">
                            <div className="text-[#779A3E] font-bold">
                              {wellboreState.siteRestored
                                ? '✓ OG159 FIELD RESTORED'
                                : '✓ CUT 6\' + PLATE "00197"'}
                            </div>
                            <div className="text-[#DDD5C7] text-[9px] mt-0.5">
                              {wellboreState.siteRestored
                                ? 'Zero pipes or concrete left behind.'
                                : 'Witnessed 6 ft below grade prior to backfill.'}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* SUB-VIEW B: PHOTOREALISTIC FISHING LAB ("ANYTHING IS A FISH") */}
            {/* ------------------------------------------------------------- */}
            {subView === 'fishing' && !showTopDownLook && (
              <div
                style={{
                  width: `${Math.round(980 * (zoomPct / 100))}px`,
                  minWidth: `${Math.round(980 * (zoomPct / 100))}px`
                }}
                className="mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 transition-all duration-150"
              >
                {/* Left: Live Underground Cutaway with Step-by-Step Wireline/Workstring Lowering */}
                <div className="md:col-span-6 relative rounded-2xl overflow-hidden border border-[#526370]/60 bg-[#151D24] shadow-2xl">
                  <img
                    src={WELL_ABD_IMAGES.subsurfaceCutaway}
                    alt="Terminator 3 fishing operation underground cutaway"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />

                  {/* Live Wireline / Workstring Depth Bar Descending Inside 5-1/2" Casing */}
                  {(wellboreState.fishingToolDepthFt > 0 || wellboreState.fishStatus === 'retrieved') && (
                    <div
                      className="absolute left-[48.0%] w-[4.0%] bg-gradient-to-r from-[#94a3b8] via-[#ffffff] to-[#64748b] transition-all duration-500"
                      style={{
                        top: `${ySurface}%`,
                        height: `${Math.max(
                          3,
                          wellboreState.fishStatus === 'retrieved'
                            ? 6
                            : Math.min(yFishDepth - ySurface - 1.5, Math.max(3, yToolDepth - ySurface))
                        )}%`
                      }}
                    >
                      {/* Active Fishing Tool Head */}
                      <div className="absolute -bottom-3 -left-3 -right-3 h-5 rounded bg-[#FDB515] border border-slate-900 flex items-center justify-center text-[8px] font-mono font-bold text-slate-900 shadow-lg whitespace-nowrap">
                        {wellboreState.fishStatus === 'engaged'
                          ? 'LATCHED'
                          : wellboreState.fishStatus === 'retrieved'
                            ? 'PULLED'
                            : `${wellboreState.fishingToolDepthFt.toLocaleString()}'`}
                      </div>
                    </div>
                  )}

                  {/* Stuck Fish Marker inside Wellbore */}
                  {wellboreState.activeFishType !== 'none' && (
                    <div
                      className="absolute left-[42%] right-[42%] transition-all duration-700 flex items-center justify-center"
                      style={{
                        top: `${
                          wellboreState.fishStatus === 'retrieved'
                            ? ySurface + 5
                            : yFishDepth
                        }%`
                      }}
                    >
                      <div
                        className={`px-2 py-1 rounded-lg border-2 font-mono text-[10px] font-bold shadow-xl whitespace-nowrap ${
                          wellboreState.fishStatus === 'retrieved'
                            ? 'bg-[#779A3E] border-white text-white'
                            : wellboreState.fishStatus === 'engaged'
                              ? 'bg-[#00B0DA] border-white text-slate-900'
                              : wellboreState.fishStatus === 'missed'
                                ? 'bg-[#BB2031] border-[#FDB515] text-white'
                                : 'bg-[#ED4E33] border-[#FDB515] text-white'
                        }`}
                      >
                        {wellboreState.fishStatus === 'retrieved'
                          ? `✓ PULLED: ${activeFish.nickname}`
                          : wellboreState.fishStatus === 'engaged'
                            ? `LATCHED @ ${wellboreState.fishDepthFt.toLocaleString()}': PULL OUT!`
                            : `FISH @ ${wellboreState.fishDepthFt.toLocaleString()}': ${activeFish.nickname}`}
                      </div>
                    </div>
                  )}

                  {/* Step-by-Step Live Wireline Lowering Bar Overlay at Bottom of Cutaway */}
                  <div className="absolute bottom-3 left-3 right-3 bg-[#161F27]/95 border border-[#526370]/80 rounded-xl p-2.5 space-y-2 shadow-2xl">
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="text-[#FDB515] font-bold">
                        STEP-BY-STEP FISHING DEPLOYMENT (LINE DEPTH: {wellboreState.fishingToolDepthFt.toLocaleString()}&apos; / {wellboreState.fishDepthFt.toLocaleString()}&apos;)
                      </span>
                      <span className="text-[#00B0DA] uppercase font-bold">{wellboreState.fishStatus}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={Math.max(1000, wellboreState.fishDepthFt || 3250)}
                      step={50}
                      value={wellboreState.fishingToolDepthFt}
                      onChange={(e) => {
                        const nextDepth = parseInt(e.target.value, 10);
                        setWellboreState((prev) => ({
                          ...prev,
                          fishingToolDepthFt: nextDepth,
                          fishStatus:
                            prev.activeFishType === 'none'
                              ? 'none'
                              : prev.fishStatus === 'retrieved'
                                ? 'retrieved'
                                : nextDepth > 0
                                  ? 'running'
                                  : 'downhole'
                        }));
                      }}
                      className="w-full accent-[#FDB515] cursor-pointer"
                    />
                    <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
                      <button
                        onClick={() => {
                          audioSynth.playRamActuation();
                          const targetFish = wellboreState.activeFishType === 'none' ? FISH_CATALOG[0] : activeFish;
                          setWellboreState((prev) => ({
                            ...prev,
                            activeFishType: prev.activeFishType === 'none' ? targetFish.id : prev.activeFishType,
                            fishDepthFt: prev.activeFishType === 'none' ? targetFish.depthFt : prev.fishDepthFt,
                            fishingToolDepthFt: prev.activeFishType === 'none' ? targetFish.depthFt : prev.fishDepthFt,
                            fishStatus: 'running',
                            fishingFeedback: `Step 2: Lowered ${activeFishingTool.name} on wireline/workstring to ${(prev.activeFishType === 'none' ? targetFish.depthFt : prev.fishDepthFt).toLocaleString()}' — ready to engage & latch!`
                          }));
                        }}
                        className="py-1.5 px-2 rounded-lg bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-bold"
                      >
                        2. Lower to Fish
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
                              ? `Step 3 LATCHED! ${activeFishingTool.name} engaged ${activeFish.nickname} @ ${prev.fishDepthFt.toLocaleString()}' — now Pull Out of Hole!`
                              : `${res.title}: ${res.explanation}`
                          }));
                        }}
                        className="py-1.5 px-2 rounded-lg bg-[#FDB515] hover:bg-[#e5a312] text-slate-900 font-bold"
                      >
                        3. Latch / Engage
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
                              fishingFeedback: `Step 4 COMPLETE: Pulled ${activeFish.nickname} to surface! 5-1/2" casing is clear for CalGEM balanced cement plugs.`
                            }));
                          } else {
                            audioSynth.playWarningBeep();
                            setWellboreState((prev) => ({
                              ...prev,
                              fishingFeedback: 'Lower the tool to fish depth (Step 2) and Latch/Engage (Step 3) before pulling out of hole!'
                            }));
                          }
                        }}
                        className="py-1.5 px-2 rounded-lg bg-[#779A3E] hover:bg-[#688835] text-white font-bold"
                      >
                        4. Pull Out (POOH)
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right: Selected Fishing Tool Authentic Photograph + 3D Cross-Section Launch */}
                <div className="md:col-span-6 space-y-3">
                  <div className="rounded-2xl overflow-hidden border border-[#526370]/60 bg-[#243340] shadow-2xl">
                    <div className="relative bg-[#141C23]">
                      <img
                        src={activeFishingTool.photoUrl}
                        alt={activeFishingTool.photoCaption}
                        referrerPolicy="no-referrer"
                        className="w-full h-72 object-cover"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#161F27]/90 border border-[#FDB515]/60 font-mono text-[10px] text-[#FDB515] font-bold">
                        {activeFishingTool.name.toUpperCase()}
                      </div>
                      <button
                        onClick={() => {
                          audioSynth.playSwitchClick();
                          setWellboreState((prev) => ({
                            ...prev,
                            subView: 'fishing',
                            cameraPreset: 'fishing_closeup'
                          }));
                          onSwitchTo3DAR();
                        }}
                        className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-[#00B0DA] hover:bg-[#00c4f2] text-slate-900 font-bold text-xs flex items-center gap-1.5 shadow-xl"
                      >
                        <Box className="w-3.5 h-3.5" />
                        <span>Open 3D Cross-Section Fishing View</span>
                      </button>
                    </div>
                    <div className="p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="font-mono text-[10px] text-[#00B0DA] uppercase">
                            SELECTED FISHING ASSEMBLY
                          </div>
                          <h3 className="font-serif font-bold text-base text-white">
                            {activeFishingTool.name}
                          </h3>
                        </div>
                        <span className="font-mono text-[10px] text-[#FDB515] font-bold">
                          {activeFishingTool.mechanism}
                        </span>
                      </div>
                      <p className="text-xs text-[#EBF1F5]/85 leading-relaxed">
                        {activeFishingTool.howItWorks}
                      </p>
                      <p className="text-[10px] font-mono text-[#DDD5C7]">
                        {activeFishingTool.photoCaption}
                      </p>
                      <div className="p-3 rounded-xl bg-[#1D2731] border border-[#526370]/40 text-xs space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-[#ED4E33] font-bold uppercase">
                            CROSS-SECTION ENGAGEMENT CUTAWAY (5-1/2&quot; CASING)
                          </span>
                          <span className="font-mono text-[10px] text-[#00B0DA] font-bold">
                            {wellboreState.fishStatus === 'retrieved'
                              ? 'LATCHED & PULLED'
                              : wellboreState.fishStatus === 'missed'
                                ? 'MISMATCH BOUNCE'
                                : `DEPTH ${activeFish.depthFt.toLocaleString()}'`}
                          </span>
                        </div>
                        {/* Interactive Cross-Section Casing Cutaway Diagram */}
                        <div className="flex items-center gap-3 bg-[#141C23] p-2.5 rounded-lg border border-[#526370]/40">
                          <svg viewBox="0 0 140 120" className="w-28 h-24 shrink-0">
                            {/* 5-1/2" Steel Casing Cutaway Walls */}
                            <rect x="20" y="4" width="12" height="112" fill="#526370" />
                            <rect x="108" y="4" width="12" height="112" fill="#526370" />
                            <rect x="32" y="4" width="76" height="112" fill="#0F171E" />
                            {/* Workstring & Fishing Assembly */}
                            <rect x="65" y="4" width="10" height="32" fill="#CBD5E1" />
                            {activeFishingTool.id === 'overshot' && (
                              <g>
                                <path d="M50 36 H90 V68 L82 76 V56 H58 V76 L50 68 Z" fill="#FDB515" />
                                <line x1="58" y1="45" x2="82" y2="49" stroke="#161F27" strokeWidth="3" />
                                <line x1="58" y1="53" x2="82" y2="57" stroke="#161F27" strokeWidth="3" />
                              </g>
                            )}
                            {activeFishingTool.id === 'magnet_basket' && (
                              <g>
                                <rect x="48" y="36" width="44" height="28" rx="3" fill="#ED4E33" />
                                <rect x="52" y="62" width="36" height="6" fill="#FDB515" />
                                <path d="M54 74 Q70 84 86 74" fill="none" stroke="#00B0DA" strokeWidth="2.5" strokeDasharray="3 2" />
                              </g>
                            )}
                            {activeFishingTool.id === 'spear' && (
                              <g>
                                <polygon points="62,36 78,36 73,76 67,76" fill="#ED4E33" />
                                <rect x="56" y="48" width="6" height="18" fill="#FDB515" />
                                <rect x="78" y="48" width="6" height="18" fill="#FDB515" />
                              </g>
                            )}
                            {activeFishingTool.id === 'wireline_grab' && (
                              <g>
                                <rect x="58" y="36" width="24" height="12" fill="#FDB515" />
                                <line x1="60" y1="48" x2="60" y2="78" stroke="#CBD5E1" strokeWidth="4" />
                                <line x1="80" y1="48" x2="80" y2="78" stroke="#CBD5E1" strokeWidth="4" />
                                <polyline points="60,64 68,58" stroke="#00B0DA" strokeWidth="3" />
                                <polyline points="80,64 72,58" stroke="#00B0DA" strokeWidth="3" />
                              </g>
                            )}
                            {activeFishingTool.id === 'junk_mill' && (
                              <g>
                                <rect x="48" y="36" width="44" height="28" fill="#ED4E33" />
                                <polygon points="48,64 56,74 64,64 72,74 80,64 88,74 92,64" fill="#FDB515" />
                              </g>
                            )}
                            {/* Target Fish Seated Below */}
                            <rect
                              x="54"
                              y={wellboreState.fishStatus === 'retrieved' ? 62 : 84}
                              width="32"
                              height="24"
                              rx="4"
                              fill={wellboreState.fishStatus === 'retrieved' ? '#779A3E' : '#ED4E33'}
                              stroke="#FDB515"
                              strokeWidth="2"
                            />
                            <text x="70" y={wellboreState.fishStatus === 'retrieved' ? 78 : 100} textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">
                              FISH
                            </text>
                          </svg>
                          <div className="min-w-0 flex-1">
                            <div className="font-serif font-bold text-white">{activeFish.name}</div>
                            <p className="text-[11px] text-[#DDD5C7] mt-1">{activeFish.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* SUB-VIEW C: PHOTOREALISTIC TOOLS, RIGS & WELL TYPES WORKSHOP  */}
            {/* ------------------------------------------------------------- */}
            {subView === 'tools_encyclopedia' && (
              <div
                style={{
                  width: `${Math.round(980 * (zoomPct / 100))}px`,
                  minWidth: `${Math.round(980 * (zoomPct / 100))}px`
                }}
                className="mx-auto transition-all duration-150"
              >
                <div className="rounded-2xl overflow-hidden border border-[#526370]/60 bg-[#243340] shadow-2xl">
                  {/* Large Photorealistic Hero Photo with Live Interactive Engineering Overlay */}
                  <div className="relative bg-[#141C23]">
                    <img
                      src={selectedTool.photoUrl}
                      alt={selectedTool.photoCaption}
                      referrerPolicy="no-referrer"
                      className="w-full max-h-[540px] object-contain mx-auto block"
                    />

                    {/* Reactive Animated Visual Effects on Top of Real Tool Photo When Actuated */}
                    {wellboreState.encyclopediaActionActive && (
                      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                        {selectedTool.id === 'perforating_gun' && (
                          <div className="w-full px-10 flex items-center justify-between">
                            <div className="h-2 w-1/3 bg-gradient-to-l from-[#FDB515] via-[#ED4E33] to-transparent rounded-full shadow-[0_0_24px_#ED4E33]" />
                            <div className="px-3 py-1.5 rounded-lg bg-[#BB2031]/95 border border-[#FDB515] font-mono text-xs font-bold text-white shadow-xl">
                              4 SHAPED-CHARGE JETS FIRED @ 1,715&apos;
                            </div>
                            <div className="h-2 w-1/3 bg-gradient-to-r from-[#FDB515] via-[#ED4E33] to-transparent rounded-full shadow-[0_0_24px_#ED4E33]" />
                          </div>
                        )}
                        {selectedTool.id !== 'perforating_gun' && (
                          <div className="px-4 py-2 rounded-xl bg-[#161F27]/95 border-2 border-[#779A3E] font-mono text-xs font-bold text-[#779A3E] shadow-2xl flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 shrink-0" />
                            <span>ACTIVE: {selectedTool.activeTelemetry}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Top Left Real Photo Badge */}
                    <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-[#161F27]/90 border border-[#526370]/70">
                      <div className="font-mono text-[10px] text-[#00B0DA] font-bold uppercase">
                        {selectedTool.shortTag} · {selectedTool.regulatoryRef}
                      </div>
                      <div className="font-serif font-bold text-sm text-white">{selectedTool.name}</div>
                    </div>

                    {/* Top Right Quick Actuate & 3D Interactive Mode Triggers Right on Stage */}
                    <div className="absolute top-3 right-3 flex items-center gap-2">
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
                        className="px-3 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-xl bg-[#00B0DA] hover:bg-[#00c4f2] text-slate-900"
                      >
                        <Box className="w-3.5 h-3.5" />
                        <span>Use Tool in 3D</span>
                      </button>

                      <button
                        onClick={() => {
                          const next = !wellboreState.encyclopediaActionActive;
                          if (next) {
                            if (selectedTool.id === 'perforating_gun') audioSynth.playPerfBlast();
                            else audioSynth.playRamActuation();
                          } else {
                            audioSynth.playSwitchClick();
                          }
                          setWellboreState((prev) => ({
                            ...prev,
                            encyclopediaActionActive: next
                          }));
                        }}
                        className={`px-3.5 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-xl transition-all ${
                          wellboreState.encyclopediaActionActive
                            ? 'bg-[#ED4E33] text-white'
                            : 'bg-[#779A3E] hover:bg-[#688835] text-white'
                        }`}
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>
                          {wellboreState.encyclopediaActionActive
                            ? 'Reset Mechanism'
                            : selectedTool.actionLabel}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Bottom Engineering Telemetry Bar */}
                  <div className="p-4 bg-[#1D2731] border-t border-[#526370]/50 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="font-mono text-[10px] text-[#00B0DA] font-bold uppercase block">
                        WHAT IT DOES
                      </span>
                      <p className="text-[#EBF1F5]/90 mt-1 leading-relaxed">{selectedTool.whatItDoes}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-[#779A3E] font-bold uppercase block">
                        HOW IT IS USED IN TERMINATOR 3 P&amp;A
                      </span>
                      <p className="text-[#EBF1F5]/90 mt-1 leading-relaxed">{selectedTool.howItsUsed}</p>
                    </div>
                    <div className="bg-[#243340] p-3 rounded-xl border border-[#526370]/50 font-mono">
                      <span className="text-[10px] text-[#FDB515] font-bold uppercase block">
                        LIVE MECHANISM STATUS
                      </span>
                      <div className="text-xs text-white font-bold mt-1">
                        {wellboreState.encyclopediaActionActive
                          ? selectedTool.activeTelemetry
                          : selectedTool.idleTelemetry}
                      </div>
                      <div className="text-[10px] text-[#DDD5C7] mt-1.5">{selectedTool.photoCaption}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* SUB-VIEW D: LIVE EMERGENCY & MUSCLE-MEMORY RIG SIMULATOR      */}
            {/* ------------------------------------------------------------- */}
            {subView === 'emergency_drills' && (() => {
              const em = wellboreState.emergencyState || INITIAL_EMERGENCY_STATE;
              const isKickActive =
                em.activeScenario === 'gas_kick_swab' &&
                em.status === 'active' &&
                (em.controls.bopRamLever !== 'closed' || em.controls.tiwValve !== 'closed' || em.controls.chokeTurns < 90);
              const isH2SActive =
                em.activeScenario === 'h2s_sour_release' &&
                em.status === 'active' &&
                (!em.controls.esdPressed || em.controls.bopRamLever !== 'closed' || em.controls.ventDiverter !== 'flare_contain');
              const isFracActive =
                em.activeScenario === 'bofw_frac_lost_circ' &&
                em.status === 'active' &&
                (em.controls.pumpThrottleBpm > 0.2 || em.controls.circManifold !== 'hesitation');
              const isOverfillActive =
                em.activeScenario === 'cement_overfill_stuck' &&
                em.status === 'active' &&
                em.controls.hoistBrake !== 'pull_free';
              const isScpActive =
                em.activeScenario === 'trapped_pressure_scp' &&
                em.status === 'active' &&
                (em.controls.bopRamLever !== 'closed' || em.controls.chokeTurns > 75);

              return (
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  {/* Left Zone: Live Reacting Terminator 3 Subsurface Cutaway */}
                  <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#526370]/60 bg-[#151D24] shadow-2xl">
                    <img
                      src={WELL_ABD_IMAGES.subsurfaceCutaway}
                      alt="Terminator 3 live emergency response subsurface cutaway"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block"
                    />
                    <div className="absolute inset-0 pointer-events-none">
                      {/* Active Gas Kick Plume Racing Up Casing */}
                      {isKickActive && (
                        <>
                          <div
                            className="absolute left-[47.2%] w-[5.6%] bg-gradient-to-t from-[#ED4E33]/85 via-[#FDB515]/80 to-[#ED4E33]/70 flex flex-col items-center justify-around py-2"
                            style={{ top: `${ySurface}%`, height: `${y6000 - ySurface}%` }}
                          >
                            {[0, 1, 2, 3, 4, 5].map((n) => (
                              <span key={n} className="text-xs font-bold text-white animate-bounce" style={{ animationDelay: `${n * 110}ms` }}>
                                ▲
                              </span>
                            ))}
                          </div>
                          <div
                            style={{ top: `${ySurface - 5}%` }}
                            className="absolute left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg bg-[#BB2031] border border-[#FDB515] font-mono text-[10px] font-bold text-white shadow-xl whitespace-nowrap"
                          >
                            ▲ GAS KICK RISING · PIT +{em.pitGainBbls.toFixed(1)} bbl!
                          </div>
                        </>
                      )}

                      {/* Active H2S Sour Gas Vapor Cloud at Surface Cellar */}
                      {isH2SActive && (
                        <div
                          style={{ top: `${Math.max(8, ySurface - 11)}%` }}
                          className="absolute left-[18%] right-[18%] py-4 rounded-2xl bg-[#D9E021]/45 border-2 border-[#FDB515] flex items-center justify-center shadow-2xl"
                        >
                          <span className="px-3 py-1 rounded-lg bg-[#161F27]/95 font-mono text-[11px] font-bold text-[#FDB515]">
                            ▲ TOXIC H₂S CLOUD: {em.h2sPpm} PPM AT CELLAR!
                          </span>
                        </div>
                      )}

                      {/* Active BOFW Formation Fracture Cracks at 1,715' */}
                      {isFracActive && (
                        <div
                          style={{ top: `${y1715}%` }}
                          className="absolute left-[14%] right-[14%] -translate-y-1/2 flex items-center justify-between"
                        >
                          <div className="h-2 w-24 bg-[#ED4E33] rounded-full shadow-[0_0_14px_#ED4E33]" />
                          <span className="px-2.5 py-1 rounded bg-[#BB2031] border border-[#FDB515] font-mono text-[10px] font-bold text-white whitespace-nowrap">
                            FRAC {em.pumpPsi} PSI @ 1,715&apos;
                          </span>
                          <div className="h-2 w-24 bg-[#ED4E33] rounded-full shadow-[0_0_14px_#ED4E33]" />
                        </div>
                      )}

                      {/* Active Overfill & Stuck Pipe Cellar Overflow */}
                      {isOverfillActive && (
                        <>
                          <div
                            style={{ top: `${ySurface - 1}%` }}
                            className="absolute left-[30%] right-[30%] h-3.5 rounded-full bg-[#00B0DA]/90 border border-white shadow-[0_0_16px_#00B0DA]"
                          />
                          <div
                            style={{ top: `${ySurface - 5.5}%` }}
                            className="absolute left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-[#BB2031] border border-[#00B0DA] font-mono text-[10px] font-bold text-white whitespace-nowrap"
                          >
                            CELLAR SPILL +{em.pitGainBbls.toFixed(1)} bbl · PIPE STUCK!
                          </div>
                        </>
                      )}

                      {/* Active Backside SCP Gas Migration */}
                      {isScpActive && (
                        <div
                          style={{ top: `${ySurface + 4}%` }}
                          className="absolute left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-[#BB2031] border border-[#FDB515] font-mono text-[10px] font-bold text-white whitespace-nowrap"
                        >
                          ▲ TRAPPED SCP: {em.casingPsi} PSI ON BACKSIDE!
                        </div>
                      )}

                      {/* Secured Confirmation Overlay */}
                      {em.status === 'secured' && (
                        <div
                          style={{ top: `${ySurface - 4}%` }}
                          className="absolute left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-xl bg-[#1D2E20]/95 border-2 border-[#779A3E] font-mono text-xs font-bold text-[#779A3E] shadow-2xl whitespace-nowrap"
                        >
                          ✓ WELL SECURED &amp; CONTAINED ({em.elapsedSeconds}s)
                        </div>
                      )}

                      {/* Live BOP & TIW Status Callout at Wellhead */}
                      <div className="absolute bottom-3 left-3 right-3 bg-[#161F27]/95 border border-[#526370]/70 rounded-xl px-3 py-2 font-mono text-[10px] flex flex-wrap items-center justify-between gap-2">
                        <span className={em.controls.bopRamLever === 'closed' ? 'text-[#779A3E] font-bold' : 'text-[#ED4E33] font-bold'}>
                          BOP: {em.controls.bopRamLever.toUpperCase()}
                        </span>
                        <span className={em.controls.tiwValve === 'closed' ? 'text-[#779A3E] font-bold' : 'text-[#FDB515] font-bold'}>
                          TIW: {em.controls.tiwValve.toUpperCase()}
                        </span>
                        <span className="text-[#00B0DA] font-bold">
                          CHOKE: {em.controls.chokeTurns}%
                        </span>
                        <span className="text-white font-bold">
                          PUMP: {em.controls.pumpThrottleBpm.toFixed(1)} BPM
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Zone: Full Tactile Rig-Floor Emergency Console */}
                  <div className="lg:col-span-7">
                    <TactileEmergencyConsole onSwitchTo3DAR={onSwitchTo3DAR} />
                  </div>
                </div>
              );
            })()}
          </div>

          {/* ================================================================= */}
          {/* COLLAPSIBLE LIVE EXCEL-STYLE TERMINATOR 3 CEMENTING CALCULATOR    */}
          {/* ================================================================= */}
          {subView === 'terminator3' && showCalcDrawer && !uiMinimized && (
            <aside className="w-80 xl:w-96 shrink-0 bg-[#1B252E] border-l border-[#526370]/60 flex flex-col overflow-y-auto pb-40 z-20">
              <div className="p-3 bg-[#243340] border-b border-[#526370]/50 flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] text-[#00B0DA] font-bold uppercase flex items-center gap-1.5">
                    <Calculator className="w-3.5 h-3.5" />
                    <span>Terminator 3 Excel Cement Sheet</span>
                  </div>
                  <div className="text-[11px] text-[#DDD5C7] mt-0.5">
                    Live volume, fill &amp; water rise linked to cutaway
                  </div>
                </div>
                <button
                  onClick={() => setShowCalcDrawer(false)}
                  className="p-1 rounded hover:bg-[#1D2731] text-[#DDD5C7] hover:text-white"
                  title="Collapse Excel Calculator"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 space-y-3 text-xs">
                {/* 5 Exact Preset Sheets from Terminator 3 P&A Program Page 2 */}
                <div className="flex flex-wrap gap-1">
                  {TERMINATOR_3_EXCEL_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => selectPreset(preset)}
                      className={`px-2 py-1 rounded text-[10px] font-mono font-bold transition-colors ${
                        activePresetId === preset.id
                          ? 'bg-[#3B7EA1] text-white'
                          : 'bg-[#243340] text-[#DDD5C7] hover:text-white'
                      }`}
                    >
                      {preset.shortLabel}
                    </button>
                  ))}
                </div>

                {/* Interval Summary */}
                <div className="p-2.5 rounded-lg bg-[#243340] border border-[#526370]/50">
                  <div className="font-serif font-bold text-xs text-white">{activePreset.label}</div>
                  <div className="text-[11px] text-[#DDD5C7] mt-0.5">{activePreset.intervalDesc}</div>
                  <div className="font-mono text-[10px] text-[#00B0DA] mt-1">
                    Cap Factor: {activePreset.capacityLabel}
                  </div>
                </div>

                {/* Editable Spreadsheet Input Cells */}
                <div className="grid grid-cols-3 gap-2 font-mono">
                  <div className="bg-[#161F27] p-2 rounded-lg border border-[#526370]/50">
                    <label className="text-[9px] text-[#DDD5C7] block uppercase">Sacks (sx)</label>
                    <input
                      type="number"
                      min={1}
                      max={1500}
                      value={sacks}
                      onChange={(e) => setSacks(Math.max(1, Number(e.target.value) || 0))}
                      className="w-full mt-1 bg-[#243340] border border-[#3B7EA1] rounded px-1.5 py-1 text-xs text-white font-bold tabular-nums"
                    />
                  </div>

                  <div className="bg-[#161F27] p-2 rounded-lg border border-[#526370]/50">
                    <label className="text-[9px] text-[#DDD5C7] block uppercase">Yield (cf/sk)</label>
                    <select
                      value={yieldCfPerSk}
                      onChange={(e) => setYieldCfPerSk(parseFloat(e.target.value))}
                      className="w-full mt-1 bg-[#243340] border border-[#3B7EA1] rounded px-1 py-1 text-[11px] text-white font-bold"
                    >
                      <option value={1.15}>1.15 (117#)</option>
                      <option value={1.34}>1.34 (111#)</option>
                      {activePreset.defaultYieldCfPerSk !== 1.15 &&
                        activePreset.defaultYieldCfPerSk !== 1.34 && (
                          <option value={activePreset.defaultYieldCfPerSk}>
                            {activePreset.defaultYieldCfPerSk.toFixed(2)} (Mix)
                          </option>
                        )}
                    </select>
                  </div>

                  <div className="bg-[#161F27] p-2 rounded-lg border border-[#526370]/50">
                    <label className="text-[9px] text-[#DDD5C7] block uppercase">Excess (%)</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={excessPct}
                      onChange={(e) => setExcessPct(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full mt-1 bg-[#243340] border border-[#3B7EA1] rounded px-1.5 py-1 text-xs text-white font-bold tabular-nums"
                    />
                  </div>
                </div>

                {/* Live Calculated Spreadsheet Rows */}
                <div className="rounded-xl overflow-hidden border border-[#526370]/60 font-mono text-[11px]">
                  <div className="flex justify-between px-2.5 py-1.5 bg-[#243340] border-b border-[#526370]/40">
                    <span className="text-[#DDD5C7]">Total Slurry Volume</span>
                    <span className="text-white font-bold tabular-nums">
                      {totalSlurryCf} CF ({slurryBbls} bbl)
                    </span>
                  </div>
                  <div className="flex justify-between px-2.5 py-1.5 bg-[#161F27] border-b border-[#526370]/40">
                    <span className="text-[#DDD5C7]">Linear Fill Height</span>
                    <span className="text-[#00B0DA] font-bold tabular-nums">
                      {linearFillFt.toLocaleString()} ft
                    </span>
                  </div>
                  <div className="flex justify-between px-2.5 py-1.5 bg-[#243340] border-b border-[#526370]/40">
                    <span className="text-[#DDD5C7]">Calculated TOC Depth</span>
                    <span
                      className={`font-bold tabular-nums ${
                        calcMeetsTarget ? 'text-[#779A3E]' : 'text-[#ED4E33]'
                      }`}
                    >
                      {calculatedTocFt.toLocaleString()} ft (Target ≤ {activePreset.targetTocFt.toLocaleString()}&apos;)
                    </span>
                  </div>
                  <div className="flex justify-between px-2.5 py-1.5 bg-[#161F27]">
                    <span className="text-[#DDD5C7]">Water Displaced Upward</span>
                    <span className="text-[#00B0DA] font-bold tabular-nums">
                      +{waterDisplacedBbls} bbl (▲ {waterRiseFt} ft)
                    </span>
                  </div>
                </div>

                {/* Formula Reference Note */}
                <div className="p-2 rounded-lg bg-[#161F27] border border-[#526370]/40 font-mono text-[10px] text-[#DDD5C7]">
                  <span className="text-[#FDB515] font-bold">Formula: </span>
                  {activePreset.formulaNote}
                </div>

                {/* Spacer & Squeeze PSI Controls */}
                <div className="p-2.5 rounded-lg bg-[#243340] border border-[#526370]/50 space-y-2">
                  <label className="flex items-center justify-between text-[11px] font-mono cursor-pointer">
                    <span className="text-[#DDD5C7]">Freshwater Spacer &amp; Balance</span>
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
                      className="accent-[#779A3E] w-4 h-4"
                    />
                  </label>

                  {activePreset.id === 'bofw_squeeze' && (
                    <div>
                      <div className="flex justify-between font-mono text-[10px] mb-1">
                        <span className="text-[#DDD5C7]">Squeeze Pressure</span>
                        <span
                          className={
                            wellboreState.squeezePressurePsi > 1850
                              ? 'text-[#ED4E33] font-bold'
                              : 'text-[#779A3E] font-bold'
                          }
                        >
                          {wellboreState.squeezePressurePsi} psi (Frac 1,850)
                        </span>
                      </div>
                      <input
                        type="range"
                        min={800}
                        max={2400}
                        step={50}
                        value={wellboreState.squeezePressurePsi || 1150}
                        onChange={(e) =>
                          setWellboreState((prev) => ({
                            ...prev,
                            squeezePressurePsi: parseInt(e.target.value, 10)
                          }))
                        }
                        className="w-full accent-[#FDB515]"
                      />
                    </div>
                  )}
                </div>

                {/* Compliance Evaluation + Primary Pump Action */}
                <div
                  className={`p-2 rounded-lg border font-mono text-[10px] flex items-center gap-1.5 ${
                    calcMeetsTarget && wellboreState.useSpacerAndBalance
                      ? 'bg-[#779A3E]/15 border-[#779A3E] text-[#779A3E]'
                      : 'bg-[#BB2031]/20 border-[#ED4E33] text-[#ED4E33]'
                  }`}
                >
                  {calcMeetsTarget && wellboreState.useSpacerAndBalance ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                  )}
                  <span className="font-bold">
                    {!wellboreState.useSpacerAndBalance
                      ? 'VIOLATION: No Spacer — Water Channeling Risk!'
                      : isCalcOverfill
                        ? 'OVER-FILL RISK: Excessive sacks will stick tubing & overflow cellar!'
                        : calcMeetsTarget
                          ? 'PASS: Calculated volume meets CalGEM spec'
                          : 'VIOLATION: Underfilled — increase sacks!'}
                  </span>
                </div>

                <button
                  onClick={handlePumpFromCalculator}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#3B7EA1] hover:bg-[#00B0DA] hover:text-slate-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-colors"
                >
                  <Play className="w-4 h-4" />
                  <span>Pump {totalSlurryCf} CF ({sacks} sx) Into Well</span>
                </button>

                {/* PPT / CalGEM Plug Tagging Quick Console right inside the Calculator Drawer */}
                <div className="p-2.5 rounded-xl bg-[#243340] border border-[#FDB515]/50 space-y-2">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#FDB515] font-bold flex items-center gap-1">
                      <ArrowDownToLine className="w-3.5 h-3.5" />
                      <span>WITNESS PLUG TAG (PPT)</span>
                    </span>
                    <span
                      className={`font-bold tabular-nums ${
                        (wellboreState.appliedTagWeightLbs || 3400) >= 3000 ? 'text-[#779A3E]' : 'text-[#ED4E33]'
                      }`}
                    >
                      {(wellboreState.appliedTagWeightLbs || 3400).toLocaleString()} lb
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 font-mono text-[9px]">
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
                        className={`py-1 rounded border ${
                          (wellboreState.activeTagTarget || 'bottom_5410') === tid
                            ? 'bg-[#FDB515] text-slate-900 border-[#FDB515] font-bold'
                            : 'bg-[#161F27] text-[#DDD5C7] border-[#526370]/50'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <input
                    type="range"
                    min={1000}
                    max={5000}
                    step={200}
                    value={wellboreState.appliedTagWeightLbs || 3400}
                    onChange={(e) =>
                      setWellboreState((prev) => ({
                        ...prev,
                        appliedTagWeightLbs: parseInt(e.target.value, 10)
                      }))
                    }
                    className="w-full accent-[#FDB515]"
                    aria-label="Applied Tag Weight in Pounds"
                  />
                  <button
                    onClick={handleRunDrawerTag}
                    className="w-full py-1.5 px-2.5 rounded-lg bg-[#FDB515] hover:bg-[#e5a312] text-slate-900 font-bold text-[11px] flex items-center justify-center gap-1.5"
                  >
                    <ArrowDownToLine className="w-3.5 h-3.5" />
                    <span>Run CalGEM Tag ({(wellboreState.appliedTagWeightLbs || 3400).toLocaleString()} lb)</span>
                  </button>
                </div>
              </div>
            </aside>
          )}
        </div>
      )}
    </div>
  );
};
