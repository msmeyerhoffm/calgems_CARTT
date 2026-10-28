/**
 * AccumulatorTestPanel.tsx
 * Interactive 5-Step Drawdown Drill & Boyle's Law Adiabatic Physics Engine
 * Derived directly from BOPE Clinic 2026 Technical Standards.
 */

import React, { useState, useEffect } from 'react';
import { useLesson } from '../context/LessonContext';
import { Gauge, Zap, CheckCircle2, AlertTriangle, RotateCcw, ArrowRight, Activity } from 'lucide-react';

export const AccumulatorTestPanel: React.FC = () => {
  const {
    koomeyState,
    advanceDrawdownStep,
    resetDrawdownTest,
    toggleTriplexPump
  } = useLesson();

  const [activeTab, setActiveTab] = useState<'drill' | 'boyles_law'>('drill');
  const [timerRemaining, setTimerRemaining] = useState<number>(120);

  // 2-minute countdown timer during test execution
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (koomeyState.drawdownStep > 1 && koomeyState.drawdownStep < 7 && timerRemaining > 0) {
      interval = setInterval(() => {
        setTimerRemaining((prev) => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [koomeyState.drawdownStep, timerRemaining]);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const stepsMeta = [
    { num: 1, label: 'Cut Power', targetPsi: '3,000 psi', galMoved: '0.0 gal', desc: 'Isolate triplex pump electrical supply.' },
    { num: 2, label: 'Close Bag', targetPsi: '~1,980 psi', galMoved: '18.7 gal', desc: 'Actuate Annular Preventer to closed position.' },
    { num: 3, label: 'Close Pipe', targetPsi: '~1,810 psi', galMoved: '4.57 gal', desc: 'Close upper pipe rams on drill pipe.' },
    { num: 4, label: 'Open Pipe', targetPsi: '~1,700 psi', galMoved: '4.57 gal', desc: 'Reopen upper pipe rams.' },
    { num: 5, label: 'Actuate Aux', targetPsi: '~1,660 psi', galMoved: '0.20 gal', desc: 'Open HCR hydraulic choke line valve.' },
    { num: 6, label: 'Record PSI', targetPsi: '≥ 1,200 psi', galMoved: 'Total: 28.04 gal', desc: 'Must remain ≥ 200 psi above N2 pre-charge.' }
  ];

  return (
    <div className="w-full text-xs">
      {/* Tab Switcher */}
      <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#526370]/40">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('drill')}
            className={`px-3 py-1 rounded-md font-medium transition-colors ${
              activeTab === 'drill'
                ? 'bg-[#3B7EA1] text-white'
                : 'text-[#EBF1F5]/70 hover:text-white hover:bg-[#1D2731]'
            }`}
          >
            5-Step Drawdown Drill (2-Min Rule)
          </button>
          <button
            onClick={() => setActiveTab('boyles_law')}
            className={`px-3 py-1 rounded-md font-medium transition-colors ${
              activeTab === 'boyles_law'
                ? 'bg-[#3B7EA1] text-white'
                : 'text-[#EBF1F5]/70 hover:text-white hover:bg-[#1D2731]'
            }`}
          >
            Boyle's Law Adiabatic Physics
          </button>
        </div>

        {/* 2-Minute Timer Display */}
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="text-[#DDD5C7]">2-Min Clock:</span>
          <span
            className={`px-2 py-0.5 rounded font-bold ${
              timerRemaining < 20 ? 'bg-[#BB2031] text-white animate-pulse' : 'bg-[#1D2731] text-[#00B0DA]'
            }`}
          >
            {formatTimer(timerRemaining)}
          </span>
        </div>
      </div>

      {activeTab === 'drill' ? (
        <div className="space-y-3">
          {/* Real-time Gauge Cluster Strip */}
          <div className="grid grid-cols-4 gap-2 text-center font-mono">
            <div className="bg-[#1D2731] p-2 rounded-lg border border-[#526370]/40">
              <span className="text-[10px] text-[#DDD5C7] block">ACCUMULATOR PSI</span>
              <span className={`text-base font-bold tabular-nums ${koomeyState.accumulatorPsi >= 1200 ? 'text-[#00B0DA]' : 'text-[#BB2031]'}`}>
                {koomeyState.accumulatorPsi.toLocaleString()}
              </span>
              <span className="text-[9px] text-[#DDD5C7]/70 block">Rated: 3,000 psi</span>
            </div>

            <div className="bg-[#1D2731] p-2 rounded-lg border border-[#526370]/40">
              <span className="text-[10px] text-[#DDD5C7] block">MANIFOLD PSI</span>
              <span className="text-base font-bold text-[#FDB515] tabular-nums">
                {koomeyState.manifoldPsi.toLocaleString()}
              </span>
              <span className="text-[9px] text-[#DDD5C7]/70 block">Regulated: &lt;2000</span>
            </div>

            <div className="bg-[#1D2731] p-2 rounded-lg border border-[#526370]/40">
              <span className="text-[10px] text-[#DDD5C7] block">ANNULAR PSI</span>
              <span className="text-base font-bold text-[#779A3E] tabular-nums">
                {koomeyState.annularRegPsi.toLocaleString()}
              </span>
              <span className="text-[9px] text-[#DDD5C7]/70 block">Regulated: &lt;2000</span>
            </div>

            <div className="bg-[#1D2731] p-2 rounded-lg border border-[#526370]/40">
              <span className="text-[10px] text-[#DDD5C7] block">N2 PRE-CHARGE</span>
              <span className="text-base font-bold text-[#DDD5C7] tabular-nums">
                {koomeyState.n2PrechargePsi.toLocaleString()}
              </span>
              <span className="text-[9px] text-[#DDD5C7]/70 block">Min Stop: 1,200</span>
            </div>
          </div>

          {/* Stepper Progress Bar */}
          <div className="grid grid-cols-6 gap-1.5 py-1">
            {stepsMeta.map((s) => {
              const isCurrent = koomeyState.drawdownStep === s.num;
              const isDone = koomeyState.drawdownStep > s.num;
              return (
                <div
                  key={s.num}
                  className={`p-2 rounded-lg border text-left transition-all ${
                    isCurrent
                      ? 'border-[#00B0DA] bg-[#00B0DA]/10 ring-1 ring-[#00B0DA]'
                      : isDone
                      ? 'border-[#779A3E]/60 bg-[#779A3E]/10'
                      : 'border-[#526370]/40 bg-[#1D2731]/60 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                    <span className="text-[#FDB515]">Step {s.num}</span>
                    {isDone && <CheckCircle2 className="w-3 h-3 text-[#779A3E]" />}
                  </div>
                  <div className="font-semibold text-white truncate text-[11px]">{s.label}</div>
                  <div className="font-mono text-[10px] text-[#00B0DA]">{s.targetPsi}</div>
                  <div className="text-[9px] text-[#DDD5C7]/80 truncate">{s.galMoved}</div>
                </div>
              );
            })}
          </div>

          {/* Step Actions Bar */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTriplexPump}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium text-xs transition-colors ${
                  koomeyState.powerOn
                    ? 'bg-[#779A3E] text-white hover:bg-[#688835]'
                    : 'bg-[#BB2031] text-white hover:bg-[#a61c2b]'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Triplex Pump: {koomeyState.powerOn ? 'ON' : 'OFF'}</span>
              </button>

              <button
                onClick={resetDrawdownTest}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1D2731] hover:bg-[#243340] border border-[#526370]/50 rounded-lg text-xs text-[#DDD5C7]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Drill</span>
              </button>
            </div>

            {koomeyState.drawdownStep < 7 ? (
              <button
                onClick={advanceDrawdownStep}
                className="flex items-center gap-2 px-4 py-1.5 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-medium rounded-lg text-xs transition-all shadow-md"
              >
                <span>Execute {stepsMeta[koomeyState.drawdownStep - 1]?.label || 'Next Step'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <div className="flex items-center gap-2 text-[#779A3E] font-medium text-xs bg-[#779A3E]/10 px-3 py-1.5 rounded-lg border border-[#779A3E]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Drawdown Test Complete: 1,660 psi ≥ 1,200 psi (PASS)</span>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Boyle's Law Adiabatic Physics Breakdown */
        <div className="bg-[#1D2731] p-3 rounded-lg border border-[#526370]/40 space-y-2.5 font-mono text-[11px]">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-[#FDB515] font-bold block mb-1">1. Isothermal Compression (Charging)</span>
              <p className="text-[#DDD5C7] leading-relaxed text-[10px]">
                Formula: <span className="text-[#00B0DA]">P₁ · V₁ = P₂ · V₂</span>
                <br />
                1,000 psi · 10 gal = 3,000 psi · V₂
                <br />
                V₂ = 10,000 / 3,000 = <strong className="text-white">3.333 gal of N₂ @ 3,000 psi</strong>
              </p>
            </div>

            <div>
              <span className="text-[#FDB515] font-bold block mb-1">2. Adiabatic Expansion (Discharge, γ = 1.4)</span>
              <p className="text-[#DDD5C7] leading-relaxed text-[10px]">
                Formula: <span className="text-[#00B0DA]">P₁ · (V₁)¹·⁴ = P₂ · (V₂)¹·⁴</span>
                <br />
                1,200 psi · (V₁)¹·⁴ = 3,000 psi · (3.333)¹·⁴ = 16,184.2
                <br />
                (V₁)¹·⁴ = 13.4868 ⇒ <strong className="text-white">V₁ = 6.413 gal of N₂ @ 1,200 psi</strong>
              </p>
            </div>
          </div>

          <div className="border-t border-[#526370]/40 pt-2 grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#243340] p-2 rounded">
              <span className="text-[10px] text-[#DDD5C7] block">Usable Fluid / Bottle</span>
              <span className="text-sm font-bold text-[#00B0DA]">3.08 gal</span>
              <span className="text-[9px] text-[#DDD5C7]/60 block">(6.413 - 3.333)</span>
            </div>
            <div className="bg-[#243340] p-2 rounded">
              <span className="text-[10px] text-[#DDD5C7] block">Total Usable (16 Bottles)</span>
              <span className="text-sm font-bold text-[#779A3E]">49.28 gal</span>
              <span className="text-[9px] text-[#DDD5C7]/60 block">(30.8% of 160 gal)</span>
            </div>
            <div className="bg-[#243340] p-2 rounded">
              <span className="text-[10px] text-[#DDD5C7] block">Stack Requirement</span>
              <span className="text-sm font-bold text-[#FDB515]">28.04 gal</span>
              <span className="text-[9px] text-[#779A3E] block">Surplus: +75.7% (PASS)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
