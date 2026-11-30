/**
 * TactileEmergencyConsole.tsx — Hands-On Well Abandonment Emergency & Muscle-Memory Console
 *
 * Interactive physical rig-floor controls:
 * - Drawworks Hoist Brake Pulley Lever (Hoisting / Brake Locked / Pull Free)
 * - TIW / FOSV Safety Valve Rotary Handwheel (Twist 0° → 360° Open/Closed)
 * - Koomey 4-Way Hydraulic BOP Ram Lever (Open / Close)
 * - Choke Manifold Cast-Iron Handwheel (0% Open ↔ 50% Controlled Bleed ↔ 100% Closed)
 * - Cement Pump Rotary Throttle Knob (0.0 – 5.0 BPM)
 * - Circulation / Squeeze Manifold Lever (Forward / Hesitation / Reverse)
 * - Vent Diverter Handwheel (Atmosphere ↔ Flare / Containment)
 * - Guarded Red ESD Emergency Shutdown Push-Button
 *
 * Drives real-time telemetry, hazard escalation, muscle-memory step tracking,
 * Guided vs. Timed Stress Test modes, and live subsurface/3D Terminator 3 reactions.
 */

import React, { useEffect, useRef, useState } from 'react';
import { useLesson } from '../context/LessonContext';
import {
  WELL_EMERGENCY_SCENARIOS,
  INITIAL_EMERGENCY_STATE,
  TactileControlId,
  getEmergencyScenario,
  createScenarioStartState,
  tickEmergencyPhysics,
  applyEmergencyControlAction
} from '../data/wellEmergencyData';
import { WellEmergencyControls, WellEmergencyScenarioId } from '../types/cartt';
import { audioSynth } from '../utils/audioSynth';
import {
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  RotateCcw,
  Play,
  Timer,
  Flame,
  Gauge,
  Radio,
  Box,
  Volume2
} from 'lucide-react';

interface Props {
  compact?: boolean;
  onSwitchTo3DAR?: () => void;
}

/** Interactive SVG Cast-Iron Spoke Handwheel that physically spins when clicked or dragged */
const RotaryHandwheel: React.FC<{
  label: string;
  sublabel: string;
  valuePct: number; // 0 to 100
  stateText: string;
  accentColor: string;
  highlighted?: boolean;
  onStep: () => void;
  onSetPct?: (pct: number) => void;
}> = ({ label, sublabel, valuePct, stateText, accentColor, highlighted, onStep, onSetPct }) => {
  const dragStartY = useRef<number | null>(null);
  const startPct = useRef<number>(valuePct);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragStartY.current = e.clientY;
    startPct.current = valuePct;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartY.current === null || !onSetPct) return;
    const deltaY = dragStartY.current - e.clientY;
    if (Math.abs(deltaY) < 6) return;
    const next = Math.max(0, Math.min(100, Math.round((startPct.current + deltaY * 0.9) / 10) * 10));
    if (next !== valuePct) {
      onSetPct(next);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const moved = dragStartY.current !== null && Math.abs(dragStartY.current - e.clientY) >= 8;
    dragStartY.current = null;
    if (!moved) {
      onStep();
    }
  };

  const rotationDeg = Math.round((valuePct / 100) * 360);

  return (
    <div
      className={`p-3 rounded-xl bg-[#161F27] border flex flex-col items-center justify-between gap-2 transition-colors ${
        highlighted
          ? 'border-[#FDB515] shadow-[0_0_0_2px_rgba(253,181,21,0.35)]'
          : 'border-[#526370]/55'
      }`}
    >
      <div className="text-center w-full">
        <div className="text-[11px] font-bold text-white leading-tight truncate">{label}</div>
        <div className="text-[10px] font-mono text-[#DDD5C7]/80 truncate">{sublabel}</div>
      </div>

      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className="relative w-20 h-20 rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-[#00B0DA] select-none touch-none"
        title="Click or drag up/down to twist valve handwheel"
        aria-label={`${label}: ${stateText}`}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-20 h-20 transition-transform duration-300 ease-out"
          style={{ transform: `rotate(${rotationDeg}deg)` }}
        >
          {/* Outer machined rim */}
          <circle cx="50" cy="50" r="42" fill="none" stroke={accentColor} strokeWidth="9" />
          <circle cx="50" cy="50" r="42" fill="none" stroke="#161F27" strokeWidth="2" strokeDasharray="5 6" />
          {/* 6 cast-iron spokes */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line
              key={deg}
              x1="50"
              y1="50"
              x2={50 + 38 * Math.cos((deg * Math.PI) / 180)}
              y2={50 + 38 * Math.sin((deg * Math.PI) / 180)}
              stroke="#9FB0BE"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ))}
          {/* Center brass nut & grip handle indicator */}
          <circle cx="50" cy="50" r="13" fill="#243340" stroke="#DDD5C7" strokeWidth="3" />
          <circle cx="50" cy="11" r="6" fill="#FDB515" stroke="#161F27" strokeWidth="2" />
        </svg>
      </button>

      <div className="w-full text-center">
        <div
          className="font-mono text-[11px] font-bold tabular-nums"
          style={{ color: accentColor }}
        >
          {stateText}
        </div>
        <div className="text-[9px] font-mono text-[#DDD5C7]/65 mt-0.5">Click or drag to twist</div>
      </div>
    </div>
  );
};

/** Interactive Industrial Rotary Knob for Pump Throttle (0.0 – 5.0 BPM) */
const RotaryThrottleKnob: React.FC<{
  valueBpm: number;
  highlighted?: boolean;
  onChange: (bpm: number) => void;
}> = ({ valueBpm, highlighted, onChange }) => {
  const dragStartY = useRef<number | null>(null);
  const startVal = useRef<number>(valueBpm);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartY.current = e.clientY;
    startVal.current = valueBpm;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null) return;
    const deltaY = dragStartY.current - e.clientY;
    const next = Math.max(0, Math.min(5, Math.round((startVal.current + deltaY * 0.04) * 2) / 2));
    if (next !== valueBpm) onChange(next);
  };

  const handlePointerUp = () => {
    dragStartY.current = null;
  };

  // Map 0..5 BPM to -135deg .. +135deg
  const angleDeg = -135 + (valueBpm / 5) * 270;
  const color = valueBpm === 0 ? '#779A3E' : valueBpm >= 3.5 ? '#ED4E33' : '#FDB515';

  return (
    <div
      className={`p-3 rounded-xl bg-[#161F27] border flex flex-col items-center justify-between gap-2 transition-colors ${
        highlighted
          ? 'border-[#FDB515] shadow-[0_0_0_2px_rgba(253,181,21,0.35)]'
          : 'border-[#526370]/55'
      }`}
    >
      <div className="text-center w-full">
        <div className="text-[11px] font-bold text-white leading-tight">Cement Pump Throttle</div>
        <div className="text-[10px] font-mono text-[#DDD5C7]/80">Triplex Rate Dial</div>
      </div>

      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className="relative w-20 h-20 flex items-center justify-center cursor-ns-resize select-none touch-none"
        title="Drag up/down or use - / + buttons to turn throttle knob"
      >
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          {/* Dial arc ticks */}
          {[0, 1, 2, 3, 4, 5].map((tick) => {
            const rad = ((-135 + (tick / 5) * 270 - 90) * Math.PI) / 180;
            const x1 = 50 + 36 * Math.cos(rad);
            const y1 = 50 + 36 * Math.sin(rad);
            const x2 = 50 + 45 * Math.cos(rad);
            const y2 = 50 + 45 * Math.sin(rad);
            const stroke = tick === 0 ? '#779A3E' : tick >= 4 ? '#ED4E33' : '#DDD5C7';
            return <line key={tick} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth="3" strokeLinecap="round" />;
          })}
          {/* Rotating knurled knob */}
          <g transform={`rotate(${angleDeg} 50 50)`} className="transition-transform duration-150">
            <circle cx="50" cy="50" r="29" fill="#243340" stroke={color} strokeWidth="4" />
            <line x1="50" y1="50" x2="50" y2="23" stroke="#FDB515" strokeWidth="5" strokeLinecap="round" />
            <circle cx="50" cy="50" r="6" fill="#526370" />
          </g>
        </svg>
      </div>

      <div className="flex items-center justify-between w-full gap-1">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, Number((valueBpm - 0.5).toFixed(1))))}
          className="px-2 py-1 rounded bg-[#243340] hover:bg-[#3B7EA1] text-white font-mono text-xs font-bold"
          aria-label="Decrease pump rate"
        >
          −
        </button>
        <span className="font-mono text-xs font-bold tabular-nums" style={{ color }}>
          {valueBpm.toFixed(1)} BPM
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(5, Number((valueBpm + 0.5).toFixed(1))))}
          className="px-2 py-1 rounded bg-[#243340] hover:bg-[#3B7EA1] text-white font-mono text-xs font-bold"
          aria-label="Increase pump rate"
        >
          +
        </button>
      </div>
    </div>
  );
};

/** Physical Mechanical Lever / Pulley Handle with Distinct Detent Slots */
const MechanicalLever: React.FC<{
  label: string;
  sublabel: string;
  options: { id: string; label: string; color: string }[];
  value: string;
  highlighted?: boolean;
  showPulleyDrum?: boolean;
  onChange: (val: string) => void;
}> = ({ label, sublabel, options, value, highlighted, showPulleyDrum, onChange }) => {
  const activeIndex = Math.max(0, options.findIndex((o) => o.id === value));
  const activeOpt = options[activeIndex] || options[0];

  return (
    <div
      className={`p-3 rounded-xl bg-[#161F27] border flex flex-col justify-between gap-2 transition-colors ${
        highlighted
          ? 'border-[#FDB515] shadow-[0_0_0_2px_rgba(253,181,21,0.35)]'
          : 'border-[#526370]/55'
      }`}
    >
      <div className="flex items-center justify-between gap-1">
        <div className="min-w-0">
          <div className="text-[11px] font-bold text-white leading-tight truncate">{label}</div>
          <div className="text-[10px] font-mono text-[#DDD5C7]/80 truncate">{sublabel}</div>
        </div>
        {showPulleyDrum && (
          <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0">
            <circle cx="18" cy="18" r="13" fill="#243340" stroke="#9FB0BE" strokeWidth="3" />
            <circle cx="18" cy="18" r="5" fill={activeOpt.color} />
            <line x1="18" y1="5" x2="18" y2="31" stroke="#DDD5C7" strokeWidth="2" opacity="0.5" />
            <line x1="5" y1="18" x2="31" y2="18" stroke="#DDD5C7" strokeWidth="2" opacity="0.5" />
          </svg>
        )}
      </div>

      {/* Physical lever track + clickable detent stops */}
      <div className="flex items-stretch gap-2.5 my-0.5">
        <div className="w-5 rounded-full bg-[#0E151B] border border-[#526370]/60 relative flex items-center justify-center py-1 shrink-0">
          <div
            className="w-4 h-4 rounded-full border-2 border-white shadow-md transition-all duration-200 absolute left-0.5"
            style={{
              backgroundColor: activeOpt.color,
              top:
                options.length === 2
                  ? activeIndex === 0
                    ? '12%'
                    : '68%'
                  : activeIndex === 0
                    ? '6%'
                    : activeIndex === 1
                      ? '40%'
                      : '74%'
            }}
          />
        </div>
        <div className="flex-1 flex flex-col gap-1">
          {options.map((opt) => {
            const selected = opt.id === value;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChange(opt.id)}
                className={`w-full text-left px-2 py-1.5 rounded-lg font-mono text-[10px] font-bold border transition-colors ${
                  selected
                    ? 'text-slate-950 border-white shadow-sm'
                    : 'bg-[#243340] text-[#EBF1F5]/80 border-[#526370]/45 hover:text-white hover:border-[#00B0DA]'
                }`}
                style={selected ? { backgroundColor: opt.color } : undefined}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const TactileEmergencyConsole: React.FC<Props> = ({ compact = false, onSwitchTo3DAR }) => {
  const { wellboreState, setWellboreState } = useLesson();
  const [esdGuardOpen, setEsdGuardOpen] = useState<boolean>(false);

  const em = wellboreState.emergencyState || INITIAL_EMERGENCY_STATE;
  const activeScenario = getEmergencyScenario(em.activeScenario);
  const expectedControlId =
    em.status === 'active' && activeScenario && em.drillMode === 'guided'
      ? activeScenario.steps[em.currentStepIndex]?.controlId
      : null;

  // Real-time 1-second physics & escalation loop while an emergency drill is active
  useEffect(() => {
    if (em.status !== 'active' || em.activeScenario === 'none') return;
    const timer = window.setInterval(() => {
      setWellboreState((prev) => {
        const cur = prev.emergencyState || INITIAL_EMERGENCY_STATE;
        if (cur.status !== 'active') return prev;
        const ticked = tickEmergencyPhysics(cur);
        if (ticked.status === 'escalated' && cur.status === 'active') {
          audioSynth.playWarningBeep();
        }
        return {
          ...prev,
          casingPressurePsi: ticked.casingPsi,
          squeezePressurePsi: ticked.pumpPsi > 0 ? ticked.pumpPsi : prev.squeezePressurePsi,
          waterOverflowBbls:
            ticked.activeScenario === 'cement_overfill_stuck' && ticked.pitGainBbls > 0
              ? ticked.pitGainBbls
              : prev.waterOverflowBbls,
          emergencyState: ticked
        };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [em.status, em.activeScenario, setWellboreState]);

  const startScenario = (
    scenarioId: Exclude<WellEmergencyScenarioId, 'none'>,
    mode: 'guided' | 'stress_test' = em.drillMode
  ) => {
    if (scenarioId === 'h2s_sour_release') audioSynth.playH2SSiren();
    else audioSynth.playWarningBeep();
    setEsdGuardOpen(false);

    const nextEm = createScenarioStartState(scenarioId, mode);
    setWellboreState((prev) => ({
      ...prev,
      subView: 'emergency_drills',
      cameraPreset:
        scenarioId === 'bofw_frac_lost_circ' || scenarioId === 'h2s_sour_release' || scenarioId === 'trapped_pressure_scp'
          ? 'surface_bfw'
          : scenarioId === 'gas_kick_swab'
            ? 'hydrocarbon'
            : 'full',
      // Synchronize Terminator 3 physical subsurface state to match the emergency scenario
      perfs1715Shot: scenarioId === 'bofw_frac_lost_circ' ? true : prev.perfs1715Shot,
      bottomPlugPumpedCf: scenarioId === 'cement_overfill_stuck' ? 255 : scenarioId === 'gas_kick_swab' ? 0 : prev.bottomPlugPumpedCf,
      bottomPlugTopFt: scenarioId === 'cement_overfill_stuck' ? 4115 : scenarioId === 'gas_kick_swab' ? 6024 : prev.bottomPlugTopFt,
      tubingDepthFt: scenarioId === 'cement_overfill_stuck' ? 4520 : scenarioId === 'gas_kick_swab' ? 4900 : prev.tubingDepthFt,
      tubingStuckInCement: scenarioId === 'cement_overfill_stuck',
      waterFluidLevelFt: scenarioId === 'cement_overfill_stuck' ? 0 : prev.waterFluidLevelFt,
      waterOverflowBbls: scenarioId === 'cement_overfill_stuck' ? 11.4 : 0,
      squeezePressurePsi: scenarioId === 'bofw_frac_lost_circ' ? 2180 : 1150,
      casingPressurePsi: nextEm.casingPsi,
      cementErrorMode:
        scenarioId === 'bofw_frac_lost_circ'
          ? 'formation_frac'
          : scenarioId === 'cement_overfill_stuck'
            ? 'tubing_stuck'
            : 'none',
      emergencyState: nextEm
    }));
  };

  const handleControlChange = (
    controlId: TactileControlId,
    patch: Partial<WellEmergencyControls>
  ) => {
    setWellboreState((prev) => {
      const cur = prev.emergencyState || INITIAL_EMERGENCY_STATE;
      const { nextState, sound } = applyEmergencyControlAction(cur, controlId, patch);

      if (sound === 'ram') audioSynth.playRamActuation();
      else if (sound === 'ratchet') audioSynth.playWheelRatchet();
      else if (sound === 'hiss') audioSynth.playHighPressureHiss(0.45);
      else if (sound === 'warning') audioSynth.playWarningBeep();
      else if (sound === 'success') audioSynth.playSuccessChime();
      else audioSynth.playSwitchClick();

      // Reflect physical control actions back onto the wellbore visuals immediately
      const nextTubingDepth =
        cur.activeScenario === 'cement_overfill_stuck' && nextState.controls.hoistBrake === 'pull_free'
          ? 3800
          : prev.tubingDepthFt;

      return {
        ...prev,
        tubingDepthFt: nextTubingDepth,
        tubingStuckInCement:
          cur.activeScenario === 'cement_overfill_stuck' && nextState.status === 'secured'
            ? false
            : prev.tubingStuckInCement,
        waterOverflowBbls:
          cur.activeScenario === 'cement_overfill_stuck' && nextState.controls.pumpThrottleBpm === 0
            ? Number(Math.max(0, prev.waterOverflowBbls - 4).toFixed(1))
            : prev.waterOverflowBbls,
        cementErrorMode:
          cur.activeScenario === 'bofw_frac_lost_circ' && nextState.status === 'secured'
            ? 'none'
            : prev.cementErrorMode,
        emergencyState: nextState
      };
    });
  };

  const handleResetStandby = () => {
    audioSynth.playSwitchClick();
    setEsdGuardOpen(false);
    setWellboreState((prev) => ({
      ...prev,
      tubingStuckInCement: false,
      waterOverflowBbls: 0,
      cementErrorMode: 'none',
      emergencyState: { ...INITIAL_EMERGENCY_STATE, drillMode: em.drillMode }
    }));
  };

  const safetyGrade =
    em.status === 'secured'
      ? em.mistakes === 0 && em.elapsedSeconds <= 35
        ? 'A+ · Field Ready Reflexes'
        : em.mistakes <= 1
          ? 'A · Compliant Containment'
          : 'B · Secured (Review Sequence)'
      : null;

  return (
    <div className="space-y-3 text-xs">
      {/* 1. SCENARIO PICKER & DRILL MODE HEADER */}
      <div className="bg-[#1D2731] rounded-xl border border-[#526370]/50 p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono text-[#ED4E33] font-bold flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Well Abandonment Hands-On Emergency &amp; Muscle-Memory Simulator</span>
            </div>
            <p className="text-[11px] text-[#EBF1F5]/80 mt-0.5">
              Twist handwheels, dial pump throttles, and pull rig levers in the proper CalGEM / API RP 53 sequence while watching Terminator 3 react live.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {/* Guided vs. Stress Test Toggle */}
            <div className="flex items-center p-0.5 rounded-lg bg-[#161F27] border border-[#526370]/50">
              <button
                type="button"
                onClick={() => {
                  audioSynth.playSwitchClick();
                  setWellboreState((prev) => ({
                    ...prev,
                    emergencyState: { ...(prev.emergencyState || INITIAL_EMERGENCY_STATE), drillMode: 'guided' }
                  }));
                }}
                className={`px-2.5 py-1 rounded-md font-semibold text-[11px] whitespace-nowrap transition-colors ${
                  em.drillMode === 'guided'
                    ? 'bg-[#3B7EA1] text-white'
                    : 'text-[#DDD5C7] hover:text-white'
                }`}
              >
                Guided Muscle-Memory
              </button>
              <button
                type="button"
                onClick={() => {
                  audioSynth.playSwitchClick();
                  setWellboreState((prev) => ({
                    ...prev,
                    emergencyState: { ...(prev.emergencyState || INITIAL_EMERGENCY_STATE), drillMode: 'stress_test' }
                  }));
                }}
                className={`px-2.5 py-1 rounded-md font-semibold text-[11px] whitespace-nowrap transition-colors ${
                  em.drillMode === 'stress_test'
                    ? 'bg-[#BB2031] text-white'
                    : 'text-[#DDD5C7] hover:text-white'
                }`}
              >
                Timed Stress Drill (No Hints)
              </button>
            </div>

            {onSwitchTo3DAR && (
              <button
                type="button"
                onClick={onSwitchTo3DAR}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#00B0DA] hover:bg-[#00c4f2] text-slate-950 font-bold text-[11px] whitespace-nowrap"
              >
                <Box className="w-3.5 h-3.5" />
                <span>Watch in 3D/AR</span>
              </button>
            )}

            {em.activeScenario !== 'none' && (
              <button
                type="button"
                onClick={() =>
                  activeScenario ? startScenario(activeScenario.id, em.drillMode) : handleResetStandby()
                }
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#243340] border border-[#526370]/60 text-[#DDD5C7] hover:text-white text-[11px] whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restart Drill</span>
              </button>
            )}
          </div>
        </div>

        {/* 5 High-Danger Well Abandonment Scenarios Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-1.5">
          {WELL_EMERGENCY_SCENARIOS.map((sc) => {
            const isActive = em.activeScenario === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => startScenario(sc.id, em.drillMode)}
                className={`text-left p-2 rounded-lg border transition-colors ${
                  isActive
                    ? 'bg-[#BB2031]/30 border-[#ED4E33] text-white'
                    : 'bg-[#243340] border-[#526370]/50 text-[#EBF1F5]/85 hover:border-[#FDB515]'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                  <span
                    className={
                      sc.severity === 'CRITICAL'
                        ? 'text-[#ED4E33] font-bold'
                        : sc.severity === 'SEVERE'
                          ? 'text-[#FDB515] font-bold'
                          : 'text-[#00B0DA] font-bold'
                    }
                  >
                    {sc.severity}
                  </span>
                  <Play className="w-3 h-3 opacity-80 shrink-0" />
                </div>
                <div className="font-semibold text-[11px] leading-snug mt-0.5 text-white">
                  {sc.shortTitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. ACTIVE SCENARIO BRIEF + LIVE RIG TELEMETRY INSTRUMENT CLUSTER */}
      {activeScenario ? (
        <div className="space-y-3">
          {/* Status + Timer + Hazard Meter */}
          <div
            className={`rounded-xl border p-3 flex flex-wrap items-center justify-between gap-3 ${
              em.status === 'secured'
                ? 'bg-[#1D2E20] border-[#779A3E]'
                : em.status === 'escalated'
                  ? 'bg-[#3A1419] border-[#ED4E33]'
                  : 'bg-[#2A1A1E] border-[#ED4E33]/80'
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#DDD5C7]">
                <span className="font-bold text-white">
                  {em.status === 'secured'
                    ? 'WELL SECURED'
                    : em.status === 'escalated'
                      ? 'INCIDENT ESCALATED'
                      : 'EMERGENCY IN PROGRESS'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeScenario.regulatoryBasis}</span>
              </div>
              <h4 className="font-serif font-bold text-sm text-white mt-0.5">{activeScenario.title}</h4>
              <p className="text-[11px] text-[#EBF1F5]/90 mt-0.5">{em.lastFeedback}</p>
            </div>

            {/* Timer + Escalation Progress + Grade */}
            <div className="flex items-center gap-3 font-mono shrink-0">
              <div className="text-right">
                <div className="text-[10px] text-[#DDD5C7] flex items-center justify-end gap-1">
                  <Timer className="w-3 h-3 text-[#FDB515]" />
                  <span>ELAPSED</span>
                </div>
                <div className="text-base font-bold text-white tabular-nums">{em.elapsedSeconds}s</div>
              </div>

              <div className="w-32">
                <div className="flex justify-between text-[10px]">
                  <span className="text-[#DDD5C7]">HAZARD</span>
                  <span
                    className={`font-bold tabular-nums ${
                      em.hazardLevelPercent >= 75
                        ? 'text-[#ED4E33]'
                        : em.hazardLevelPercent >= 40
                          ? 'text-[#FDB515]'
                          : 'text-[#779A3E]'
                    }`}
                  >
                    {Math.round(em.hazardLevelPercent)}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[#161F27] border border-[#526370]/60 overflow-hidden mt-1">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, em.hazardLevelPercent)}%`,
                      backgroundColor:
                        em.hazardLevelPercent >= 75
                          ? '#ED4E33'
                          : em.hazardLevelPercent >= 40
                            ? '#FDB515'
                            : '#779A3E'
                    }}
                  />
                </div>
              </div>

              {safetyGrade && (
                <div className="px-2.5 py-1.5 rounded-lg bg-[#779A3E] text-slate-950 font-bold text-[11px]">
                  {safetyGrade}
                </div>
              )}
            </div>
          </div>

          {/* 5 Live Analog/Digital Rig Floor Instrument Gauges */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono">
            {[
              {
                label: 'Casing / Annulus',
                val: `${em.casingPsi.toLocaleString()} psi`,
                status: em.casingPsi > 600 ? 'HIGH' : em.casingPsi > 250 ? 'ELEVATED' : 'SAFE',
                color: em.casingPsi > 600 ? '#ED4E33' : em.casingPsi > 250 ? '#FDB515' : '#779A3E'
              },
              {
                label: 'Pump / Squeeze',
                val: `${em.pumpPsi.toLocaleString()} psi`,
                status: em.pumpPsi > 1850 ? 'FRAC >1,850' : em.pumpPsi > 1200 ? 'HIGH' : 'NOMINAL',
                color: em.pumpPsi > 1850 ? '#ED4E33' : em.pumpPsi > 1200 ? '#FDB515' : '#00B0DA'
              },
              {
                label: 'Pit Gain / Loss',
                val: `${em.pitGainBbls > 0 ? '+' : ''}${em.pitGainBbls.toFixed(1)} bbl`,
                status: Math.abs(em.pitGainBbls) >= 5 ? 'FLOW ALERT' : 'STABLE',
                color: Math.abs(em.pitGainBbls) >= 5 ? '#ED4E33' : '#779A3E'
              },
              {
                label: 'H₂S Sensor',
                val: `${em.h2sPpm} ppm`,
                status: em.h2sPpm >= 20 ? 'EVACUATE' : em.h2sPpm >= 10 ? 'PEL ALARM' : 'CLEAR',
                color: em.h2sPpm >= 20 ? '#ED4E33' : em.h2sPpm >= 10 ? '#FDB515' : '#779A3E'
              },
              {
                label: 'Hookload Wt',
                val: `${em.hookloadKlbs} klbs`,
                status: em.hookloadKlbs >= 50 ? 'OVERPULL' : 'NORMAL',
                color: em.hookloadKlbs >= 50 ? '#ED4E33' : '#00B0DA'
              }
            ].map((g) => (
              <div
                key={g.label}
                className="bg-[#161F27] p-2 rounded-xl border border-[#526370]/50 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-[9px] text-[#DDD5C7]">
                  <span className="truncate">{g.label}</span>
                  <Gauge className="w-3 h-3 shrink-0 opacity-70" />
                </div>
                <div className="text-sm font-bold text-white tabular-nums mt-0.5">{g.val}</div>
                <div className="text-[9px] font-bold mt-0.5" style={{ color: g.color }}>
                  {g.status}
                </div>
              </div>
            ))}
          </div>

          {/* 3. PHYSICAL RIG-FLOOR TACTILE CONTROL DECK (KNOBS, HANDWHEELS, LEVERS, PULLEY BRAKE & ESD) */}
          <div className="bg-[#1D2731] rounded-xl border border-[#526370]/50 p-3 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="font-mono font-bold text-[#00B0DA] flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5" />
                <span>Physical Rig-Floor Controls — Click or Drag Knobs, Handwheels &amp; Levers</span>
              </span>
              <span className="font-mono text-[10px] text-[#DDD5C7]">
                Steps Completed: {em.currentStepIndex}/4 · Errors: {em.mistakes}
              </span>
            </div>

            <div className={`grid grid-cols-2 ${compact ? 'md:grid-cols-4' : 'md:grid-cols-4 xl:grid-cols-7'} gap-2.5`}>
              {/* 1. Drawworks Hoist Brake Pulley Lever */}
              <MechanicalLever
                label="Hoist Brake Pulley"
                sublabel="Drawworks Drum"
                showPulleyDrum
                value={em.controls.hoistBrake}
                highlighted={expectedControlId === 'hoistBrake'}
                options={[
                  { id: 'hoisting', label: 'HOISTING UP', color: '#FDB515' },
                  { id: 'locked', label: 'BRAKE LOCKED', color: '#779A3E' },
                  { id: 'pull_free', label: 'PULL FREE', color: '#00B0DA' }
                ]}
                onChange={(val) =>
                  handleControlChange('hoistBrake', {
                    hoistBrake: val as WellEmergencyControls['hoistBrake']
                  })
                }
              />

              {/* 2. TIW / FOSV Safety Valve Handwheel */}
              <RotaryHandwheel
                label="TIW Safety Valve"
                sublabel="Tubing Bore FOSV"
                valuePct={em.controls.tiwValve === 'closed' ? 100 : 0}
                stateText={em.controls.tiwValve === 'closed' ? 'CLOSED (SEALED)' : 'OPEN BORE'}
                accentColor={em.controls.tiwValve === 'closed' ? '#779A3E' : '#ED4E33'}
                highlighted={expectedControlId === 'tiwValve'}
                onStep={() =>
                  handleControlChange('tiwValve', {
                    tiwValve: em.controls.tiwValve === 'closed' ? 'open' : 'closed'
                  })
                }
                onSetPct={(pct) =>
                  handleControlChange('tiwValve', {
                    tiwValve: pct >= 50 ? 'closed' : 'open'
                  })
                }
              />

              {/* 3. Koomey 4-Way Hydraulic BOP Ram Lever */}
              <MechanicalLever
                label="Koomey BOP Rams"
                sublabel="3,000 psi Stack"
                value={em.controls.bopRamLever}
                highlighted={expectedControlId === 'bopRamLever'}
                options={[
                  { id: 'open', label: 'RAMS OPEN', color: '#ED4E33' },
                  { id: 'closed', label: 'RAMS CLOSED', color: '#779A3E' }
                ]}
                onChange={(val) =>
                  handleControlChange('bopRamLever', {
                    bopRamLever: val as WellEmergencyControls['bopRamLever']
                  })
                }
              />

              {/* 4. Choke Manifold Cast-Iron Handwheel */}
              <RotaryHandwheel
                label="Choke Handwheel"
                sublabel="Backpressure / Bleed"
                valuePct={em.controls.chokeTurns}
                stateText={
                  em.controls.chokeTurns >= 90
                    ? '100% CLOSED'
                    : em.controls.chokeTurns >= 30
                      ? `${em.controls.chokeTurns}% BLEED`
                      : '0% FULL OPEN'
                }
                accentColor={
                  em.controls.chokeTurns >= 90
                    ? '#779A3E'
                    : em.controls.chokeTurns >= 30
                      ? '#FDB515'
                      : '#00B0DA'
                }
                highlighted={expectedControlId === 'chokeTurns'}
                onStep={() => {
                  const next = em.controls.chokeTurns < 30 ? 50 : em.controls.chokeTurns < 90 ? 100 : 0;
                  handleControlChange('chokeTurns', { chokeTurns: next });
                }}
                onSetPct={(pct) => handleControlChange('chokeTurns', { chokeTurns: pct })}
              />

              {/* 5. Cement Pump Throttle Rotary Knob */}
              <RotaryThrottleKnob
                valueBpm={em.controls.pumpThrottleBpm}
                highlighted={expectedControlId === 'pumpThrottleBpm'}
                onChange={(bpm) => handleControlChange('pumpThrottleBpm', { pumpThrottleBpm: bpm })}
              />

              {/* 6. Circulation / Squeeze Manifold Lever */}
              <MechanicalLever
                label="Circ / Sqz Manifold"
                sublabel="Flow Path Selector"
                value={em.controls.circManifold}
                highlighted={expectedControlId === 'circManifold'}
                options={[
                  { id: 'forward', label: 'FORWARD PUMP', color: '#FDB515' },
                  { id: 'hesitation', label: 'HESITATION HOLD', color: '#779A3E' },
                  { id: 'reverse', label: 'REVERSE CIRC', color: '#00B0DA' }
                ]}
                onChange={(val) =>
                  handleControlChange('circManifold', {
                    circManifold: val as WellEmergencyControls['circManifold']
                  })
                }
              />

              {/* 7. Guarded Red ESD Push-Button + Vent Diverter Switch */}
              <div
                className={`p-3 rounded-xl bg-[#161F27] border flex flex-col justify-between gap-2 transition-colors ${
                  expectedControlId === 'esdPressed' || expectedControlId === 'ventDiverter'
                    ? 'border-[#FDB515] shadow-[0_0_0_2px_rgba(253,181,21,0.35)]'
                    : 'border-[#526370]/55'
                }`}
              >
                <div className="text-center">
                  <div className="text-[11px] font-bold text-white leading-tight">ESD &amp; Flare Vent</div>
                  <div className="text-[10px] font-mono text-[#DDD5C7]/80">Remote Isolation</div>
                </div>

                {/* Guarded ESD Mushroom Button */}
                <button
                  type="button"
                  onClick={() => {
                    if (!esdGuardOpen && !em.controls.esdPressed) {
                      audioSynth.playSwitchClick();
                      setEsdGuardOpen(true);
                      return;
                    }
                    handleControlChange('esdPressed', { esdPressed: !em.controls.esdPressed });
                  }}
                  className={`w-full py-2 px-2 rounded-lg font-mono text-[10px] font-bold border-2 transition-all flex items-center justify-center gap-1 ${
                    em.controls.esdPressed
                      ? 'bg-[#779A3E] border-white text-slate-950'
                      : esdGuardOpen
                        ? 'bg-[#BB2031] hover:bg-[#ED4E33] border-[#FDB515] text-white'
                        : 'bg-[#243340] hover:bg-[#3A1419] border-[#ED4E33]/70 text-[#FDB515]'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {em.controls.esdPressed
                      ? 'ESD TRIPPED'
                      : esdGuardOpen
                        ? 'PRESS RED ESD!'
                        : 'FLIP ESD GUARD'}
                  </span>
                </button>

                {/* Vent Diverter Toggle */}
                <button
                  type="button"
                  onClick={() =>
                    handleControlChange('ventDiverter', {
                      ventDiverter:
                        em.controls.ventDiverter === 'flare_contain' ? 'atmosphere' : 'flare_contain'
                    })
                  }
                  className={`w-full py-1.5 px-2 rounded-lg font-mono text-[10px] font-bold border transition-colors ${
                    em.controls.ventDiverter === 'flare_contain'
                      ? 'bg-[#3B7EA1] border-[#00B0DA] text-white'
                      : 'bg-[#243340] border-[#526370]/60 text-[#DDD5C7] hover:text-white'
                  }`}
                >
                  Vent: {em.controls.ventDiverter === 'flare_contain' ? 'FLARE / TANK' : 'ATMOSPHERE'}
                </button>
              </div>
            </div>

            {/* Step 4 Regulatory Field Verification / Muster Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#526370]/40">
              <div className="text-[11px] text-[#DDD5C7]">
                <span className="font-mono font-bold text-[#FDB515]">Field Procedure Sign-Off: </span>
                <span>{activeScenario.operationPhase}</span>
              </div>
              <button
                type="button"
                onClick={() => handleControlChange('crewProtocolLogged', { crewProtocolLogged: true })}
                disabled={em.controls.crewProtocolLogged}
                className={`px-3.5 py-2 rounded-lg font-bold text-xs flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  em.controls.crewProtocolLogged
                    ? 'bg-[#779A3E] text-slate-950 cursor-default'
                    : expectedControlId === 'crewProtocolLogged' ||
                        (expectedControlId === 'chokeTurns' && em.controls.chokeTurns >= 90)
                      ? 'bg-[#FDB515] hover:bg-[#e5a312] text-slate-950 shadow-md'
                      : 'bg-[#243340] hover:bg-[#3B7EA1] text-white border border-[#526370]/60'
                }`}
              >
                <Radio className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {em.controls.crewProtocolLogged
                    ? 'Protocol Logged & Verified'
                    : activeScenario.protocolButtonLabel}
                </span>
              </button>
            </div>
          </div>

          {/* 4. MUSCLE-MEMORY STEP TRACKER (SHOWN IN GUIDED MODE OR AFTER COMPLETION) */}
          {(em.drillMode === 'guided' || em.status !== 'active') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {activeScenario.steps.map((st, idx) => {
                const done = idx < em.currentStepIndex || em.status === 'secured';
                const current = idx === em.currentStepIndex && em.status === 'active';
                return (
                  <div
                    key={st.index}
                    className={`p-2.5 rounded-xl border transition-colors ${
                      done
                        ? 'bg-[#1D2E20] border-[#779A3E]'
                        : current
                          ? 'bg-[#243340] border-[#FDB515]'
                          : 'bg-[#161F27] border-[#526370]/45 opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                      <span className={done ? 'text-[#779A3E] font-bold' : current ? 'text-[#FDB515] font-bold' : 'text-[#DDD5C7]'}>
                        Step {idx + 1} · {st.citation}
                      </span>
                      {done ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#779A3E] shrink-0" />
                      ) : current ? (
                        <AlertTriangle className="w-3.5 h-3.5 text-[#FDB515] shrink-0" />
                      ) : null}
                    </div>
                    <div className="font-semibold text-white text-xs mt-1">{st.title}</div>
                    <div className="font-mono text-[10px] text-[#00B0DA] mt-0.5">{st.targetActionLabel}</div>
                    <p className="text-[10px] text-[#DDD5C7]/85 mt-1 leading-snug">{st.safetyRationale}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Standby Overview Card when no drill is running yet */
        <div className="bg-[#161F27] rounded-xl border border-[#526370]/50 p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl space-y-1">
            <h4 className="font-serif font-bold text-sm text-white">
              Ready for Hands-On Well Abandonment Emergency Practice
            </h4>
            <p className="text-xs text-[#EBF1F5]/85 leading-relaxed">
              Choose any of the 5 real-world California Well Abandonment emergencies above to trigger live pressure gauges, rising gas plumes, H₂S alarms, or formation fractures on Terminator 3 — then physically twist the valve handwheels, dial back the pump throttle, and throw the Koomey BOP and drawworks brake levers to build muscle memory.
            </p>
          </div>
          <button
            type="button"
            onClick={() => startScenario('gas_kick_swab', 'guided')}
            className="px-4 py-2.5 rounded-xl bg-[#BB2031] hover:bg-[#ED4E33] text-white font-bold text-xs flex items-center gap-2 shadow-lg whitespace-nowrap"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Launch Drill 1: Sudden Gas Kick</span>
          </button>
        </div>
      )}
    </div>
  );
};
