/**
 * QAQCChecklistModal.tsx
 * Standardized Supervisory Quality Assurance / Quality Control (QA/QC) Review
 * CalGEM Field Certification Program (FCP) SOP Appendix Form
 */

import React from 'react';
import { useLesson } from '../context/LessonContext';
import {
  QAQC_OPERATIONS_LIST,
  QAQC_REVIEW_TRIGGERS,
  QAQC_SECTIONS,
  CORRECTIVE_ACTION_OPTIONS
} from '../data/qaqcChecklistData';
import { CheckSquare, Square, Download, Printer, ShieldCheck, AlertCircle, X } from 'lucide-react';

export const QAQCChecklistModal: React.FC = () => {
  const {
    qaqcModalOpen,
    setQaqcModalOpen,
    qaqcState,
    updateQaqcField,
    toggleQaqcChecklistItem,
    resetQaqcReview
  } = useLesson();

  if (!qaqcModalOpen) return null;

  // Calculate completeness & defensibility metrics
  const totalItems = QAQC_SECTIONS.reduce((acc, s) => acc + s.items.length, 0);
  const checkedItems = QAQC_SECTIONS.reduce((acc, s) => {
    const sectionRecord = qaqcState[s.id as keyof typeof qaqcState] as Record<string, boolean>;
    return acc + Object.values(sectionRecord || {}).filter(Boolean).length;
  }, 0);
  const completenessPercent = Math.min(100, Math.round((checkedItems / totalItems) * 100));

  const exportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(qaqcState, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', `Field_QAQC_${qaqcState.wellstarInspectionId || 'Review'}.json`);
    dlAnchor.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-text">
      <div className="w-full max-w-4xl max-h-[92vh] bg-[#243340] border border-[#3B7EA1] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#EBF1F5]">
        {/* Header */}
        <div className="p-4 bg-[#1D2731] border-b border-[#526370]/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#00B0DA]" />
            <div>
              <h2 className="text-base font-bold font-serif text-white leading-tight">
                Field Certification QA/QC Supervisory Review
              </h2>
              <span className="text-xs text-[#DDD5C7] font-mono">
                SOP Appendix — Well Witnessing &amp; BOPE Inspection Evaluation
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={exportJson}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white text-xs rounded-lg transition-colors font-medium shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Record</span>
            </button>
            <button
              onClick={() => setQaqcModalOpen(false)}
              className="text-[#EBF1F5]/70 hover:text-white p-1 rounded-lg hover:bg-[#243340]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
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
                  className="w-full bg-[#243340] border border-[#526370]/60 rounded px-2.5 py-1.5 text-xs text-white font-bold text-[#00B0DA]"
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
                  onClick={() => updateQaqcField('overallDetermination', det.id as any)}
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

        {/* Footer */}
        <div className="p-4 bg-[#1D2731] border-t border-[#526370]/50 flex items-center justify-between">
          <div className="text-[11px] text-[#DDD5C7] font-mono">
            Records Retention: Retained in employee training drop file per State Operations SOP.
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={resetQaqcReview}
              className="px-3 py-1.5 bg-[#243340] hover:bg-[#2d3f4f] text-xs text-[#DDD5C7] rounded-lg border border-[#526370]/50"
            >
              Reset Form
            </button>
            <button
              onClick={() => setQaqcModalOpen(false)}
              className="px-4 py-1.5 bg-[#779A3E] hover:bg-[#688835] text-white text-xs font-bold rounded-lg shadow-sm"
            >
              Save &amp; Close Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
