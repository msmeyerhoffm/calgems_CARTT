/**
 * QAQCChecklistModal.tsx
 * Simulated CalGEM WellSTAR Portal, Module-Specific Field Inspection (FI) Forms,
 * Simulated Field Inspection Camera / Photo Evidence & Supervisory QA/QC Review
 */

import React, { useState } from 'react';
import { useLesson } from '../context/LessonContext';
import {
  QAQC_OPERATIONS_LIST,
  QAQC_REVIEW_TRIGGERS,
  QAQC_SECTIONS,
  CORRECTIVE_ACTION_OPTIONS
} from '../data/qaqcChecklistData';
import { TERMINATOR_3_SPECS, WELL_ABD_IMAGES } from '../data/wellAbandonmentData';
import { getModuleChecklistMeta } from '../utils/moduleChecklistMeta';
import { audioSynth } from '../utils/audioSynth';
import {
  CheckSquare,
  Square,
  Download,
  ShieldCheck,
  X,
  Camera,
  FileText,
  Database,
  CheckCircle2,
  AlertTriangle,
  Trash2,
  Paperclip,
  Send
} from 'lucide-react';

type PortalTab = 'fi_form' | 'field_camera' | 'wellstar_portal' | 'qaqc_review';

export const QAQCChecklistModal: React.FC = () => {
  const {
    qaqcModalOpen,
    setQaqcModalOpen,
    qaqcState,
    updateQaqcField,
    toggleQaqcChecklistItem,
    resetQaqcReview,
    activeVisualApp,
    activeLesson,
    activeParticipant,
    bopeState,
    nippleUpState,
    koomeyState,
    wellboreState,
    wellheadState,
    environmentalState,
    uicState,
    fieldPhotos,
    captureFieldPhoto,
    togglePhotoWellstarAttach,
    deleteFieldPhoto,
    wellstarSubmissions,
    submitWellstarInspection
  } = useLesson();

  const [activeTab, setActiveTab] = useState<PortalTab>('fi_form');
  const [photoCaptionInput, setPhotoCaptionInput] = useState<string>('');
  const [witnessRemarks, setWitnessRemarks] = useState<string>(
    'Witnessed on site per CalGEM 14 CCR regulations. Verified telemetry, equipment configuration, and attached timestamped field photographs.'
  );
  const [wellstarOutcome, setWellstarOutcome] = useState<'pass' | 'deficiency' | 'nov'>('pass');
  const [justSubmittedId, setJustSubmittedId] = useState<string>('');

  if (!qaqcModalOpen) return null;

  const checklistMeta = getModuleChecklistMeta(activeVisualApp, activeLesson.id);

  // Determine active CalGEM FI Form metadata automatically based on the active training module
  const moduleFormMeta = (() => {
    if (activeVisualApp === 'wellbore') {
      return {
        formCode: 'CalGEM Form OG159 / P&A Field Witness Report',
        citation: '14 CCR §§ 1723–1723.8 · Terminator 3 P&A Permit 1281020',
        apiNumber: TERMINATOR_3_SPECS.apiNumber,
        permitNumber: '1281020',
        operator: qaqcState.operatorName || 'CalGEM Northern District Operator',
        leaseWell: `${TERMINATOR_3_SPECS.field} — ${TERMINATOR_3_SPECS.wellName}`,
        defaultPhoto: WELL_ABD_IMAGES.subsurfaceCutaway,
        rows: [
          {
            label: 'P&A Program Step Witnessed',
            value: `Step ${wellboreState.programStep} of 14`,
            ok: wellboreState.programStep >= 4
          },
          {
            label: 'Bottom Hydrocarbon Plug TOC (Target ≤ 5,410\')',
            value:
              wellboreState.bottomPlugPumpedCf > 0
                ? `${wellboreState.bottomPlugTopFt.toLocaleString()} ft (${wellboreState.bottomPlugPumpedCf} CF)`
                : 'Not Pumped',
            ok:
              wellboreState.bottomPlugPumpedCf > 0 &&
              wellboreState.bottomPlugTopFt <= 5410 &&
              wellboreState.cementErrorMode === 'none'
          },
          {
            label: 'Witnessed String-Weight Tag (Min ≥ 3,000 lb)',
            value: wellboreState.bottomPlugTagged
              ? `${wellboreState.tagWeightLbs.toLocaleString()} lb (${wellboreState.tagTestPassed ? 'PASS' : 'FAIL'})`
              : 'Pending Tag',
            ok: wellboreState.bottomPlugTagged && wellboreState.tagTestPassed
          },
          {
            label: '1,715\' BOFW Squeeze (Covers 1,665\' BOFW)',
            value:
              wellboreState.bfwPlugBalancedCf > 0
                ? `TOC ${wellboreState.bfwPlugTopFt.toLocaleString()}' (${wellboreState.bfwPlugBalancedCf + wellboreState.bfwSqueezeCf} CF)`
                : 'Not Squeezed',
            ok: wellboreState.bfwPlugBalancedCf > 0 && wellboreState.bfwPlugTopFt <= 1615
          },
          {
            label: '50\' Surface Plug & Backside Returns',
            value: wellboreState.backsideReturns ? 'Backside Returns Confirmed (PASS)' : 'Pending',
            ok: wellboreState.backsideReturns
          },
          {
            label: '6\' Cutoff, "00197" Steel Plate & Site Restoration',
            value: wellboreState.siteRestored
              ? 'Clean Field Restored (OG159 Ready)'
              : wellboreState.plateWelded
                ? 'Cut 6\' & Plate "00197" Welded'
                : 'Pending Surface Cutoff',
            ok: wellboreState.plateWelded
          }
        ]
      };
    }

    if (activeVisualApp === 'bope' || activeVisualApp === 'bope_nipple_up' || activeVisualApp === 'koomey') {
      return {
        formCode: 'CalGEM BOPE & Accumulator Field Inspection (FI) Form',
        citation: '14 CCR § 1722.5 · API RP 53 · DOGGR Manual M07',
        apiNumber: '04-083-21409',
        permitNumber: 'BOP-2026-0842',
        operator: qaqcState.operatorName,
        leaseWell: qaqcState.leaseWellName,
        defaultPhoto:
          activeVisualApp === 'koomey'
            ? WELL_ABD_IMAGES.realKoomeySkid
            : activeVisualApp === 'bope_nipple_up'
              ? WELL_ABD_IMAGES.realBopeNippleUp
              : WELL_ABD_IMAGES.realBopeStack,
        rows: [
          {
            label: 'Annular & Upper Pipe Ram Function',
            value: `${bopeState.annularOpen ? 'Annular OPEN' : 'Annular SEALED'} · ${bopeState.upperPipeRamOpen ? 'Upper Ram OPEN' : 'Upper Ram SEALED'}`,
            ok: !bopeState.annularOpen || !bopeState.upperPipeRamOpen
          },
          {
            label: 'Lower Blind/Shear Ram & HCR Choke',
            value: `${bopeState.lowerBlindRamOpen ? 'Blind OPEN' : 'Blind SHUT'} · ${bopeState.hcrChokeValveOpen ? 'HCR OPEN' : 'HCR CLOSED'}`,
            ok: true
          },
          {
            label: 'Koomey Accumulator Pressure (Min 1,200 psi)',
            value: `${koomeyState.accumulatorPsi} psi (Drawdown Step ${koomeyState.drawdownStep}/7)`,
            ok: koomeyState.accumulatorPsi >= 1200
          },
          {
            label: 'API 6A BX-154 Ring Gasket & 12-Stud Torque',
            value: `${nippleUpState.gasketType} (${nippleUpState.gasketCondition}) · ${nippleUpState.torquedStuds.length}/12 Studs`,
            ok: nippleUpState.gasketCondition === 'clean' && nippleUpState.torquedStuds.length === 12
          }
        ]
      };
    }

    if (activeVisualApp === 'environmental') {
      return {
        formCode: 'CalGEM Environmental Lease, FLIR OGI & 110% Berm FI Form',
        citation: '14 CCR §§ 1775–1777 · EPA Method 21 (< 500 ppm)',
        apiNumber: '04-029-88412',
        permitNumber: 'ENV-2026-1190',
        operator: qaqcState.operatorName,
        leaseWell: 'Tank Battery Lease T-101 / T-102',
        defaultPhoto: WELL_ABD_IMAGES.realEnvironmentalLease,
        rows: [
          {
            label: 'Tank T-101 Thief Hatch Integrity',
            value: environmentalState.thiefHatchOpen ? 'OPEN — FUGITIVE VENTING' : 'LATCHED & SEALED',
            ok: !environmentalState.thiefHatchOpen
          },
          {
            label: 'EPA Method 21 VOC Concentration (< 500 ppm)',
            value: `${environmentalState.vocPpmConcentration} ppm (${environmentalState.methaneLeakRateScfH} scf/hr)`,
            ok: environmentalState.vocPpmConcentration < 500
          },
          {
            label: 'FLIR GF320 OGI Thermal Survey',
            value: environmentalState.thermalOgiActive ? 'IR Thermal Survey Active' : 'Optical Daylight',
            ok: true
          },
          {
            label: '110% Secondary Containment Berm + 25-Yr Storm',
            value: `${environmentalState.bermLengthFt}' × ${environmentalState.bermWidthFt}' × ${environmentalState.bermHeightFt}' (${environmentalState.bermCapacityCompliant ? 'PASS' : 'DEFICIENT'})`,
            ok: environmentalState.bermCapacityCompliant
          }
        ]
      };
    }

    if (activeVisualApp === 'wellhead') {
      return {
        formCode: 'CalGEM Production Wellhead ESD & SCSSV FI Form',
        citation: '14 CCR §§ 1724.3–1724.4 · API RP 14B/14C',
        apiNumber: '04-083-21410',
        permitNumber: 'ESD-2026-0411',
        operator: qaqcState.operatorName,
        leaseWell: qaqcState.leaseWellName,
        defaultPhoto: WELL_ABD_IMAGES.realWellheadTree,
        rows: [
          {
            label: 'Hydraulic ESD Actuator Status',
            value: wellheadState.esdTriggered ? 'TRIPPED / FAIL-SAFE SHUT' : 'ARMED (FLOWING)',
            ok: true
          },
          {
            label: 'Upper & Lower Master Valves',
            value: `${wellheadState.upperMasterOpen ? 'Upper OPEN' : 'Upper CLOSED'} · ${wellheadState.lowerMasterOpen ? 'Lower OPEN' : 'Lower CLOSED'}`,
            ok: true
          },
          {
            label: 'Downhole SCSSV Closure (< 30 sec)',
            value: wellheadState.scssvOpen ? 'OPEN (1,500 psi Control)' : 'SHUT-IN VERIFIED (<30s)',
            ok: true
          },
          {
            label: 'Sales Flowline Pressure',
            value: `${wellheadState.flowlinePressurePsi} psi`,
            ok: true
          }
        ]
      };
    }

    return {
      formCode: 'CalGEM Class II UIC SAPT MIT & Barton Chart FI Form',
      citation: '14 CCR § 1724.10 · Standard Annulus Pressure Test (SAPT)',
      apiNumber: '04-029-77315',
      permitNumber: 'UIC-2026-0309',
      operator: qaqcState.operatorName,
      leaseWell: 'Class II Injector W-14',
      defaultPhoto: WELL_ABD_IMAGES.realWellheadTree,
      rows: [
        {
          label: 'Annulus Test Pressure (Min 500 psi)',
          value: `${uicState.annulusPressurePsi} psi`,
          ok: uicState.annulusPressurePsi >= 500
        },
        {
          label: '15-Minute Bleed-Off (< 10% Pass)',
          value: `${uicState.currentBleedOffPercent}%`,
          ok: uicState.currentBleedOffPercent < 10
        },
        {
          label: 'Barton Circular Chart Recorder',
          value: uicState.chartRecorderRunning ? 'Recording 15-Min Trace' : 'Standby / Ready',
          ok: uicState.chartRecorderRunning
        },
        {
          label: 'Injection Packer & Tubing Integrity',
          value: uicState.packerSeated ? 'Packer Seated (PASS)' : 'Unseated / Leak',
          ok: uicState.packerSeated
        }
      ]
    };
  })();

  // Calculate QA/QC completeness metrics for Tab 4
  const totalItems = QAQC_SECTIONS.reduce((acc, s) => acc + s.items.length, 0);
  const checkedItems = QAQC_SECTIONS.reduce((acc, s) => {
    const sectionRecord = qaqcState[s.id as keyof typeof qaqcState] as Record<string, boolean>;
    return acc + Object.values(sectionRecord || {}).filter(Boolean).length;
  }, 0);
  const completenessPercent = Math.min(100, Math.round((checkedItems / totalItems) * 100));

  const attachedPhotos = fieldPhotos.filter((p) => p.attachedToWellstar);

  const handleSimulatedPhotoCapture = () => {
    const caption =
      photoCaptionInput.trim() ||
      `${moduleFormMeta.formCode} — ${activeLesson.title} (${moduleFormMeta.rows[0]?.value || 'Field Witness'})`;
    captureFieldPhoto(caption, moduleFormMeta.defaultPhoto);
    setPhotoCaptionInput('');
  };

  const handleSubmitToWellstar = () => {
    const recordId = qaqcState.wellstarInspectionId || `WS-2026-${Math.floor(10000 + Math.random() * 89999)}`;
    const telemetrySummary = moduleFormMeta.rows.map((r) => `${r.label}: ${r.value}`).join(' | ');
    submitWellstarInspection({
      wellstarRecordId: recordId,
      formCode: moduleFormMeta.formCode,
      moduleId: activeVisualApp,
      apiNumber: moduleFormMeta.apiNumber,
      operatorName: moduleFormMeta.operator,
      leaseWellName: moduleFormMeta.leaseWell,
      inspectorName: qaqcState.feName || activeParticipant.name,
      inspectionDate: qaqcState.reviewDate || new Date().toISOString().slice(0, 10),
      result: wellstarOutcome,
      witnessedSummary: `${witnessRemarks} | ${telemetrySummary}`,
      photoIds: attachedPhotos.map((p) => p.id)
    });
    setJustSubmittedId(recordId);
    setTimeout(() => setJustSubmittedId(''), 4500);
  };

  const exportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      activeModule: activeVisualApp,
      fiForm: moduleFormMeta,
      witnessRemarks,
      wellstarOutcome,
      attachedPhotosCount: attachedPhotos.length,
      wellstarSubmissions,
      qaqcState
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', `CalGEM_WellSTAR_${qaqcState.wellstarInspectionId || 'FI_Record'}.json`);
    dlAnchor.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-text">
      <div className="w-full max-w-5xl max-h-[92vh] bg-[#243340] border border-[#3B7EA1] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#EBF1F5]">
        {/* Header */}
        <div className="p-4 bg-[#1D2731] border-b border-[#526370]/50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Database className="w-6 h-6 text-[#00B0DA]" />
            <div>
              <h2 className="text-base font-bold font-serif text-white leading-tight">
                {checklistMeta.modalTitle}
              </h2>
              <span className="text-xs text-[#DDD5C7] font-mono">
                {moduleFormMeta.formCode} · {checklistMeta.citation}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={exportJson}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white text-xs rounded-lg transition-colors font-medium shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export FI Packet</span>
            </button>
            <button
              onClick={() => setQaqcModalOpen(false)}
              className="text-[#EBF1F5]/70 hover:text-white p-1 rounded-lg hover:bg-[#243340]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 4-Tab Navigation Bar */}
        <div className="px-4 py-2.5 bg-[#161F27] border-b border-[#526370]/50 flex flex-wrap items-center gap-2 text-xs">
          {[
            { id: 'fi_form' as PortalTab, label: checklistMeta.fiFormTabLabel, icon: FileText },
            { id: 'field_camera' as PortalTab, label: `2. Field Camera (${fieldPhotos.length})`, icon: Camera },
            { id: 'wellstar_portal' as PortalTab, label: `3. WellSTAR (${wellstarSubmissions.length})`, icon: Database },
            { id: 'qaqc_review' as PortalTab, label: checklistMeta.checklistTabLabel, icon: ShieldCheck }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  audioSynth.playSwitchClick();
                  setActiveTab(tab.id);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  active
                    ? 'bg-[#3B7EA1] text-white shadow-sm'
                    : 'bg-[#243340] text-[#EBF1F5]/80 hover:text-white border border-[#526370]/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#00B0DA]" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
          {/* =============================================================== */}
          {/* TAB 1: MODULE-SPECIFIC FIELD INSPECTION (FI) FORM               */}
          {/* =============================================================== */}
          {activeTab === 'fi_form' && (
            <div className="space-y-4">
              <div className="bg-[#1D2731] p-4 rounded-xl border border-[#526370]/50 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[10px] text-[#FDB515] font-bold uppercase">
                    AUTO-POPULATED FROM LIVE SIMULATOR TELEMETRY
                  </div>
                  <h3 className="font-serif font-bold text-base text-white mt-0.5">{moduleFormMeta.formCode}</h3>
                  <div className="font-mono text-[11px] text-[#00B0DA] mt-0.5">
                    API: {moduleFormMeta.apiNumber} · Permit: {moduleFormMeta.permitNumber} · {moduleFormMeta.leaseWell}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      handleSimulatedPhotoCapture();
                      setActiveTab('field_camera');
                    }}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#779A3E] hover:bg-[#688835] text-white font-bold text-xs"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Take Witness Photo</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('wellstar_portal')}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#00B0DA] hover:bg-[#00c4f2] text-slate-900 font-bold text-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Proceed to WellSTAR</span>
                  </button>
                </div>
              </div>

              {/* Editable Inspector / Well Identification Fields */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-[#1D2731]/80 p-4 rounded-xl border border-[#526370]/40 font-mono">
                <div>
                  <label className="text-[10px] text-[#DDD5C7] block mb-1">CalGEM Inspector (FE)</label>
                  <input
                    type="text"
                    value={qaqcState.feName}
                    onChange={(e) => updateQaqcField('feName', e.target.value)}
                    className="w-full bg-[#243340] border border-[#526370]/60 rounded px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#DDD5C7] block mb-1">API Number</label>
                  <input
                    type="text"
                    readOnly
                    value={moduleFormMeta.apiNumber}
                    className="w-full bg-[#161F27] border border-[#526370]/50 rounded px-2.5 py-1.5 text-xs text-[#00B0DA] font-bold"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#DDD5C7] block mb-1">Operator</label>
                  <input
                    type="text"
                    value={qaqcState.operatorName}
                    onChange={(e) => updateQaqcField('operatorName', e.target.value)}
                    className="w-full bg-[#243340] border border-[#526370]/60 rounded px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#DDD5C7] block mb-1">Inspection Date</label>
                  <input
                    type="date"
                    value={qaqcState.reviewDate}
                    onChange={(e) => updateQaqcField('reviewDate', e.target.value)}
                    className="w-full bg-[#243340] border border-[#526370]/60 rounded px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
              </div>

              {/* Live Witnessed Field Parameters Table */}
              <div className="bg-[#1D2731]/80 p-4 rounded-xl border border-[#526370]/40 space-y-2.5">
                <h4 className="font-serif font-bold text-sm text-[#00B0DA]">
                  Live Witnessed Field Parameters ({activeLesson.title})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 font-mono">
                  {moduleFormMeta.rows.map((row, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#243340] border border-[#526370]/50 flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-[10px] text-[#DDD5C7] uppercase">{row.label}</div>
                        <div className="text-xs font-bold text-white mt-0.5 tabular-nums">{row.value}</div>
                      </div>
                      {row.ok ? (
                        <span className="px-2 py-0.5 rounded bg-[#779A3E]/25 border border-[#779A3E] text-[#779A3E] text-[10px] font-bold shrink-0">
                          PASS
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-[#BB2031]/30 border border-[#ED4E33] text-[#ED4E33] text-[10px] font-bold shrink-0">
                          CHECK
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Witness Notes */}
              <div className="bg-[#1D2731]/80 p-4 rounded-xl border border-[#526370]/40 space-y-2">
                <label className="font-serif font-bold text-sm text-[#FDB515] block">
                  Field Inspector Witness Remarks &amp; Observations
                </label>
                <textarea
                  rows={3}
                  value={witnessRemarks}
                  onChange={(e) => setWitnessRemarks(e.target.value)}
                  className="w-full bg-[#243340] border border-[#526370]/60 rounded-lg p-2.5 text-xs text-white leading-relaxed"
                />
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 2: SIMULATED FIELD CAMERA & TIMESTAMPED PHOTO EVIDENCE      */}
          {/* =============================================================== */}
          {activeTab === 'field_camera' && (
            <div className="space-y-4">
              <div className="bg-[#1D2731] p-4 rounded-xl border border-[#526370]/50 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] text-[#00B0DA] font-bold uppercase">
                      CALGEM SIMULATED FIELD EVIDENCE CAMERA
                    </div>
                    <h3 className="font-serif font-bold text-sm text-white">
                      Capture Timestamped Equipment &amp; Witness Photos for WellSTAR
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-[#779A3E] font-bold">
                    {attachedPhotos.length} of {fieldPhotos.length} attached to WellSTAR
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={photoCaptionInput}
                    onChange={(e) => setPhotoCaptionInput(e.target.value)}
                    placeholder="Optional photo caption (e.g. Welded 00197 plate at 6 ft cutoff, or BOPE 5,000 psi gauge)..."
                    className="flex-1 min-w-[240px] bg-[#243340] border border-[#526370]/60 rounded-lg px-3 py-2 text-xs text-white"
                  />
                  <button
                    onClick={handleSimulatedPhotoCapture}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#779A3E] hover:bg-[#688835] text-white font-bold text-xs shadow-sm"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Snap Timestamped FI Photo</span>
                  </button>
                </div>
              </div>

              {fieldPhotos.length === 0 ? (
                <div className="p-8 rounded-xl bg-[#1D2731]/60 border border-dashed border-[#526370]/60 text-center space-y-2">
                  <Camera className="w-8 h-8 text-[#526370] mx-auto" />
                  <div className="font-serif font-bold text-sm text-white">No Field Inspection Photos Captured Yet</div>
                  <p className="text-xs text-[#DDD5C7] max-w-md mx-auto">
                    Click &quot;Snap Timestamped FI Photo&quot; above, or click &quot;Capture FI Photo&quot; directly on the 2D Photorealistic or 3D/AR canvas to capture live inspection snapshots!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {fieldPhotos.map((photo) => (
                    <div
                      key={photo.id}
                      className={`rounded-xl overflow-hidden border bg-[#1D2731] flex flex-col ${
                        photo.attachedToWellstar ? 'border-[#779A3E]' : 'border-[#526370]/50'
                      }`}
                    >
                      <div className="relative bg-black">
                        <img
                          src={photo.imageUrl}
                          alt={photo.caption}
                          referrerPolicy="no-referrer"
                          className="w-full h-44 object-cover"
                        />
                        <div className="absolute bottom-2 left-2 right-2 px-2 py-1 rounded bg-black/80 font-mono text-[9px] text-[#FDB515] flex justify-between gap-2">
                          <span>API {photo.wellApi}</span>
                          <span>{photo.timestamp}</span>
                        </div>
                      </div>
                      <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="font-serif font-bold text-xs text-white">{photo.caption}</div>
                          <div className="font-mono text-[10px] text-[#00B0DA] mt-0.5">{photo.telemetrySummary}</div>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#526370]/40">
                          <button
                            onClick={() => togglePhotoWellstarAttach(photo.id)}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold transition-colors ${
                              photo.attachedToWellstar
                                ? 'bg-[#779A3E]/25 border border-[#779A3E] text-[#779A3E]'
                                : 'bg-[#243340] border border-[#526370]/50 text-[#DDD5C7]'
                            }`}
                          >
                            <Paperclip className="w-3 h-3" />
                            <span>{photo.attachedToWellstar ? 'Attached to WellSTAR' : 'Attach to WellSTAR'}</span>
                          </button>
                          <button
                            onClick={() => deleteFieldPhoto(photo.id)}
                            className="p-1.5 rounded-lg bg-[#243340] hover:bg-[#BB2031]/40 text-[#ED4E33]"
                            title="Delete Photo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 3: SIMULATED CALGEM WELLSTAR PORTAL & SUBMISSION LOG        */}
          {/* =============================================================== */}
          {activeTab === 'wellstar_portal' && (
            <div className="space-y-4">
              {justSubmittedId && (
                <div className="p-3.5 rounded-xl bg-[#1D2E20] border-2 border-[#779A3E] flex items-center gap-2.5 text-xs font-mono text-[#779A3E] font-bold">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>
                    SUCCESS: Inspection {justSubmittedId} logged into simulated CalGEM WellSTAR database with {attachedPhotos.length} witness photo(s)!
                  </span>
                </div>
              )}

              <div className="bg-[#1D2731] p-4 rounded-xl border border-[#3B7EA1] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#526370]/40 pb-3">
                  <div>
                    <div className="font-mono text-[10px] text-[#00B0DA] font-bold uppercase">
                      SIMULATED WELLSTAR — CALIFORNIA WELL STATEWIDE TRACKING &amp; REPORTING
                    </div>
                    <h3 className="font-serif font-bold text-base text-white">
                      File Field Inspection Record
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#243340] border border-[#00B0DA]/40 font-mono text-[10px] text-[#00B0DA] font-bold">
                    TRAINING SANDBOX
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 font-mono">
                  <div>
                    <label className="text-[10px] text-[#DDD5C7] block mb-1">WellSTAR Inspection ID</label>
                    <input
                      type="text"
                      value={qaqcState.wellstarInspectionId}
                      onChange={(e) => updateQaqcField('wellstarInspectionId', e.target.value)}
                      className="w-full bg-[#243340] border border-[#526370]/60 rounded px-2.5 py-1.5 text-xs text-[#00B0DA] font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-[#DDD5C7] block mb-1">Well API Number</label>
                    <input
                      type="text"
                      readOnly
                      value={moduleFormMeta.apiNumber}
                      className="w-full bg-[#161F27] border border-[#526370]/50 rounded px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-[#DDD5C7] block mb-1">Form / Inspection Type</label>
                    <input
                      type="text"
                      readOnly
                      value={moduleFormMeta.formCode}
                      className="w-full bg-[#161F27] border border-[#526370]/50 rounded px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>
                </div>

                {/* Inspection Outcome Selection */}
                <div>
                  <label className="text-[10px] font-mono text-[#DDD5C7] uppercase block mb-1.5">
                    WellSTAR Inspection Outcome
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'pass' as const, label: 'Pass — Compliant', color: '#779A3E' },
                      { id: 'deficiency' as const, label: 'Deficiency — Remediation Required', color: '#FDB515' },
                      { id: 'nov' as const, label: 'Notice of Violation (NOV)', color: '#ED4E33' }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => {
                          audioSynth.playSwitchClick();
                          setWellstarOutcome(opt.id);
                        }}
                        className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                          wellstarOutcome === opt.id
                            ? 'bg-[#3B7EA1] border-white text-white shadow-md'
                            : 'bg-[#243340] border-[#526370]/50 text-[#EBF1F5]/80 hover:bg-[#2d3f4f]'
                        }`}
                      >
                        <span style={{ color: wellstarOutcome === opt.id ? '#FFFFFF' : opt.color }}>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Attached Witness Photos Preview */}
                <div className="p-3 rounded-xl bg-[#161F27] border border-[#526370]/50 space-y-2">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#FDB515] font-bold uppercase">
                      ATTACHED FIELD EVIDENCE PHOTOS ({attachedPhotos.length})
                    </span>
                    <button
                      onClick={() => setActiveTab('field_camera')}
                      className="text-[#00B0DA] hover:underline"
                    >
                      + Capture / Manage Photos
                    </button>
                  </div>
                  {attachedPhotos.length === 0 ? (
                    <div className="text-[11px] text-[#DDD5C7]/75">
                      No witness photos attached yet. Switch to Tab 2 or click &quot;Capture FI Photo&quot; on the model to attach evidence.
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {attachedPhotos.map((p) => (
                        <div key={p.id} className="w-28 shrink-0 rounded-lg overflow-hidden border border-[#779A3E]/60 bg-[#243340]">
                          <img src={p.imageUrl} alt={p.caption} referrerPolicy="no-referrer" className="w-full h-16 object-cover" />
                          <div className="p-1 text-[9px] font-mono text-[#EBF1F5] truncate">{p.caption}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={handleSubmitToWellstar}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#779A3E] hover:bg-[#688835] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inspection Record to Simulated WellSTAR Database</span>
                </button>
              </div>

              {/* Submitted WellSTAR History Log */}
              <div className="bg-[#1D2731]/80 p-4 rounded-xl border border-[#526370]/40 space-y-2.5">
                <h4 className="font-serif font-bold text-sm text-[#00B0DA]">
                  Submitted WellSTAR Inspection History ({wellstarSubmissions.length})
                </h4>
                {wellstarSubmissions.length === 0 ? (
                  <p className="text-xs text-[#DDD5C7]/75">No inspections filed in this session yet.</p>
                ) : (
                  <div className="space-y-2">
                    {wellstarSubmissions.map((sub) => (
                      <div
                        key={sub.id}
                        className="p-3 rounded-xl bg-[#243340] border border-[#526370]/50 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]"
                      >
                        <div>
                          <div className="font-bold text-white">
                            {sub.wellstarRecordId} · {sub.formCode}
                          </div>
                          <div className="text-[10px] text-[#00B0DA]">
                            API {sub.apiNumber} · {sub.leaseWellName} · Inspector: {sub.inspectorName}
                          </div>
                          <div className="text-[10px] text-[#DDD5C7] mt-0.5">
                            Filed {sub.submittedAt} · {sub.photoIds.length} photo(s) attached
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded font-bold uppercase text-[10px] ${
                            sub.result === 'pass'
                              ? 'bg-[#779A3E]/25 border border-[#779A3E] text-[#779A3E]'
                              : sub.result === 'deficiency'
                                ? 'bg-[#FDB515]/20 border border-[#FDB515] text-[#FDB515]'
                                : 'bg-[#BB2031]/30 border border-[#ED4E33] text-[#ED4E33]'
                          }`}
                        >
                          {sub.result === 'nov' ? 'NOV ISSUED' : sub.result}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 4: SUPERVISORY QA/QC REVIEW CHECKLIST (ORIGINAL SOP FORM)   */}
          {/* =============================================================== */}
          {activeTab === 'qaqc_review' && (
            <div className="space-y-6">
              {/* Target Standards Metric Strip */}
              <div className="grid grid-cols-3 gap-3 p-3 bg-[#1D2731] rounded-xl border border-[#526370]/40 font-mono">
                <div>
                  <span className="text-[10px] text-[#DDD5C7] block">Documentation Quality</span>
                  <span className={`text-sm font-bold ${completenessPercent >= 98 ? 'text-[#779A3E]' : 'text-[#FDB515]'}`}>
                    {completenessPercent}% Complete
                  </span>
                  <span className="text-[9px] text-[#DDD5C7]/70 block">Target: ≥ 98% Completeness</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#DDD5C7] block">Enforcement Defensibility</span>
                  <span className="text-sm font-bold text-[#779A3E]">96% Defensible</span>
                  <span className="text-[9px] text-[#DDD5C7]/70 block">Target: ≥ 95% Standard</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#DDD5C7] block">Overall Determination</span>
                  <span className="text-sm font-bold text-[#00B0DA] uppercase">
                    {qaqcState.overallDetermination || 'Pending Review'}
                  </span>
                  <span className="text-[9px] text-[#DDD5C7]/70 block">14 CCR Regulatory Scope</span>
                </div>
              </div>

              {/* QA/QC Review Information Form Grid */}
              <div className="bg-[#1D2731]/80 p-4 rounded-xl border border-[#526370]/40 space-y-3">
                <h3 className="font-serif font-bold text-sm text-[#FDB515]">QA/QC Review Information</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 font-mono">
                  <div>
                    <label className="text-[10px] text-[#DDD5C7] block mb-1">Field Engineer (FE)</label>
                    <input
                      type="text"
                      value={qaqcState.feName}
                      onChange={(e) => updateQaqcField('feName', e.target.value)}
                      className="w-full bg-[#243340] border border-[#526370]/60 rounded px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-[#DDD5C7] block mb-1">WellSTAR Inspection ID</label>
                    <input
                      type="text"
                      value={qaqcState.wellstarInspectionId}
                      onChange={(e) => updateQaqcField('wellstarInspectionId', e.target.value)}
                      className="w-full bg-[#243340] border border-[#526370]/60 rounded px-2.5 py-1.5 text-xs font-bold text-[#00B0DA]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-[#DDD5C7] block mb-1">Supervisor / QA Reviewer</label>
                    <input
                      type="text"
                      value={qaqcState.supervisorName}
                      onChange={(e) => updateQaqcField('supervisorName', e.target.value)}
                      className="w-full bg-[#243340] border border-[#526370]/60 rounded px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-[#DDD5C7] block mb-1">Operator</label>
                    <input
                      type="text"
                      value={qaqcState.operatorName}
                      onChange={(e) => updateQaqcField('operatorName', e.target.value)}
                      className="w-full bg-[#243340] border border-[#526370]/60 rounded px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-[#DDD5C7] block mb-1">Lease / Well Name(s)</label>
                    <input
                      type="text"
                      value={qaqcState.leaseWellName}
                      onChange={(e) => updateQaqcField('leaseWellName', e.target.value)}
                      className="w-full bg-[#243340] border border-[#526370]/60 rounded px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-[#DDD5C7] block mb-1">Date(s) Reviewed</label>
                    <input
                      type="date"
                      value={qaqcState.reviewDate}
                      onChange={(e) => updateQaqcField('reviewDate', e.target.value)}
                      className="w-full bg-[#243340] border border-[#526370]/60 rounded px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>
                </div>

                {/* Review Trigger & Scope */}
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#526370]/30 font-sans">
                  <div>
                    <label className="text-[10px] font-mono text-[#DDD5C7] block mb-1.5">Review Trigger</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {QAQC_REVIEW_TRIGGERS.map((trigger) => (
                        <button
                          key={trigger}
                          onClick={() => updateQaqcField('reviewTrigger', trigger)}
                          className={`text-left text-[11px] px-2 py-1 rounded transition-colors ${
                            qaqcState.reviewTrigger === trigger
                              ? 'bg-[#3B7EA1] text-white font-medium'
                              : 'bg-[#243340] text-[#EBF1F5]/80 hover:bg-[#2d3f4f]'
                          }`}
                        >
                          {trigger}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#DDD5C7] block mb-1.5">Review Scope</label>
                    <div className="flex gap-2">
                      {['Single Event Review', 'Multiple Event Review', 'Trend Review'].map((scope) => (
                        <button
                          key={scope}
                          onClick={() => updateQaqcField('reviewScope', scope)}
                          className={`text-left text-[11px] px-2.5 py-1.5 rounded transition-colors ${
                            qaqcState.reviewScope === scope
                              ? 'bg-[#3B7EA1] text-white font-medium'
                              : 'bg-[#243340] text-[#EBF1F5]/80 hover:bg-[#2d3f4f]'
                          }`}
                        >
                          {scope}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Operations Reviewed Selection */}
              <div className="bg-[#1D2731]/80 p-4 rounded-xl border border-[#526370]/40">
                <h3 className="font-serif font-bold text-sm text-[#FDB515] mb-2">Operations Reviewed</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {QAQC_OPERATIONS_LIST.map((op) => {
                    const selected = qaqcState.operationsReviewed.includes(op);
                    return (
                      <button
                        key={op}
                        onClick={() => {
                          const next = selected
                            ? qaqcState.operationsReviewed.filter((o) => o !== op)
                            : [...qaqcState.operationsReviewed, op];
                          updateQaqcField('operationsReviewed', next);
                        }}
                        className={`flex items-center gap-2 p-1.5 rounded text-left transition-colors text-[11px] ${
                          selected ? 'bg-[#3B7EA1]/20 text-[#00B0DA] border border-[#00B0DA]/40' : 'text-[#EBF1F5]/70 hover:bg-[#243340]'
                        }`}
                      >
                        {selected ? <CheckSquare className="w-3.5 h-3.5 text-[#00B0DA] shrink-0" /> : <Square className="w-3.5 h-3.5 text-[#526370] shrink-0" />}
                        <span className="truncate">{op}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sections A through F */}
              {QAQC_SECTIONS.map((section) => {
                const sectionRecord = (qaqcState[section.id as keyof typeof qaqcState] as Record<string, boolean>) || {};
                return (
                  <div key={section.id} className="bg-[#1D2731]/80 p-4 rounded-xl border border-[#526370]/40 space-y-2">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-serif font-bold text-sm text-[#00B0DA]">{section.title}</h3>
                      <span className="text-[10px] font-mono text-[#DDD5C7]">
                        {Object.values(sectionRecord).filter(Boolean).length} / {section.items.length} verified
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {section.items.map((item) => {
                        const isChecked = !!sectionRecord[item.id];
                        return (
                          <button
                            key={item.id}
                            onClick={() => toggleQaqcChecklistItem(section.id as keyof typeof qaqcState, item.id)}
                            className={`flex items-start gap-2.5 p-2 rounded-lg text-left transition-colors border ${
                              isChecked
                                ? 'bg-[#779A3E]/15 border-[#779A3E]/50 text-white'
                                : 'bg-[#243340]/60 border-[#526370]/30 text-[#EBF1F5]/80 hover:bg-[#243340]'
                            }`}
                          >
                            {isChecked ? (
                              <CheckSquare className="w-4 h-4 text-[#779A3E] shrink-0 mt-0.5" />
                            ) : (
                              <Square className="w-4 h-4 text-[#526370] shrink-0 mt-0.5" />
                            )}
                            <div>
                              <span className="text-xs leading-snug block">{item.label}</span>
                              {item.codeRef && (
                                <span className="text-[10px] font-mono text-[#FDB515] block mt-0.5">
                                  Citation: {item.codeRef}
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Supervisor Notes */}
              <div className="bg-[#1D2731]/80 p-4 rounded-xl border border-[#526370]/40">
                <label className="text-xs font-serif font-bold text-[#FDB515] block mb-2">Supervisor Review Notes &amp; Findings</label>
                <textarea
                  rows={3}
                  value={qaqcState.supervisorNotes}
                  onChange={(e) => updateQaqcField('supervisorNotes', e.target.value)}
                  className="w-full bg-[#243340] border border-[#526370]/60 rounded-lg p-2.5 text-xs text-white leading-relaxed"
                  placeholder="Enter technical observations, tolerance interpretations, or escalation notes..."
                />
              </div>

              {/* QA/QC Determination */}
              <div className="bg-[#1D2731] p-4 rounded-xl border border-[#526370]/50 space-y-3">
                <h3 className="font-serif font-bold text-sm text-[#FDB515]">Overall QA/QC Determination</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                  {[
                    { id: 'pass', label: 'Pass', sub: 'No action required', color: '#779A3E' },
                    { id: 'minor-deficiency', label: 'Minor Deficiency', sub: 'Coaching', color: '#FDB515' },
                    { id: 'conditional-pass', label: 'Conditional Pass', sub: 'Targeted retraining', color: '#ED4E33' },
                    { id: 'fail', label: 'Fail', sub: 'Remediation review', color: '#BB2031' }
                  ].map((det) => (
                    <button
                      key={det.id}
                      onClick={() => updateQaqcField('overallDetermination', det.id as 'pass' | 'minor-deficiency' | 'conditional-pass' | 'fail')}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        qaqcState.overallDetermination === det.id
                          ? 'border-white bg-[#3B7EA1] shadow-lg ring-2 ring-white/30'
                          : 'border-[#526370]/40 bg-[#243340] hover:bg-[#2d3f4f]'
                      }`}
                    >
                      <span className="text-sm font-bold block" style={{ color: det.color }}>{det.label}</span>
                      <span className="text-[10px] text-[#DDD5C7] block mt-0.5">{det.sub}</span>
                    </button>
                  ))}
                </div>

                {/* Corrective Actions */}
                <div className="pt-2">
                  <label className="text-xs font-mono text-[#DDD5C7] block mb-1.5">Corrective Actions / Follow-Up (if required):</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                    {CORRECTIVE_ACTION_OPTIONS.map((action) => {
                      const active = qaqcState.correctiveActions.includes(action);
                      return (
                        <button
                          key={action}
                          onClick={() => {
                            const next = active
                              ? qaqcState.correctiveActions.filter((a) => a !== action)
                              : [...qaqcState.correctiveActions, action];
                            updateQaqcField('correctiveActions', next);
                          }}
                          className={`flex items-center gap-2 p-1.5 rounded text-left text-[11px] transition-colors ${
                            active ? 'bg-[#ED4E33]/20 text-[#ED4E33] border border-[#ED4E33]/40' : 'text-[#EBF1F5]/70 hover:bg-[#243340]'
                          }`}
                        >
                          {active ? <CheckSquare className="w-3.5 h-3.5 text-[#ED4E33]" /> : <Square className="w-3.5 h-3.5 text-[#526370]" />}
                          <span>{action}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#1D2731] border-t border-[#526370]/50 flex flex-wrap items-center justify-between gap-2">
          <div className="text-[11px] text-[#DDD5C7] font-mono flex items-center gap-1.5">
            {attachedPhotos.length === 0 && activeTab === 'wellstar_portal' ? (
              <>
                <AlertTriangle className="w-3.5 h-3.5 text-[#FDB515]" />
                <span>Tip: Attach at least 1 witness photo before submitting to WellSTAR.</span>
              </>
            ) : (
              <span>CalGEM Field Certification Training Sandbox · Local WellSTAR Log Active</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {activeTab === 'qaqc_review' && (
              <button
                onClick={resetQaqcReview}
                className="px-3 py-1.5 bg-[#243340] hover:bg-[#2d3f4f] text-xs text-[#DDD5C7] rounded-lg border border-[#526370]/50"
              >
                Reset QA/QC
              </button>
            )}
            <button
              onClick={() => setQaqcModalOpen(false)}
              className="px-4 py-1.5 bg-[#779A3E] hover:bg-[#688835] text-white text-xs font-bold rounded-lg shadow-sm"
            >
              Close Portal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
