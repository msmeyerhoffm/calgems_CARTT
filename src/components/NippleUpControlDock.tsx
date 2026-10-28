/**
 * WellControl AR Training Simulator (WCART) — Nipple-Up Interactive Control Dock
 * Provides hands-on controls for hoisting the BOPE stack, aligning guide pins,
 * seating API BX-154 ring gaskets, torquing flange studs in star sequence,
 * running the retrievable test plug, and executing 250 psi low / 5,000 psi high tests.
 */

import React, { useState } from 'react';
import { useLesson } from '../context/LessonContext';
import {
  Anchor,
  Compass,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Wrench,
  Gauge,
  ShieldCheck,
  Disc,
  Play,
  ArrowDownCircle,
  ArrowUpCircle,
  Sparkles
} from 'lucide-react';

const STAR_PATTERN_ORDER = [0, 6, 3, 9, 1, 7, 4, 10, 2, 8, 5, 11];

export const NippleUpControlDock: React.FC = () => {
  const {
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
    resetNippleUpOperation
  } = useLesson();

  const [activeTab, setActiveTab] = useState<'hoist' | 'gasket' | 'torque' | 'test'>('hoist');

  const totalOffsetIn = Math.sqrt(
    Math.pow(nippleUpState.lateralOffsetXIn, 2) + Math.pow(nippleUpState.lateralOffsetZIn, 2)
  );
  const isAligned = totalOffsetIn <= 0.25 && Math.abs(nippleUpState.pitchDeg) <= 0.5 && Math.abs(nippleUpState.rollDeg) <= 0.5;

  return (
    <div className="w-full bg-[#1D2731]/95 border-t border-slate-700/70 backdrop-blur-md text-white shadow-2xl transition-all">
      {/* 1. Status Bar & Key Telemetry */}
      <div className="px-4 py-2 border-b border-slate-700/50 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-serif font-bold text-sm text-[#FDB515] flex items-center gap-1.5">
            <Anchor className="w-4 h-4 text-[#FDB515]" />
            BOPE Nipple-Up Operation
          </span>

          {nippleUpState.pressureTestStatus === 'passed' ? (
            <span className="px-2.5 py-0.5 rounded bg-[#779A3E]/20 text-[#779A3E] border border-[#779A3E]/40 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Connection Test Passed (14 CCR § 1722.5)
            </span>
          ) : nippleUpState.pressureTestStatus === 'leaking' ? (
            <span className="px-2.5 py-0.5 rounded bg-[#ED4E33]/20 text-[#ED4E33] border border-[#ED4E33]/40 font-semibold flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              Flange Seal Leaking! Verify Gasket & Star Torque
            </span>
          ) : nippleUpState.isLanded ? (
            <span className="px-2.5 py-0.5 rounded bg-[#00B0DA]/20 text-[#00B0DA] border border-[#00B0DA]/40 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Stack Landed on Casinghead
            </span>
          ) : (
            <span className="px-2.5 py-0.5 rounded bg-[#FDB515]/20 text-[#FDB515] border border-[#FDB515]/40 font-semibold flex items-center gap-1">
              <Compass className="w-3.5 h-3.5" />
              Hoisted in Rig Derrick ({nippleUpState.hoistHeightFt.toFixed(1)} ft)
            </span>
          )}
        </div>

        {/* Real-time Telemetry strip */}
        <div className="flex items-center gap-4 font-mono text-[11px] text-slate-300">
          <div>
            <span className="text-slate-400">Hoist: </span>
            <span className="text-white font-semibold tabular-nums">{nippleUpState.hoistHeightFt.toFixed(2)} ft</span>
          </div>
          <div>
            <span className="text-slate-400">Alignment: </span>
            <span className={`font-semibold tabular-nums ${isAligned ? 'text-[#779A3E]' : 'text-[#ED4E33]'}`}>
              {totalOffsetIn.toFixed(2)} in {isAligned ? '(In Spec)' : '(Off Center)'}
            </span>
          </div>
          <div>
            <span className="text-slate-400">Torque: </span>
            <span className="text-[#FDB515] font-semibold tabular-nums">
              {nippleUpState.currentTorqueFtLbs} / {nippleUpState.targetTorqueFtLbs} ft-lbs ({nippleUpState.torquedStuds.length}/12 studs)
            </span>
          </div>
          <div>
            <span className="text-slate-400">Test PSI: </span>
            <span className="text-[#00B0DA] font-semibold tabular-nums">
              {nippleUpState.highPressurePsi || nippleUpState.lowPressurePsi} psi
            </span>
          </div>

          <button
            onClick={resetNippleUpOperation}
            title="Reset Nipple-Up Simulation"
            className="p-1 hover:bg-slate-700/60 rounded text-slate-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. Interactive Section Tabs */}
      <div className="px-4 py-2 border-b border-slate-700/40 flex items-center gap-2 bg-[#172028]">
        <button
          onClick={() => setActiveTab('hoist')}
          className={`px-3 py-1.5 rounded text-xs font-medium flex items-center gap-1.5 transition-colors ${
            activeTab === 'hoist'
              ? 'bg-[#3B7EA1] text-white shadow-sm'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Anchor className="w-3.5 h-3.5" />
          1. Traveling Block Hoist & Alignment
        </button>

        <button
          onClick={() => setActiveTab('gasket')}
          className={`px-3 py-1.5 rounded text-xs font-medium flex items-center gap-1.5 transition-colors ${
            activeTab === 'gasket'
              ? 'bg-[#3B7EA1] text-white shadow-sm'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Disc className="w-3.5 h-3.5" />
          2. API Ring Gasket (BX-154)
        </button>

        <button
          onClick={() => setActiveTab('torque')}
          className={`px-3 py-1.5 rounded text-xs font-medium flex items-center gap-1.5 transition-colors ${
            activeTab === 'torque'
              ? 'bg-[#3B7EA1] text-white shadow-sm'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Wrench className="w-3.5 h-3.5" />
          3. 12-Stud Star Pattern Torque
        </button>

        <button
          onClick={() => setActiveTab('test')}
          className={`px-3 py-1.5 rounded text-xs font-medium flex items-center gap-1.5 transition-colors ${
            activeTab === 'test'
              ? 'bg-[#3B7EA1] text-white shadow-sm'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Gauge className="w-3.5 h-3.5" />
          4. Test Plug & Pressure Witness
        </button>
      </div>

      {/* 3. Tab Contents */}
      <div className="p-4">
        {/* TAB 1: HOIST & ALIGNMENT */}
        {activeTab === 'hoist' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Hoist Elevation */}
            <div className="space-y-2 bg-[#252E38] p-3 rounded border border-slate-700/60">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200">Traveling Block Winch</span>
                <span className="font-mono text-[#FDB515] font-bold">{nippleUpState.hoistHeightFt.toFixed(2)} ft</span>
              </div>
              <input
                type="range"
                min="0"
                max="12"
                step="0.05"
                value={nippleUpState.hoistHeightFt}
                onChange={(e) => setHoistElevation(parseFloat(e.target.value))}
                className="w-full accent-[#3B7EA1] cursor-pointer"
              />
              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => setHoistElevation(0)}
                  disabled={!isAligned}
                  className={`flex-1 py-1.5 px-2 rounded text-xs font-semibold flex items-center justify-center gap-1 transition-colors ${
                    isAligned
                      ? 'bg-[#779A3E] hover:bg-[#668733] text-white'
                      : 'bg-slate-700/50 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <ArrowDownCircle className="w-3.5 h-3.5" />
                  Land on Flange (0 ft)
                </button>
                <button
                  onClick={() => setHoistElevation(6.5)}
                  className="py-1.5 px-2 bg-slate-700 hover:bg-slate-600 rounded text-xs text-white font-medium flex items-center gap-1"
                >
                  <ArrowUpCircle className="w-3.5 h-3.5" />
                  Hoist Up (6.5 ft)
                </button>
              </div>
              {!isAligned && nippleUpState.hoistHeightFt <= 0.5 && (
                <p className="text-[10px] text-[#ED4E33] leading-tight">
                  Cannot land flush: Align stack within ±0.25 inches to engage guide pins.
                </p>
              )}
            </div>

            {/* Lateral Offset Controls */}
            <div className="space-y-2 bg-[#252E38] p-3 rounded border border-slate-700/60">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200">Lateral Flange Displacement</span>
                <span className="font-mono text-slate-300">
                  X: {nippleUpState.lateralOffsetXIn.toFixed(1)}" | Z: {nippleUpState.lateralOffsetZIn.toFixed(1)}"
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="w-6">X:</span>
                  <input
                    type="range"
                    min="-4"
                    max="4"
                    step="0.1"
                    value={nippleUpState.lateralOffsetXIn}
                    onChange={(e) => setLateralAlignment(parseFloat(e.target.value), nippleUpState.lateralOffsetZIn)}
                    className="flex-1 accent-[#3B7EA1] cursor-pointer"
                  />
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="w-6">Z:</span>
                  <input
                    type="range"
                    min="-4"
                    max="4"
                    step="0.1"
                    value={nippleUpState.lateralOffsetZIn}
                    onChange={(e) => setLateralAlignment(nippleUpState.lateralOffsetXIn, parseFloat(e.target.value))}
                    className="flex-1 accent-[#3B7EA1] cursor-pointer"
                  />
                </div>
              </div>
              <button
                onClick={snapToCenterAlignment}
                className="w-full py-1.5 bg-[#3B7EA1]/80 hover:bg-[#3B7EA1] text-white rounded text-xs font-medium flex items-center justify-center gap-1.5 transition-colors mt-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FDB515]" />
                Auto-Align Guide Pins (Zero Center)
              </button>
            </div>

            {/* Angular Tilt (Pitch & Roll) */}
            <div className="space-y-2 bg-[#252E38] p-3 rounded border border-slate-700/60">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200">Rig Sling Tilt (Pitch / Roll)</span>
                <span className="font-mono text-slate-300">
                  P: {nippleUpState.pitchDeg.toFixed(1)}° | R: {nippleUpState.rollDeg.toFixed(1)}°
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="w-10">Pitch:</span>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="0.1"
                    value={nippleUpState.pitchDeg}
                    onChange={(e) => setTiltAlignment(parseFloat(e.target.value), nippleUpState.rollDeg)}
                    className="flex-1 accent-[#3B7EA1] cursor-pointer"
                  />
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="w-10">Roll:</span>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="0.1"
                    value={nippleUpState.rollDeg}
                    onChange={(e) => setTiltAlignment(nippleUpState.pitchDeg, parseFloat(e.target.value))}
                    className="flex-1 accent-[#3B7EA1] cursor-pointer"
                  />
                </div>
              </div>
              <div className="text-[10px] text-slate-400 pt-1 leading-relaxed">
                Alignment Standard: Stack must hang plumb without lateral strain on casing slips during makeup.
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RING GASKET & GROOVE */}
        {activeTab === 'gasket' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3 bg-[#252E38] p-3 rounded border border-slate-700/60">
              <span className="text-xs font-semibold text-slate-200 block">Select Ring Joint Gasket Type</span>
              <div className="space-y-2">
                <button
                  onClick={() => selectNippleUpGasket('BX-154', 'clean')}
                  className={`w-full p-2.5 rounded text-left text-xs border transition-colors flex items-center justify-between ${
                    nippleUpState.gasketType === 'BX-154' && nippleUpState.gasketCondition === 'clean'
                      ? 'bg-[#779A3E]/20 border-[#779A3E] text-white'
                      : 'bg-[#1D2731] border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <div className="font-semibold flex items-center gap-1.5">
                      <Disc className="w-3.5 h-3.5 text-[#FDB515]" />
                      API BX-154 (Clean / New)
                    </div>
                    <div className="text-[10px] text-slate-400">Pressure energized, octagonal steel ring</div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#779A3E]/30 text-[#779A3E] font-semibold">API Spec</span>
                </button>

                <button
                  onClick={() => selectNippleUpGasket('RX-45', 'clean')}
                  className={`w-full p-2.5 rounded text-left text-xs border transition-colors flex items-center justify-between ${
                    nippleUpState.gasketType === 'RX-45'
                      ? 'bg-[#FDB515]/20 border-[#FDB515] text-white'
                      : 'bg-[#1D2731] border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <div className="font-semibold flex items-center gap-1.5">
                      <Disc className="w-3.5 h-3.5 text-slate-400" />
                      API RX-45 (Mismatched Profile)
                    </div>
                    <div className="text-[10px] text-slate-400">Incorrect pitch diameter for 6BX flange</div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#ED4E33]/30 text-[#ED4E33] font-semibold">Fails Test</span>
                </button>

                <button
                  onClick={() => selectNippleUpGasket('BX-154', 'corroded')}
                  className={`w-full p-2.5 rounded text-left text-xs border transition-colors flex items-center justify-between ${
                    nippleUpState.gasketType === 'BX-154' && nippleUpState.gasketCondition === 'corroded'
                      ? 'bg-[#ED4E33]/20 border-[#ED4E33] text-white'
                      : 'bg-[#1D2731] border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <div className="font-semibold flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-[#ED4E33]" />
                      Pitted / Corroded BX-154 (Used)
                    </div>
                    <div className="text-[10px] text-slate-400">Surface pitting across sealing octagonal face</div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#ED4E33]/30 text-[#ED4E33] font-semibold">Reused Part</span>
                </button>
              </div>
            </div>

            <div className="space-y-3 bg-[#252E38] p-3 rounded border border-slate-700/60 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-200 block mb-2">Groove Seating Verification</span>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  Under 14 CCR § 1722.5, inspectors must witness that the ring gasket is seated dry in the machined groove without grease or debris prior to lowering the BOPE stack.
                </p>
                <div className="flex items-center gap-2 p-2 rounded bg-[#1D2731] border border-slate-700 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-[#779A3E]" />
                  <span>Casinghead Ring Groove: <strong>Clean & Inspected</strong></span>
                </div>
              </div>

              <button
                onClick={toggleGasketSeated}
                disabled={nippleUpState.gasketType === 'none'}
                className={`w-full py-2 px-3 rounded text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                  nippleUpState.gasketSeatedInGroove
                    ? 'bg-[#779A3E] text-white'
                    : 'bg-[#3B7EA1] hover:bg-[#326a88] text-white'
                }`}
              >
                <Disc className="w-4 h-4" />
                {nippleUpState.gasketSeatedInGroove ? 'Gasket Seated in Groove' : 'Seat Gasket in Groove'}
              </button>
            </div>

            <div className="space-y-2 bg-[#252E38] p-3 rounded border border-slate-700/60 text-xs">
              <span className="font-semibold text-slate-200 block">Field Inspection Notes</span>
              <ul className="space-y-2 text-slate-300 text-[11px] list-disc list-inside">
                <li>Ring gaskets are <strong>single-use only</strong>; never allow operators to dress or reuse a used ring.</li>
                <li>BX gaskets have an axial pressure passage hole to equalize pressure across the joint.</li>
                <li>Never grease ring gaskets—grease hydro-locks the gasket and yields false initial torque.</li>
              </ul>
            </div>
          </div>
        )}

        {/* TAB 3: FLANGE STUD BOLT TORQUING */}
        {activeTab === 'torque' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Star Pattern Sequence Grid */}
            <div className="space-y-2 bg-[#252E38] p-3 rounded border border-slate-700/60 col-span-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200">12-Bolt API Cross-Star Torquing Sequence</span>
                <span className="font-mono text-[#FDB515] font-semibold">
                  Torque: {nippleUpState.currentTorqueFtLbs} / 1,450 ft-lbs ({nippleUpState.torquedStuds.length}/12 tightened)
                </span>
              </div>

              <div className="grid grid-cols-6 gap-2 pt-2">
                {STAR_PATTERN_ORDER.map((studIdx, orderIdx) => {
                  const isTight = nippleUpState.torquedStuds.includes(studIdx);
                  return (
                    <button
                      key={studIdx}
                      onClick={() => torqueNippleUpStud(studIdx)}
                      className={`p-2 rounded text-center border transition-all ${
                        isTight
                          ? 'bg-[#779A3E]/30 border-[#779A3E] text-white shadow-sm'
                          : 'bg-[#1D2731] border-slate-700 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <div className="text-[10px] text-slate-400 font-mono">Step {orderIdx + 1}</div>
                      <div className="font-bold text-sm">Stud #{studIdx + 1}</div>
                      <div className="text-[10px] font-mono mt-0.5 text-slate-300">
                        {isTight ? '1,450 ft-lb' : 'Loose'}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-slate-400">
                  Tighten in cross-star pairs to prevent cocking the API 6BX flange face.
                </span>
                <button
                  onClick={torqueAllStudsStarPattern}
                  className="py-1.5 px-3 bg-[#779A3E] hover:bg-[#668733] text-white rounded text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Wrench className="w-3.5 h-3.5" />
                  Torque All 12 Studs in Star Pattern
                </button>
              </div>
            </div>

            {/* Spec & Bolt Info */}
            <div className="space-y-3 bg-[#252E38] p-3 rounded border border-slate-700/60 text-xs">
              <span className="font-semibold text-slate-200 block">Flange Makeup Specification</span>
              <div className="space-y-2 text-[11px] text-slate-300 font-mono">
                <div className="flex justify-between border-b border-slate-700/40 pb-1">
                  <span>Flange Type:</span>
                  <span className="text-white">API 11" 5,000 psi 6BX</span>
                </div>
                <div className="flex justify-between border-b border-slate-700/40 pb-1">
                  <span>Bolt Material:</span>
                  <span className="text-white">ASTM A193 B7 Alloy</span>
                </div>
                <div className="flex justify-between border-b border-slate-700/40 pb-1">
                  <span>Nut Specification:</span>
                  <span className="text-white">ASTM A194 2H Heavy Hex</span>
                </div>
                <div className="flex justify-between border-b border-slate-700/40 pb-1">
                  <span>Target Torque:</span>
                  <span className="text-[#FDB515]">1,450 ft-lbs (Lubricated)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: TEST PLUG & WITNESSING */}
        {activeTab === 'test' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Test Plug Deployment */}
            <div className="space-y-3 bg-[#252E38] p-3 rounded border border-slate-700/60">
              <span className="text-xs font-semibold text-slate-200 block">Casing Isolation (BOPE Test Plug)</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Before applying 5,000 psi test pressure, a drill-pipe retrievable BOPE test plug must be run and seated in the casinghead bowl to isolate casing and open formation.
              </p>
              <button
                onClick={toggleNippleUpTestPlug}
                className={`w-full py-2.5 px-3 rounded text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                  nippleUpState.testPlugSeated
                    ? 'bg-[#779A3E] text-white shadow-sm'
                    : 'bg-[#3B7EA1] hover:bg-[#326a88] text-white'
                }`}
              >
                <Anchor className="w-4 h-4" />
                {nippleUpState.testPlugSeated
                  ? 'Test Plug Seated in Casinghead Bowl'
                  : 'Run & Seat BOPE Test Plug'}
              </button>
            </div>

            {/* Pressure Testing Execution */}
            <div className="space-y-3 bg-[#252E38] p-3 rounded border border-slate-700/60">
              <span className="text-xs font-semibold text-slate-200 block">Witness Initial Connection Test</span>
              <div className="space-y-2">
                <button
                  onClick={() => startNippleUpPressureTest('low')}
                  disabled={!nippleUpState.isLanded}
                  className="w-full py-2 px-3 bg-[#1D2731] hover:bg-[#2e3e4e] border border-slate-600 rounded text-xs text-white font-medium flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Play className="w-3.5 h-3.5 text-[#00B0DA]" />
                    <span>Witness Low Test (250 psi / 5 min)</span>
                  </div>
                  <span className="font-mono text-[#00B0DA] font-semibold">250 psi</span>
                </button>

                <button
                  onClick={() => startNippleUpPressureTest('high')}
                  disabled={!nippleUpState.isLanded}
                  className="w-full py-2 px-3 bg-[#1D2731] hover:bg-[#2e3e4e] border border-slate-600 rounded text-xs text-white font-medium flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Play className="w-3.5 h-3.5 text-[#FDB515]" />
                    <span>Witness High Test (5,000 psi / 10 min)</span>
                  </div>
                  <span className="font-mono text-[#FDB515] font-semibold">5,000 psi</span>
                </button>
              </div>

              {nippleUpState.pressureTestStatus === 'passed' && (
                <div className="p-2 rounded bg-[#779A3E]/20 border border-[#779A3E]/40 text-xs text-[#779A3E] font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Connection seal intact. Inspection Form approved for operations.</span>
                </div>
              )}
            </div>

            {/* Regulatory Acceptance Rules */}
            <div className="space-y-2 bg-[#252E38] p-3 rounded border border-slate-700/60 text-xs">
              <span className="font-semibold text-slate-200 block">14 CCR § 1722.5 Pass Criteria</span>
              <ul className="space-y-2 text-slate-300 text-[11px] list-disc list-inside">
                <li>Low pressure: 200–300 psi held for minimum 5 minutes with zero visible leaks.</li>
                <li>High pressure: 100% of rated working pressure held for minimum 10 minutes (maximum allowable drop: 10%).</li>
                <li>Field engineer must personally witness the pressure stabilized on chart recorder.</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
