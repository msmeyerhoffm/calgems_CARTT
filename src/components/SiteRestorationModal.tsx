/**
 * SiteRestorationModal.tsx — Real-Photo Well Abandonment Site Inspection Audit
 * Side-by-side comparison of Properly Abandoned ("Just a Clean Field" — OG159 PASS)
 * vs. Improperly Abandoned (Corroded Stub, Leftover Pipes, Stained Soil — VIOLATION)
 * plus the mandatory 6-ft Excavated Welded "00197" Casing Plate inspection.
 */

import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Camera,
  ShieldCheck,
  Columns2,
  Wrench
} from 'lucide-react';
import { SITE_RESTORATION_DATA, WELL_ABD_IMAGES } from '../data/wellAbandonmentData';
import { audioSynth } from '../utils/audioSynth';

export type RestorationModalMode =
  | 'compare'
  | 'right'
  | 'right_multiwell'
  | 'wrong'
  | 'cutoff_plate'
  | 'field_ref';

interface Props {
  isOpen: boolean;
  initialMode?: RestorationModalMode;
  onClose: () => void;
}

export const SiteRestorationModal: React.FC<Props> = ({
  isOpen,
  initialMode = 'compare',
  onClose
}) => {
  const [viewMode, setViewMode] = useState<RestorationModalMode>(initialMode);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isOpen) {
      setViewMode(initialMode);
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const toggleFinding = (id: string) => {
    audioSynth.playSwitchClick();
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 select-none">
      <div className="bg-[#1D2731] border border-[#526370]/70 rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#243340] border-b border-[#526370]/50">
          <div>
            <span className="text-[10px] font-mono text-[#FDB515] uppercase tracking-wider block">
              CalGEM 14 CCR § 1723.5 &amp; § 1776 · Form OG159 Final Site Inspection
            </span>
            <h2 className="font-serif font-bold text-base text-white">
              Well Abandonment Restoration: Standalone Field vs. Multi-Well Lease vs. Violations
            </h2>
          </div>
          <button
            onClick={() => {
              audioSynth.playSwitchClick();
              onClose();
            }}
            className="text-[#EBF1F5]/70 hover:text-white p-1.5 rounded-lg hover:bg-[#1D2731]"
            aria-label="Close Site Restoration Inspection"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View Mode Switcher Bar */}
        <div className="flex flex-wrap items-center gap-2 px-5 py-2.5 bg-[#1D2731] border-b border-[#526370]/40 text-xs">
          <button
            onClick={() => { audioSynth.playSwitchClick(); setViewMode('compare'); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
              viewMode === 'compare'
                ? 'bg-[#3B7EA1] text-white'
                : 'bg-[#243340] text-[#EBF1F5]/80 hover:text-white'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>Compare All 3 (Right vs. Multi-Well vs. Wrong)</span>
          </button>

          <button
            onClick={() => { audioSynth.playSwitchClick(); setViewMode('right'); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
              viewMode === 'right'
                ? 'bg-[#779A3E] text-white'
                : 'bg-[#243340] text-[#EBF1F5]/80 hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Abandoned Right (Clean Field)</span>
          </button>

          <button
            onClick={() => { audioSynth.playSwitchClick(); setViewMode('right_multiwell'); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
              viewMode === 'right_multiwell'
                ? 'bg-[#779A3E] text-white'
                : 'bg-[#243340] text-[#EBF1F5]/80 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Right (Active Multi-Well Lease)</span>
          </button>

          <button
            onClick={() => { audioSynth.playSwitchClick(); setViewMode('wrong'); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
              viewMode === 'wrong'
                ? 'bg-[#BB2031] text-white'
                : 'bg-[#243340] text-[#EBF1F5]/80 hover:text-white'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Abandoned Wrong (Violations)</span>
          </button>

          <button
            onClick={() => { audioSynth.playSwitchClick(); setViewMode('cutoff_plate'); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
              viewMode === 'cutoff_plate'
                ? 'bg-[#FDB515] text-slate-900 font-bold'
                : 'bg-[#243340] text-[#EBF1F5]/80 hover:text-white'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>6&apos; Cutoff &amp; Welded &quot;00197&quot; Plate</span>
          </button>

          <button
            onClick={() => { audioSynth.playSwitchClick(); setViewMode('field_ref'); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
              viewMode === 'field_ref'
                ? 'bg-[#00B0DA] text-slate-900 font-bold'
                : 'bg-[#243340] text-[#EBF1F5]/80 hover:text-white'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Field Tools &amp; Rig Gallery</span>
          </button>
        </div>

        {/* Scrollable Inspection Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {viewMode === 'compare' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* 1. PROPERLY ABANDONED STANDALONE FIELD */}
              <div className="bg-[#243340] border border-[#779A3E]/60 rounded-xl overflow-hidden flex flex-col">
                <div className="relative aspect-video bg-black">
                  <img
                    src={SITE_RESTORATION_DATA.right.imageUrl}
                    alt="Properly abandoned California well site restored to clean field"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-[#779A3E] text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-lg">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>PASS · CLEAN FIELD</span>
                  </div>
                </div>
                <div className="p-4 space-y-2.5 flex-1">
                  <div>
                    <h3 className="font-serif font-bold text-sm text-white">
                      {SITE_RESTORATION_DATA.right.title}
                    </h3>
                    <p className="text-[11px] text-[#779A3E] font-mono mt-0.5">
                      {SITE_RESTORATION_DATA.right.subtitle}
                    </p>
                  </div>
                  <p className="text-xs text-[#EBF1F5]/85 leading-relaxed">
                    {SITE_RESTORATION_DATA.right.summary}
                  </p>
                  <div className="space-y-2 pt-1">
                    {SITE_RESTORATION_DATA.right.findings.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => toggleFinding(f.id)}
                        className={`w-full text-left p-2.5 rounded-lg border transition-colors ${
                          checkedIds[f.id]
                            ? 'bg-[#779A3E]/20 border-[#779A3E]'
                            : 'bg-[#1D2731] border-[#526370]/40 hover:border-[#779A3E]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#779A3E] shrink-0" />
                            {f.label}
                          </span>
                          <span className="text-[9px] font-mono text-[#779A3E] shrink-0">{f.citation}</span>
                        </div>
                        <p className="text-[11px] text-[#EBF1F5]/75 mt-1">{f.detail}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2. PROPERLY ABANDONED ON AN ACTIVE MULTI-WELL LEASE */}
              <div className="bg-[#243340] border border-[#00B0DA]/70 rounded-xl overflow-hidden flex flex-col">
                <div className="relative aspect-video bg-black">
                  <img
                    src={SITE_RESTORATION_DATA.rightMultiWell.imageUrl}
                    alt="Properly abandoned well pad cleared and graded on an active multi-well California lease"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-[#779A3E] text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-lg">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>PASS · MULTI-WELL LEASE</span>
                  </div>
                </div>
                <div className="p-4 space-y-2.5 flex-1">
                  <div>
                    <h3 className="font-serif font-bold text-sm text-white">
                      {SITE_RESTORATION_DATA.rightMultiWell.title}
                    </h3>
                    <p className="text-[11px] text-[#00B0DA] font-mono mt-0.5">
                      {SITE_RESTORATION_DATA.rightMultiWell.subtitle}
                    </p>
                  </div>
                  <p className="text-xs text-[#EBF1F5]/85 leading-relaxed">
                    {SITE_RESTORATION_DATA.rightMultiWell.summary}
                  </p>
                  <div className="space-y-2 pt-1">
                    {SITE_RESTORATION_DATA.rightMultiWell.findings.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => toggleFinding(f.id)}
                        className={`w-full text-left p-2.5 rounded-lg border transition-colors ${
                          checkedIds[f.id]
                            ? 'bg-[#00B0DA]/20 border-[#00B0DA]'
                            : 'bg-[#1D2731] border-[#526370]/40 hover:border-[#00B0DA]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00B0DA] shrink-0" />
                            {f.label}
                          </span>
                          <span className="text-[9px] font-mono text-[#00B0DA] shrink-0">{f.citation}</span>
                        </div>
                        <p className="text-[11px] text-[#EBF1F5]/75 mt-1">{f.detail}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. IMPROPERLY ABANDONED CARD */}
              <div className="bg-[#243340] border border-[#BB2031]/70 rounded-xl overflow-hidden flex flex-col">
                <div className="relative aspect-video bg-black">
                  <img
                    src={SITE_RESTORATION_DATA.wrong.imageUrl}
                    alt="Improperly abandoned well site with corroded casing stub and debris"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-[#BB2031] text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-lg">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>FAIL · NOTICE OF VIOLATION</span>
                  </div>
                </div>
                <div className="p-4 space-y-2.5 flex-1">
                  <div>
                    <h3 className="font-serif font-bold text-sm text-white">
                      {SITE_RESTORATION_DATA.wrong.title}
                    </h3>
                    <p className="text-[11px] text-[#ED4E33] font-mono mt-0.5">
                      {SITE_RESTORATION_DATA.wrong.subtitle}
                    </p>
                  </div>
                  <p className="text-xs text-[#EBF1F5]/85 leading-relaxed">
                    {SITE_RESTORATION_DATA.wrong.summary}
                  </p>
                  <div className="space-y-2 pt-1">
                    {SITE_RESTORATION_DATA.wrong.findings.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => toggleFinding(f.id)}
                        className={`w-full text-left p-2.5 rounded-lg border transition-colors ${
                          checkedIds[f.id]
                            ? 'bg-[#BB2031]/25 border-[#ED4E33]'
                            : 'bg-[#1D2731] border-[#526370]/40 hover:border-[#ED4E33]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 text-[#ED4E33] shrink-0" />
                            {f.label}
                          </span>
                          <span className="text-[9px] font-mono text-[#ED4E33] shrink-0">{f.citation}</span>
                        </div>
                        <p className="text-[11px] text-[#EBF1F5]/75 mt-1">{f.detail}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {(viewMode === 'right' ||
            viewMode === 'right_multiwell' ||
            viewMode === 'wrong' ||
            viewMode === 'cutoff_plate') &&
            (() => {
              const item =
                viewMode === 'right'
                  ? SITE_RESTORATION_DATA.right
                  : viewMode === 'right_multiwell'
                    ? SITE_RESTORATION_DATA.rightMultiWell
                    : viewMode === 'wrong'
                      ? SITE_RESTORATION_DATA.wrong
                      : SITE_RESTORATION_DATA.cutoffPlate;
              const isViolation = viewMode === 'wrong';

              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  <div className="lg:col-span-7 bg-black rounded-xl overflow-hidden border border-[#526370]/50">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <div className="lg:col-span-5 bg-[#243340] p-4 rounded-xl border border-[#526370]/50 space-y-3">
                    <div
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono font-bold ${
                        isViolation ? 'bg-[#BB2031] text-white' : 'bg-[#779A3E] text-white'
                      }`}
                    >
                      {isViolation ? (
                        <AlertTriangle className="w-3.5 h-3.5" />
                      ) : (
                        <ShieldCheck className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isViolation ? 'VIOLATION — REJECT SIGN-OFF' : 'COMPLIANT — APPROVE OG159'}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-base text-white">{item.title}</h3>
                    <p className="text-xs text-[#EBF1F5]/85 leading-relaxed">{item.summary}</p>
                    <div className="space-y-2 pt-2">
                      {item.findings.map((f) => (
                        <div
                          key={f.id}
                          className="bg-[#1D2731] p-3 rounded-lg border border-[#526370]/40"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-xs font-semibold text-white">{f.label}</span>
                            <span
                              className={`text-[10px] font-mono ${
                                f.status === 'pass' ? 'text-[#779A3E]' : 'text-[#ED4E33]'
                              }`}
                            >
                              {f.citation}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#EBF1F5]/75">{f.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}

          {viewMode === 'field_ref' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  img: WELL_ABD_IMAGES.workoverRig,
                  title: 'Workover Rig & Cementing Pump Truck on Location',
                  desc: 'Terminator 3 Step 1 & Step 4: Mobile double-derrick workover rig paired with high-pressure Class G cementing pump truck.'
                },
                {
                  img: WELL_ABD_IMAGES.weldedPlate,
                  title: '6-Foot Excavated Cutoff & Welded "00197" Steel Cap',
                  desc: 'Terminator 3 Step 14: 9-5/8" surface casing cut 6 ft below grade with tack-welded steel plate showing last 5 digits of API 04-021-00197.'
                },
                {
                  img: WELL_ABD_IMAGES.bowenOvershot,
                  title: 'Bowen Series 150 Overshot & Spiral Grapple',
                  desc: 'External pipe-catching bowl paired with its helical toothed steel spiral grapple and black rubber packoff ring.'
                },
                {
                  img: WELL_ABD_IMAGES.fishingMagnet,
                  title: 'Permanent Downhole Fishing Magnet',
                  desc: 'Cut-lip circulating guide skirt with recessed brass magnetic pole ring holding recovered ferrous debris & dropped tools.'
                },
                {
                  img: WELL_ABD_IMAGES.castIronRetainer,
                  title: 'Cast-Iron Cement Retainer / Bridge Plug',
                  desc: 'Drillable cast-iron mechanical plug featuring serrated opposing slips, nitrile elastomer packing element & brass check valve.'
                },
                {
                  img: WELL_ABD_IMAGES.dumpBailer,
                  title: 'Wireline Glass-Disc Cement Dump Bailer',
                  desc: 'Stainless steel tubular cement bailer with wireline rope socket, brass shear firing head & spare tempered glass rupture disc.'
                },
                {
                  img: WELL_ABD_IMAGES.casingCutter,
                  title: 'Hydraulic Internal Casing Cutter',
                  desc: 'Cylindrical steel body with three vertical milled windows housing pivoted tungsten-carbide cutting knives.'
                },
                {
                  img: WELL_ABD_IMAGES.perfRetainer,
                  title: 'Hollow-Carrier Wireline Perforating Gun',
                  desc: 'Used at 1,715\' (50\' below BOFW) and 50\' to shoot 4 radial shaped-charge jets into the outside casing annulus.'
                },
                {
                  img: WELL_ABD_IMAGES.abandonedMultiWell,
                  title: 'Active Multi-Well Lease Restoration (PASS)',
                  desc: 'Cleanly graded abandoned pad in foreground with neighboring active producing pumpjacks and tank battery remaining online.'
                }
              ].map((card, i) => (
                <div
                  key={i}
                  className="bg-[#243340] border border-[#526370]/50 rounded-xl overflow-hidden"
                >
                  <div className="aspect-video bg-black">
                    <img
                      src={card.img}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3.5">
                    <h4 className="font-serif font-bold text-sm text-white">{card.title}</h4>
                    <p className="text-xs text-[#EBF1F5]/80 mt-1">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
