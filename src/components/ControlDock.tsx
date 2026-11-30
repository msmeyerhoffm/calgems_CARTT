/**
 * ControlDock.tsx — Clean, Slide-First Collapsible Bottom Dock
 * Opens every module on Slide 1 / Step 1 with zero duplicate header buttons
 * and only the controls relevant to the active module and step.
 */

import React, { useState, useEffect } from 'react';
import { useLesson } from '../context/LessonContext';
import { AccumulatorTestPanel } from './AccumulatorTestPanel';
import { NippleUpControlDock } from './NippleUpControlDock';
import { ModularStackerPanel } from './ModularStackerPanel';
import { WellAbandonmentPanel } from './WellAbandonmentPanel';
import { RestorationModalMode } from './SiteRestorationModal';
import { audioSynth } from '../utils/audioSynth';
import {
  ChevronDown,
  ChevronUp,
  Sliders,
  BookOpen,
  Layers,
  Gauge,
  Flame,
  Anchor,
  Activity,
  AlertTriangle,
  Play,
  ChevronLeft,
  ChevronRight,
  Lock
} from 'lucide-react';

interface Props {
  forceCollapsed?: boolean;
  onRestoreFromMinimized?: () => void;
  onOpenModuleDrawer: () => void;
  onOpenToolbox: () => void;
  onOpenAuthoring: () => void;
  onOpenShortcutModal?: () => void;
  onSwitchTo3DAR?: () => void;
  onOpenRestorationModal?: (mode?: RestorationModalMode) => void;
}

type DockTab =
  | 'steps'
  | 'controls'
  | 'accumulator'
  | 'wellbore'
  | 'nippleup'
  | 'stacker'
  | 'wellhead'
  | 'environmental'
  | 'uic';

export const ControlDock: React.FC<Props> = ({
  forceCollapsed = false,
  onRestoreFromMinimized,
  onSwitchTo3DAR,
  onOpenRestorationModal
}) => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<DockTab>('steps');

  const {
    isTraineeLocked,
    activeVisualApp,
    bopeState,
    toggleRam,
    setExplodedOffset,
    wellheadState,
    triggerESD,
    environmentalState,
    toggleThermalOgi,
    toggleThiefHatch,
    setMethaneLeakRate,
    uicState,
    toggleChartRecorder,
    lessons,
    activeLesson,
    selectLesson,
    activeStepIndex,
    setActiveStepIndex
  } = useLesson();

  useEffect(() => {
    if (forceCollapsed) {
      setIsCollapsed(true);
    }
  }, [forceCollapsed]);

  // Every time the user opens a module or switches lessons, start cleanly on Slide 1 / Step 1!
  useEffect(() => {
    setActiveTab('steps');
    setIsCollapsed(false);
  }, [activeVisualApp, activeLesson.id]);

  const currentStep = activeLesson.steps[activeStepIndex] || activeLesson.steps[0];
  const sameModuleLessons = lessons.filter((l) => l.visualApp === activeVisualApp);
  const currentModLessonIdx = sameModuleLessons.findIndex((l) => l.id === activeLesson.id);
  const nextSameModuleLesson =
    currentModLessonIdx >= 0 && currentModLessonIdx < sameModuleLessons.length - 1
      ? sameModuleLessons[currentModLessonIdx + 1]
      : null;

  // Determine the primary hands-on controls tab for the active module & step
  const primaryControlsMeta: { tab: DockTab; label: string; icon: React.ReactNode } = (() => {
    if (activeVisualApp === 'wellbore') {
      return {
        tab: 'wellbore',
        label: 'Step Actions & Controls',
        icon: <Layers className="w-3.5 h-3.5 text-[#779A3E]" />
      };
    }
    if (activeVisualApp === 'bope') {
      // On BOPE Slide 2+ (Drawdown), highlight Koomey Drawdown; Slide 1 = Actuators
      if (activeStepIndex >= 1) {
        return {
          tab: 'accumulator',
          label: 'Koomey Drawdown Controls',
          icon: <Gauge className="w-3.5 h-3.5 text-[#ED4E33]" />
        };
      }
      return {
        tab: 'controls',
        label: 'BOPE Ram & Valve Controls',
        icon: <Sliders className="w-3.5 h-3.5 text-[#FDB515]" />
      };
    }
    if (activeVisualApp === 'koomey') {
      return {
        tab: 'accumulator',
        label: 'Koomey Drawdown Controls',
        icon: <Gauge className="w-3.5 h-3.5 text-[#ED4E33]" />
      };
    }
    if (activeVisualApp === 'bope_nipple_up') {
      return {
        tab: 'nippleup',
        label: 'Nipple-Up & Torque Controls',
        icon: <Anchor className="w-3.5 h-3.5 text-[#FDB515]" />
      };
    }
    if (activeVisualApp === 'wellhead') {
      return {
        tab: 'wellhead',
        label: 'Wellhead & ESD Controls',
        icon: <Activity className="w-3.5 h-3.5 text-[#ED4E33]" />
      };
    }
    if (activeVisualApp === 'environmental') {
      return {
        tab: 'environmental',
        label: 'FLIR OGI & Berm Controls',
        icon: <Flame className="w-3.5 h-3.5 text-[#779A3E]" />
      };
    }
    return {
      tab: 'uic',
      label: 'SAPT Pressure Chart Controls',
      icon: <Gauge className="w-3.5 h-3.5 text-[#00B0DA]" />
    };
  })();

  const openDockTab = (tab: DockTab) => {
    audioSynth.playSwitchClick();
    setActiveTab(tab);
    setIsCollapsed(false);
    if (forceCollapsed && onRestoreFromMinimized) onRestoreFromMinimized();
  };

  return (
    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 w-full max-w-4xl px-3 pointer-events-none select-none">
      <div className="pointer-events-auto bg-[#243340]/95 border border-[#526370]/60 rounded-2xl shadow-2xl transition-all duration-300 overflow-hidden backdrop-blur">
        {/* Clean Dock Top Bar: Only 2 Focused Tabs + Slide Indicator + Collapse */}
        <div className="flex items-center justify-between px-3 py-2 bg-[#1D2731] border-b border-[#526370]/50 text-xs gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {/* Tab 1: Active Slide Guide */}
            <button
              onClick={() => openDockTab('steps')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
                activeTab === 'steps' && !isCollapsed
                  ? 'bg-[#3B7EA1] text-white shadow-sm'
                  : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#00B0DA]" />
              <span>
                Slide {activeStepIndex + 1} of {activeLesson.steps.length}
              </span>
            </button>

            {/* Tab 2: Active Module / Step Hands-On Controls */}
            <button
              onClick={() => openDockTab(primaryControlsMeta.tab)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
                activeTab === primaryControlsMeta.tab && !isCollapsed
                  ? 'bg-[#3B7EA1] text-white shadow-sm'
                  : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
              }`}
            >
              {primaryControlsMeta.icon}
              <span>{primaryControlsMeta.label}</span>
            </button>

            {/* BOPE-only secondary sub-controls when user opens BOPE module */}
            {activeVisualApp === 'bope' && primaryControlsMeta.tab !== 'controls' && (
              <button
                onClick={() => openDockTab('controls')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  activeTab === 'controls' && !isCollapsed
                    ? 'bg-[#3B7EA1] text-white shadow-sm'
                    : 'text-[#EBF1F5]/70 hover:text-white hover:bg-[#243340]'
                }`}
              >
                <Sliders className="w-3.5 h-3.5 text-[#FDB515]" />
                <span>Rams</span>
              </button>
            )}
            {activeVisualApp === 'bope' && activeStepIndex === 0 && (
              <button
                onClick={() => openDockTab('stacker')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  activeTab === 'stacker' && !isCollapsed
                    ? 'bg-[#3B7EA1] text-white shadow-sm'
                    : 'text-[#EBF1F5]/70 hover:text-white hover:bg-[#243340]'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-[#00B0DA]" />
                <span>Stacker</span>
              </button>
            )}
          </div>

          {/* Right: Compact Active Slide Title (when collapsed) + Collapse Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            {isCollapsed && currentStep && (
              <span className="hidden sm:inline text-[11px] text-[#DDD5C7] truncate max-w-[260px]">
                {currentStep.title}
              </span>
            )}
            <button
              onClick={() => {
                audioSynth.playSwitchClick();
                const next = !isCollapsed;
                setIsCollapsed(next);
                if (!next && forceCollapsed && onRestoreFromMinimized) {
                  onRestoreFromMinimized();
                }
              }}
              className="flex items-center gap-1 text-[#EBF1F5]/80 hover:text-white px-2 py-1 rounded-lg hover:bg-[#243340] transition-colors"
              title={isCollapsed ? 'Expand Lesson Panel' : 'Minimize Lesson Panel'}
            >
              <span className="text-[11px] hidden sm:inline">{isCollapsed ? 'Show' : 'Hide'}</span>
              {isCollapsed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Dock Body Content */}
        {!isCollapsed && (
          <div className="p-3.5 text-xs max-h-[42vh] overflow-y-auto overflow-x-auto">
            {/* TAB 1: FOCUSED ACTIVE SLIDE & STEP GUIDE */}
            {activeTab === 'steps' && currentStep && (
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-[#FDB515] uppercase tracking-wider mb-0.5">
                      <span>{activeLesson.unitCode}</span>
                      <span>·</span>
                      <span>{currentStep.calgemCitation || currentStep.regulatoryCitation}</span>
                    </div>
                    <h3 className="font-serif font-bold text-sm text-white leading-snug">
                      {currentStep.title}
                    </h3>
                  </div>

                  {/* Step Progress Indicators (read-only for trainees, clickable for trainers) */}
                  <div className="flex items-center gap-1 shrink-0 pt-1">
                    {activeLesson.steps.map((_, i) =>
                      isTraineeLocked ? (
                        <span
                          key={i}
                          className={`h-2 rounded-full transition-all ${
                            activeStepIndex === i ? 'w-5 bg-[#00B0DA]' : 'w-2 bg-[#526370]/70'
                          }`}
                        />
                      ) : (
                        <button
                          key={i}
                          onClick={() => {
                            audioSynth.playSwitchClick();
                            setActiveStepIndex(i);
                          }}
                          aria-label={`Go to slide ${i + 1}`}
                          className={`h-2 rounded-full transition-all ${
                            activeStepIndex === i
                              ? 'w-5 bg-[#00B0DA]'
                              : 'w-2 bg-[#526370] hover:bg-[#DDD5C7]'
                          }`}
                        />
                      )
                    )}
                  </div>
                </div>

                <p className="text-xs text-[#EBF1F5]/90 leading-relaxed bg-[#1D2731] p-3 rounded-xl border border-[#526370]/40">
                  {currentStep.instruction}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <div className="flex items-center gap-2 text-[11px] min-w-0">
                    <span className="text-[#00B0DA] font-mono shrink-0">Action:</span>
                    <span className="text-white font-medium truncate">{currentStep.requiredAction}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => openDockTab(primaryControlsMeta.tab)}
                      className="px-2.5 py-1.5 bg-[#243340] hover:bg-[#2F4354] border border-[#00B0DA]/50 text-[#00B0DA] font-semibold rounded-lg text-xs transition-colors"
                    >
                      Open Step Controls
                    </button>

                    {isTraineeLocked ? (
                      <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#1D2731] border border-[#526370]/50 rounded-lg text-[11px] font-mono text-[#DDD5C7]">
                        <Lock className="w-3.5 h-3.5 text-[#FDB515]" />
                        <span>Synced to Trainer</span>
                      </div>
                    ) : (
                      <>
                        <button
                          disabled={activeStepIndex === 0}
                          onClick={() => {
                            audioSynth.playSwitchClick();
                            setActiveStepIndex(Math.max(0, activeStepIndex - 1));
                          }}
                          className="flex items-center gap-1 px-2.5 py-1.5 bg-[#1D2731] hover:bg-[#2A3A49] disabled:opacity-40 rounded-lg text-xs text-[#DDD5C7] transition-colors"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                          <span>Back</span>
                        </button>

                        {activeStepIndex < activeLesson.steps.length - 1 ? (
                          <button
                            onClick={() => {
                              audioSynth.playSwitchClick();
                              setActiveStepIndex(Math.min(activeLesson.steps.length - 1, activeStepIndex + 1));
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-semibold rounded-lg text-xs shadow-sm transition-colors"
                          >
                            <span>Next Slide</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        ) : nextSameModuleLesson ? (
                          <button
                            onClick={() => selectLesson(nextSameModuleLesson.id)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-[#779A3E] hover:bg-[#688835] text-white font-semibold rounded-lg text-xs shadow-sm transition-colors"
                          >
                            <span>Next Lesson</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        ) : null}
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: BOPE PHYSICAL ACTUATORS & VALVES */}
            {activeTab === 'controls' && activeVisualApp === 'bope' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-center font-mono text-[11px]">
                  <button
                    onClick={() => toggleRam('annular')}
                    className={`p-2.5 rounded-xl border transition-all ${
                      bopeState.annularOpen
                        ? 'bg-[#1D2731] border-[#526370]/60 text-white'
                        : 'bg-[#BB2031] border-[#BB2031] text-white shadow-lg'
                    }`}
                  >
                    <span className="text-[10px] text-[#DDD5C7] block">ANNULAR BAG</span>
                    <strong className="text-xs block mt-0.5">{bopeState.annularOpen ? 'OPEN' : 'CLOSED'}</strong>
                  </button>

                  <button
                    onClick={() => toggleRam('upper')}
                    className={`p-2.5 rounded-xl border transition-all ${
                      bopeState.upperPipeRamOpen
                        ? 'bg-[#1D2731] border-[#526370]/60 text-white'
                        : 'bg-[#BB2031] border-[#BB2031] text-white shadow-lg'
                    }`}
                  >
                    <span className="text-[10px] text-[#DDD5C7] block">UPPER PIPE RAM</span>
                    <strong className="text-xs block mt-0.5">{bopeState.upperPipeRamOpen ? 'OPEN' : 'CLOSED'}</strong>
                  </button>

                  <button
                    onClick={() => toggleRam('lower')}
                    className={`p-2.5 rounded-xl border transition-all ${
                      bopeState.lowerBlindRamOpen
                        ? 'bg-[#1D2731] border-[#526370]/60 text-white'
                        : 'bg-[#ED4E33] border-[#ED4E33] text-white shadow-lg'
                    }`}
                  >
                    <span className="text-[10px] text-[#DDD5C7] block">BLIND/SHEAR RAM</span>
                    <strong className="text-xs block mt-0.5">{bopeState.lowerBlindRamOpen ? 'OPEN' : 'SHEARED'}</strong>
                  </button>

                  <button
                    onClick={() => toggleRam('vbr')}
                    className={`p-2.5 rounded-xl border transition-all ${
                      bopeState.lowermostVbrOpen
                        ? 'bg-[#1D2731] border-[#526370]/60 text-white'
                        : 'bg-[#BB2031] border-[#BB2031] text-white shadow-lg'
                    }`}
                  >
                    <span className="text-[10px] text-[#DDD5C7] block">LOWERMOST VBR</span>
                    <strong className="text-xs block mt-0.5">{bopeState.lowermostVbrOpen ? 'OPEN' : 'CLOSED'}</strong>
                  </button>

                  <button
                    onClick={() => toggleRam('hcr')}
                    className={`p-2.5 rounded-xl border transition-all ${
                      bopeState.hcrChokeValveOpen
                        ? 'bg-[#00B0DA] border-[#00B0DA] text-slate-900 font-bold shadow-lg'
                        : 'bg-[#1D2731] border-[#526370]/60 text-white'
                    }`}
                  >
                    <span className="text-[10px] text-[#DDD5C7] block">HCR CHOKE VALVE</span>
                    <strong className="text-xs block mt-0.5">{bopeState.hcrChokeValveOpen ? 'OPEN' : 'CLOSED'}</strong>
                  </button>

                  <button
                    onClick={() => toggleRam('pump')}
                    className={`p-2.5 rounded-xl border transition-all ${
                      bopeState.mudPumpRunning
                        ? 'bg-[#779A3E] border-[#779A3E] text-white shadow-lg'
                        : 'bg-[#1D2731] border-[#526370]/60 text-white'
                    }`}
                  >
                    <span className="text-[10px] text-[#DDD5C7] block">MUD PUMP</span>
                    <strong className="text-xs block mt-0.5">{bopeState.mudPumpRunning ? 'PUMPING' : 'STOPPED'}</strong>
                  </button>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-[#526370]/30 font-mono text-[11px]">
                  <span className="text-[#DDD5C7] shrink-0">Exploded View:</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={bopeState.explodedOffset}
                    onChange={(e) => setExplodedOffset(parseFloat(e.target.value))}
                    className="w-full accent-[#00B0DA] cursor-pointer"
                  />
                  <span className="text-[#00B0DA] w-12 text-right tabular-nums">
                    {(bopeState.explodedOffset * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            )}

            {/* KOOMEY ACCUMULATOR DRILL */}
            {activeTab === 'accumulator' && <AccumulatorTestPanel />}

            {/* WELLBORE ABANDONMENT PROGRESSIVE STEP CONTROLS */}
            {activeTab === 'wellbore' && activeVisualApp === 'wellbore' && (
              <WellAbandonmentPanel
                onSwitchTo3DAR={onSwitchTo3DAR}
                onOpenRestorationModal={(mode) => {
                  if (onOpenRestorationModal) onOpenRestorationModal(mode);
                }}
              />
            )}

            {/* BOPE NIPPLE-UP CONTROLS */}
            {activeTab === 'nippleup' && activeVisualApp === 'bope_nipple_up' && <NippleUpControlDock />}

            {/* MODULAR BOPE STACKER */}
            {activeTab === 'stacker' && activeVisualApp === 'bope' && <ModularStackerPanel />}

            {/* PRODUCTION WELLHEAD & ESD CONTROLS */}
            {activeTab === 'wellhead' && activeVisualApp === 'wellhead' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-serif font-bold text-sm text-white">
                      Wellhead Safety &amp; ESD System (14 CCR § 1724.3)
                    </h3>
                    <p className="text-[11px] text-[#EBF1F5]/75">
                      Trigger fail-safe hydraulic master &amp; downhole SCSSV closure and verify zero flowline pressure.
                    </p>
                  </div>
                  <button
                    onClick={triggerESD}
                    disabled={wellheadState.esdTriggered}
                    className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all shadow-md shrink-0 ${
                      wellheadState.esdTriggered
                        ? 'bg-[#526370] text-slate-300 cursor-not-allowed'
                        : 'bg-[#BB2031] hover:bg-[#a01826] text-white'
                    }`}
                  >
                    <AlertTriangle className="w-4 h-4 text-[#FDB515]" />
                    <span>{wellheadState.esdTriggered ? 'ESD Triggered' : 'Trigger ESD'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 font-mono text-xs tabular-nums">
                  <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">UPPER MASTER</span>
                    <span className={`text-sm font-bold ${wellheadState.upperMasterOpen ? 'text-[#779A3E]' : 'text-[#ED4E33]'}`}>
                      {wellheadState.upperMasterOpen ? 'OPEN' : 'CLOSED'}
                    </span>
                  </div>
                  <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">SCSSV DOWNHOLE</span>
                    <span className={`text-sm font-bold ${wellheadState.scssvOpen ? 'text-[#779A3E]' : 'text-[#ED4E33]'}`}>
                      {wellheadState.scssvOpen ? 'OPEN' : 'SHUT-IN'}
                    </span>
                  </div>
                  <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">FLOWLINE PSI</span>
                    <span className="text-sm font-bold text-[#00B0DA]">{wellheadState.flowlinePressurePsi} psi</span>
                  </div>
                  <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">CASING SCP</span>
                    <span className="text-sm font-bold text-[#779A3E]">0 psi (PASS)</span>
                  </div>
                </div>
              </div>
            )}

            {/* ENVIRONMENTAL LEASE & METHANE CONTROLS */}
            {activeTab === 'environmental' && activeVisualApp === 'environmental' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif font-bold text-sm text-white">
                      FLIR OGI Methane Survey &amp; Berm Audit (14 CCR § 1775–1777)
                    </h3>
                    <p className="text-[11px] text-[#EBF1F5]/75">
                      Toggle FLIR thermal imaging, latch the T-101 thief hatch, and verify EPA Method 21 VOC levels.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={toggleThermalOgi}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        environmentalState.thermalOgiActive
                          ? 'bg-[#ED4E33] text-white'
                          : 'bg-[#1D2731] text-[#EBF1F5] border border-[#526370]/50 hover:bg-[#2D3F4F]'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5 text-[#FDB515]" />
                      <span>{environmentalState.thermalOgiActive ? 'FLIR OGI: ON' : 'Enable FLIR OGI'}</span>
                    </button>

                    <button
                      onClick={toggleThiefHatch}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        environmentalState.thiefHatchOpen
                          ? 'bg-[#BB2031] text-white'
                          : 'bg-[#779A3E] text-white'
                      }`}
                    >
                      {environmentalState.thiefHatchOpen ? 'Hatch: OPEN' : 'Hatch: LATCHED'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 font-mono text-xs tabular-nums">
                  <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">METHANE RATE</span>
                    <span className={`text-sm font-bold ${environmentalState.methaneLeakRateScfH < 5 ? 'text-[#779A3E]' : 'text-[#ED4E33]'}`}>
                      {environmentalState.methaneLeakRateScfH} scf/hr
                    </span>
                    <input
                      type="range"
                      min="0"
                      max="40"
                      step="1"
                      value={environmentalState.methaneLeakRateScfH}
                      onChange={(e) => setMethaneLeakRate(parseFloat(e.target.value))}
                      className="w-full mt-1 accent-[#ED4E33] cursor-pointer"
                    />
                  </div>
                  <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">EPA METHOD 21 VOC</span>
                    <span className={`text-sm font-bold ${environmentalState.vocPpmConcentration < 500 ? 'text-[#779A3E]' : 'text-[#ED4E33]'}`}>
                      {environmentalState.vocPpmConcentration} ppm
                    </span>
                  </div>
                  <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">SECONDARY BERM</span>
                    <span className="text-sm font-bold text-[#779A3E]">110% + STORM PASS</span>
                  </div>
                </div>
              </div>
            )}

            {/* UIC MECHANICAL INTEGRITY (SAPT) CONTROLS */}
            {activeTab === 'uic' && activeVisualApp === 'uic' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif font-bold text-sm text-white">
                      Class II UIC SAPT Witness (14 CCR § 1724.10)
                    </h3>
                    <p className="text-[11px] text-[#EBF1F5]/75">
                      Run the 15-minute circular Barton chart recorder at ≥ 500 psi with &lt; 10% allowable bleed-off.
                    </p>
                  </div>
                  <button
                    onClick={toggleChartRecorder}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                      uicState.chartRecorderRunning
                        ? 'bg-[#779A3E] text-white'
                        : 'bg-[#3B7EA1] text-white hover:bg-[#00B0DA]'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{uicState.chartRecorderRunning ? 'Recording 15-Min Chart' : 'Start 15-Min Chart'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 font-mono text-xs tabular-nums">
                  <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">ANNULUS PSI</span>
                    <span className="text-sm font-bold text-[#00B0DA]">{uicState.annulusPressurePsi} psi</span>
                  </div>
                  <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">BLEED-OFF</span>
                    <span className={`text-sm font-bold ${uicState.currentBleedOffPercent < 10 ? 'text-[#779A3E]' : 'text-[#ED4E33]'}`}>
                      {uicState.currentBleedOffPercent}%
                    </span>
                  </div>
                  <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">PACKER</span>
                    <span className="text-sm font-bold text-[#779A3E]">SEATED</span>
                  </div>
                  <div className="bg-[#1D2731] p-2.5 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">BARTON CLOCK</span>
                    <span className="text-sm font-bold text-[#FDB515]">15-MIN TRACE</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
