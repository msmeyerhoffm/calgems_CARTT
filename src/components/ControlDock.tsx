/**
 * ControlDock.tsx — Ergonomic Collapsible Bottom Dock for CARTT
 * Houses active lesson steps, physical equipment levers, exploded slider,
 * accumulator drawdown drill, and inspection diagnostics.
 */

import React, { useState, useEffect } from 'react';
import { useLesson } from '../context/LessonContext';
import { AccumulatorTestPanel } from './AccumulatorTestPanel';
import { NippleUpControlDock } from './NippleUpControlDock';
import {
  ChevronDown,
  ChevronUp,
  Sliders,
  CheckCircle2,
  Layers,
  Wrench,
  Gauge,
  Flame,
  FileText,
  Images,
  Anchor
} from 'lucide-react';

interface Props {
  onOpenGallery: () => void;
  onOpenToolbox: () => void;
  onOpenAuthoring: () => void;
}

export const ControlDock: React.FC<Props> = ({
  onOpenGallery,
  onOpenToolbox,
  onOpenAuthoring
}) => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'steps' | 'controls' | 'accumulator' | 'wellbore' | 'nippleup'>('steps');

  const {
    activeVisualApp,
    bopeState,
    toggleRam,
    setExplodedOffset,
    wellboreState,
    setWellboreState,
    activeLesson,
    activeStepIndex,
    setActiveStepIndex,
    setQaqcModalOpen,
    setActiveHotspot
  } = useLesson();

  useEffect(() => {
    if (activeVisualApp === 'bope_nipple_up') {
      setActiveTab('nippleup');
    }
  }, [activeVisualApp]);

  const currentStep = activeLesson.steps[activeStepIndex] || activeLesson.steps[0];

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 w-full max-w-4xl px-4 pointer-events-none select-none">
      <div className="pointer-events-auto bg-[#243340]/95 border border-[#526370]/60 rounded-2xl shadow-2xl backdrop-blur transition-all duration-300 overflow-hidden">
        {/* Dock Top Handle & Tab Bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#1D2731] border-b border-[#526370]/50 text-xs">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <button
              onClick={() => { setActiveTab('steps'); setIsCollapsed(false); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'steps' && !isCollapsed
                  ? 'bg-[#3B7EA1] text-white shadow-sm'
                  : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#00B0DA]" />
              <span>Lesson Steps</span>
            </button>

            {activeVisualApp === 'bope' && (
              <>
                <button
                  onClick={() => { setActiveTab('controls'); setIsCollapsed(false); }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    activeTab === 'controls' && !isCollapsed
                      ? 'bg-[#3B7EA1] text-white shadow-sm'
                      : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5 text-[#FDB515]" />
                  <span>Physical Actuators</span>
                </button>

                <button
                  onClick={() => { setActiveTab('accumulator'); setIsCollapsed(false); }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    activeTab === 'accumulator' && !isCollapsed
                      ? 'bg-[#3B7EA1] text-white shadow-sm'
                      : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
                  }`}
                >
                  <Gauge className="w-3.5 h-3.5 text-[#ED4E33]" />
                  <span>Koomey Drawdown Drill</span>
                </button>
              </>
            )}

            {activeVisualApp === 'bope_nipple_up' && (
              <button
                onClick={() => { setActiveTab('nippleup'); setIsCollapsed(false); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  activeTab === 'nippleup' && !isCollapsed
                    ? 'bg-[#3B7EA1] text-white shadow-sm'
                    : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
                }`}
              >
                <Anchor className="w-3.5 h-3.5 text-[#FDB515]" />
                <span>Nipple-Up & Torquing</span>
              </button>
            )}

            {activeVisualApp === 'wellbore' && (
              <button
                onClick={() => { setActiveTab('wellbore'); setIsCollapsed(false); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  activeTab === 'wellbore' && !isCollapsed
                    ? 'bg-[#3B7EA1] text-white shadow-sm'
                    : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-[#779A3E]" />
                <span>Wellbore Tag Caliper</span>
              </button>
            )}
          </div>

          {/* Quick Action Badges (QA/QC Checklist, Prototype Gallery, Collapse) */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenGallery}
              className="flex items-center gap-1 text-[11px] font-medium text-[#00B0DA] hover:text-white hover:bg-[#243340] px-2 py-1 rounded"
              title="View 7 Prototype Concept Visualizations"
            >
              <Images className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Concept Renders</span>
            </button>

            <button
              onClick={() => setQaqcModalOpen(true)}
              className="flex items-center gap-1 text-[11px] font-bold text-[#FDB515] bg-[#FDB515]/10 border border-[#FDB515]/30 hover:bg-[#FDB515]/20 px-2.5 py-1 rounded-lg"
              title="Open Field Operations QA/QC Review Form"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>QA/QC Checklist</span>
            </button>

            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="text-[#EBF1F5]/70 hover:text-white p-1 rounded hover:bg-[#243340]"
              title={isCollapsed ? 'Expand Dock' : 'Collapse Dock for clean view'}
            >
              {isCollapsed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Dock Body Content (Expands/Collapses) */}
        {!isCollapsed && (
          <div className="p-4 text-xs">
            {/* TAB 1: ACTIVE LESSON STEP-BY-STEP */}
            {activeTab === 'steps' && currentStep && (
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-[#FDB515] uppercase tracking-wider mb-0.5">
                      <span>Step {activeStepIndex + 1} of {activeLesson.steps.length}</span>
                      <span>·</span>
                      <span>{currentStep.calgemCitation}</span>
                    </div>
                    <h3 className="font-serif font-bold text-sm text-white">{currentStep.title}</h3>
                  </div>

                  {/* Step Navigation Dots */}
                  <div className="flex items-center gap-1">
                    {activeLesson.steps.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveStepIndex(i)}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          activeStepIndex === i
                            ? 'bg-[#00B0DA] scale-125'
                            : 'bg-[#526370] hover:bg-[#DDD5C7]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-[#EBF1F5]/90 leading-relaxed bg-[#1D2731] p-3 rounded-xl border border-[#526370]/40">
                  {currentStep.instruction}
                </p>

                <div className="flex items-center justify-between text-[11px] pt-1">
                  <span className="text-[#00B0DA] font-mono">
                    Required Action: <strong className="text-white">{currentStep.requiredAction}</strong>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      disabled={activeStepIndex === 0}
                      onClick={() => setActiveStepIndex(Math.max(0, activeStepIndex - 1))}
                      className="px-2.5 py-1 bg-[#1D2731] disabled:opacity-40 rounded text-xs text-[#DDD5C7]"
                    >
                      Previous
                    </button>
                    <button
                      disabled={activeStepIndex >= activeLesson.steps.length - 1}
                      onClick={() => setActiveStepIndex(Math.min(activeLesson.steps.length - 1, activeStepIndex + 1))}
                      className="px-3 py-1 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-medium rounded text-xs shadow-sm"
                    >
                      Next Step
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: PHYSICAL ACTUATORS & VALVES */}
            {activeTab === 'controls' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-center font-mono text-[11px]">
                  {/* Annular Preventer */}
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

                  {/* Upper Pipe Ram */}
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

                  {/* Lower Blind/Shear Ram */}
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

                  {/* Lowermost VBR */}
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

                  {/* HCR Hydraulic Choke */}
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

                  {/* Triplex Mud Pump */}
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

                {/* Exploded View Slider */}
                <div className="flex items-center gap-3 pt-2 border-t border-[#526370]/30 font-mono text-[11px]">
                  <span className="text-[#DDD5C7] shrink-0">Vertical Exploded View:</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={bopeState.explodedOffset}
                    onChange={(e) => setExplodedOffset(parseFloat(e.target.value))}
                    className="w-full accent-[#00B0DA] cursor-pointer"
                  />
                  <span className="text-[#00B0DA] w-12 text-right">
                    {(bopeState.explodedOffset * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            )}

            {/* TAB 3: KOOMEY ACCUMULATOR DRILL */}
            {activeTab === 'accumulator' && <AccumulatorTestPanel />}

            {/* TAB 4: WELLBORE ABANDONMENT CONTROLS */}
            {activeTab === 'wellbore' && (
              <div className="space-y-3 font-mono text-xs">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-[#1D2731] p-3 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">CEMENT PLUG TAG DEPTH</span>
                    <span className="text-base font-bold text-[#00B0DA]">{wellboreState.bottomPlugTopFt.toFixed(1)} ft</span>
                    <span className="text-[9px] text-[#779A3E] block">Permitted: 3,000.0 ft</span>
                  </div>

                  <div className="bg-[#1D2731] p-3 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">STRING WEIGHT SLUMP</span>
                    <span className={`text-base font-bold ${wellboreState.tagWeightLbs >= 3000 ? 'text-[#779A3E]' : 'text-[#BB2031]'}`}>
                      {wellboreState.tagWeightLbs.toLocaleString()} lbs
                    </span>
                    <span className="text-[9px] text-[#DDD5C7]/70 block">Target: ≥ 3,000 lbs (PASS)</span>
                  </div>

                  <div className="bg-[#1D2731] p-3 rounded-xl border border-[#526370]/40">
                    <span className="text-[10px] text-[#DDD5C7] block">5% LENGTH VARIANCE</span>
                    <span className="text-base font-bold text-[#FDB515]">{wellboreState.plugLengthVariancePercent}%</span>
                    <span className="text-[9px] text-[#779A3E] block">Tolerance: ≤ 5.0% (PASS)</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <span className="text-[11px] text-[#DDD5C7]">Test Tag Weight:</span>
                  <input
                    type="range"
                    min="1500"
                    max="6000"
                    step="100"
                    value={wellboreState.tagWeightLbs}
                    onChange={(e) => setWellboreState({ ...wellboreState, tagWeightLbs: parseInt(e.target.value) })}
                    className="flex-1 accent-[#779A3E] cursor-pointer"
                  />
                  <span className="text-[#779A3E] text-xs font-bold w-20 text-right">
                    {wellboreState.tagWeightLbs} lbs
                  </span>
                </div>
              </div>
            )}

            {/* TAB 5: BOPE NIPPLE-UP OPERATION CONTROLS */}
            {activeTab === 'nippleup' && <NippleUpControlDock />}
          </div>
        )}
      </div>
    </div>
  );
};
