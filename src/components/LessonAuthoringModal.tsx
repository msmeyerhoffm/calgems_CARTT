/**
 * LessonAuthoringModal.tsx
 * Trainer Authoring Engine & Real-Time Fault Injection Controller
 */

import React, { useState } from 'react';
import { useLesson } from '../context/LessonContext';
import { LessonConfig, VisualAppId, HotspotPin, LessonStep } from '../types/cartt';
import { Plus, Trash2, Edit3, Save, Download, Upload, AlertOctagon, Flame, Wrench, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const LessonAuthoringModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const {
    lessons,
    activeLesson,
    saveCustomLesson,
    deleteLesson,
    selectLesson,
    exportLessonsJson,
    importLessonsJson,
    faults,
    injectFault,
    clearFaults
  } = useLesson();

  const [activeTab, setActiveTab] = useState<'lessons' | 'faults' | 'json'>('lessons');
  const [editingLesson, setEditingLesson] = useState<LessonConfig | null>(null);
  const [importJsonText, setImportJsonText] = useState<string>('');
  const [importStatus, setImportStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleStartCreate = () => {
    const newLesson: LessonConfig = {
      id: `lesson_custom_${Date.now()}`,
      title: 'New District Training Drill',
      description: 'Custom regulatory drill configured for local field geology and permit conditions.',
      unitCode: 'CUSTOM-01 (14 CCR)',
      visualApp: 'bope',
      author: 'District Training Officer',
      dateCreated: new Date().toISOString().split('T')[0],
      isCustom: true,
      steps: [
        {
          id: 'step_c1',
          title: 'Initial Equipment Inspection',
          instruction: 'Inspect flanged connections, ring gaskets, and valve handles.',
          calgemCitation: '14 CCR § 1722.5',
          requiredAction: 'Verify inspection points in 3D.',
          isCompleted: false
        }
      ],
      hotspots: [
        {
          id: 'hs_c1',
          partId: 'annular_bag',
          title: 'Annular Preventer Inspection',
          description: 'Check elastomer element for tears or chemical degradation.',
          calgemCode: '14 CCR § 1722.5(c)',
          specTolerance: 'Closing time < 30 sec.',
          position: [0, 4.2, 0]
        }
      ]
    };
    setEditingLesson(newLesson);
  };

  const handleSaveEdit = () => {
    if (editingLesson) {
      saveCustomLesson(editingLesson);
      setEditingLesson(null);
    }
  };

  const handleAddStep = () => {
    if (!editingLesson) return;
    const newStep: LessonStep = {
      id: `step_${Date.now()}`,
      title: 'New Verification Step',
      instruction: 'Detail the operational or witness action required by the learner.',
      calgemCitation: '14 CCR',
      requiredAction: 'Perform field check.',
      isCompleted: false
    };
    setEditingLesson({
      ...editingLesson,
      steps: [...editingLesson.steps, newStep]
    });
  };

  const handleRemoveStep = (idx: number) => {
    if (!editingLesson) return;
    setEditingLesson({
      ...editingLesson,
      steps: editingLesson.steps.filter((_, i) => i !== idx)
    });
  };

  const handleImport = () => {
    if (!importJsonText.trim()) return;
    const ok = importLessonsJson(importJsonText);
    if (ok) {
      setImportStatus('Successfully imported lesson packages!');
      setTimeout(() => setImportStatus(null), 3000);
    } else {
      setImportStatus('Error: Invalid JSON format.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-text">
      <div className="w-full max-w-4xl max-h-[90vh] bg-[#243340] border border-[#3B7EA1] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#EBF1F5]">
        {/* Header */}
        <div className="p-4 bg-[#1D2731] border-b border-[#526370]/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Wrench className="w-6 h-6 text-[#FDB515]" />
            <div>
              <h2 className="text-base font-bold font-serif text-white leading-tight">
                Trainer Authoring &amp; Fault Injection Engine
              </h2>
              <span className="text-xs text-[#DDD5C7] font-mono">
                Create, customize, and share training lessons and field simulations
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#EBF1F5]/70 hover:text-white p-1 rounded-lg hover:bg-[#243340]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Strip */}
        <div className="flex border-b border-[#526370]/40 px-6 bg-[#1D2731]/50 text-xs">
          <button
            onClick={() => { setActiveTab('lessons'); setEditingLesson(null); }}
            className={`py-2.5 px-4 font-medium border-b-2 transition-colors ${
              activeTab === 'lessons'
                ? 'border-[#00B0DA] text-[#00B0DA]'
                : 'border-transparent text-[#EBF1F5]/70 hover:text-white'
            }`}
          >
            Lesson Modules &amp; Authoring
          </button>
          <button
            onClick={() => setActiveTab('faults')}
            className={`py-2.5 px-4 font-medium border-b-2 transition-colors ${
              activeTab === 'faults'
                ? 'border-[#ED4E33] text-[#ED4E33]'
                : 'border-transparent text-[#EBF1F5]/70 hover:text-white'
            }`}
          >
            Simulated Fault Injection
          </button>
          <button
            onClick={() => setActiveTab('json')}
            className={`py-2.5 px-4 font-medium border-b-2 transition-colors ${
              activeTab === 'json'
                ? 'border-[#FDB515] text-[#FDB515]'
                : 'border-transparent text-[#EBF1F5]/70 hover:text-white'
            }`}
          >
            JSON Import / Export
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 text-xs">
          {activeTab === 'lessons' && (
            <div>
              {editingLesson ? (
                /* Editing / Creating Form */
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-[#526370]/40">
                    <h3 className="font-serif font-bold text-sm text-[#FDB515]">
                      Editing: {editingLesson.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingLesson(null)}
                        className="px-3 py-1 bg-[#1D2731] hover:bg-[#243340] text-xs rounded border border-[#526370]/50"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSaveEdit}
                        className="flex items-center gap-1.5 px-3 py-1 bg-[#779A3E] hover:bg-[#688835] text-white font-bold text-xs rounded shadow-sm"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Save Lesson</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className="text-[10px] text-[#DDD5C7] block mb-1">Lesson Title</label>
                      <input
                        type="text"
                        value={editingLesson.title}
                        onChange={(e) => setEditingLesson({ ...editingLesson, title: e.target.value })}
                        className="w-full bg-[#1D2731] border border-[#526370]/60 rounded px-2.5 py-1.5 text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] text-[#DDD5C7] block mb-1">Unit Code / Regulation</label>
                      <input
                        type="text"
                        value={editingLesson.unitCode}
                        onChange={(e) => setEditingLesson({ ...editingLesson, unitCode: e.target.value })}
                        className="w-full bg-[#1D2731] border border-[#526370]/60 rounded px-2.5 py-1.5 text-white"
                      />
                    </div>

                    <div className="col-span-2">
                      <label className="text-[10px] text-[#DDD5C7] block mb-1">Description</label>
                      <textarea
                        rows={2}
                        value={editingLesson.description}
                        onChange={(e) => setEditingLesson({ ...editingLesson, description: e.target.value })}
                        className="w-full bg-[#1D2731] border border-[#526370]/60 rounded px-2.5 py-1.5 text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] text-[#DDD5C7] block mb-1">Target 3D Visual Twin</label>
                      <select
                        value={editingLesson.visualApp}
                        onChange={(e) => setEditingLesson({ ...editingLesson, visualApp: e.target.value as VisualAppId })}
                        className="w-full bg-[#1D2731] border border-[#526370]/60 rounded px-2.5 py-1.5 text-white"
                      >
                        <option value="bope">BOPE Stack &amp; Koomey</option>
                        <option value="wellbore">Subsurface Wellbore Abandonment</option>
                        <option value="wellhead">Production Wellhead Tree</option>
                      </select>
                    </div>
                  </div>

                  {/* Procedural Steps Editor */}
                  <div className="space-y-2 pt-3 border-t border-[#526370]/30">
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif font-bold text-xs text-[#00B0DA]">Lesson Procedural Steps</h4>
                      <button
                        onClick={handleAddStep}
                        className="flex items-center gap-1 px-2.5 py-1 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white rounded text-[11px]"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add Step</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      {editingLesson.steps.map((step, idx) => (
                        <div key={step.id || idx} className="p-3 bg-[#1D2731] rounded-lg border border-[#526370]/40 flex gap-3">
                          <span className="font-mono text-[#FDB515] font-bold text-xs">{idx + 1}.</span>
                          <div className="flex-1 grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={step.title}
                              onChange={(e) => {
                                const nextSteps = [...editingLesson.steps];
                                nextSteps[idx].title = e.target.value;
                                setEditingLesson({ ...editingLesson, steps: nextSteps });
                              }}
                              placeholder="Step Title"
                              className="bg-[#243340] border border-[#526370]/50 rounded px-2 py-1 text-white text-[11px]"
                            />
                            <input
                              type="text"
                              value={step.calgemCitation}
                              onChange={(e) => {
                                const nextSteps = [...editingLesson.steps];
                                nextSteps[idx].calgemCitation = e.target.value;
                                setEditingLesson({ ...editingLesson, steps: nextSteps });
                              }}
                              placeholder="Regulatory Citation (e.g. 14 CCR § 1722.5)"
                              className="bg-[#243340] border border-[#526370]/50 rounded px-2 py-1 text-white text-[11px]"
                            />
                            <input
                              type="text"
                              value={step.instruction}
                              onChange={(e) => {
                                const nextSteps = [...editingLesson.steps];
                                nextSteps[idx].instruction = e.target.value;
                                setEditingLesson({ ...editingLesson, steps: nextSteps });
                              }}
                              placeholder="Instruction for learner"
                              className="col-span-2 bg-[#243340] border border-[#526370]/50 rounded px-2 py-1 text-white text-[11px]"
                            />
                          </div>
                          <button
                            onClick={() => handleRemoveStep(idx)}
                            className="text-[#BB2031] hover:text-[#ED4E33] self-center p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* Lesson Catalog List */
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-sm text-white">Current Lesson Curriculum</h3>
                      <p className="text-xs text-[#DDD5C7]">Select a lesson to teach, or customize modules for your district.</p>
                    </div>
                    <button
                      onClick={handleStartCreate}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-medium rounded-lg text-xs transition-colors shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Author New Lesson</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {lessons.map((lesson) => {
                      const isActive = activeLesson.id === lesson.id;
                      return (
                        <div
                          key={lesson.id}
                          className={`p-4 rounded-xl border transition-all ${
                            isActive
                              ? 'border-[#00B0DA] bg-[#00B0DA]/10 ring-1 ring-[#00B0DA]'
                              : 'border-[#526370]/40 bg-[#1D2731] hover:border-[#3B7EA1]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2 mb-1.5">
                            <span className="text-[10px] font-mono text-[#FDB515] uppercase tracking-wider">
                              {lesson.unitCode}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => setEditingLesson({ ...lesson })}
                                className="p-1 hover:text-[#00B0DA] text-[#EBF1F5]/70"
                                title="Edit Lesson"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              {lesson.isCustom && (
                                <button
                                  onClick={() => deleteLesson(lesson.id)}
                                  className="p-1 hover:text-[#BB2031] text-[#EBF1F5]/70"
                                  title="Delete Lesson"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          <h4 className="font-serif font-bold text-sm text-white mb-1">{lesson.title}</h4>
                          <p className="text-[11px] text-[#DDD5C7] leading-relaxed mb-3 line-clamp-2">
                            {lesson.description}
                          </p>

                          <div className="flex items-center justify-between pt-2 border-t border-[#526370]/30 text-[11px]">
                            <span className="text-[#00B0DA] font-mono capitalize">App: {lesson.visualApp}</span>
                            <button
                              onClick={() => {
                                selectLesson(lesson.id);
                                onClose();
                              }}
                              className={`px-3 py-1 rounded font-medium transition-colors ${
                                isActive
                                  ? 'bg-[#779A3E] text-white'
                                  : 'bg-[#243340] text-[#EBF1F5] hover:bg-[#3B7EA1]'
                              }`}
                            >
                              {isActive ? 'Currently Active' : 'Load into Viewport'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'faults' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#526370]/40">
                <div>
                  <h3 className="font-serif font-bold text-sm text-[#ED4E33]">Live Equipment Fault Injection</h3>
                  <p className="text-xs text-[#DDD5C7]">Challenge trainees during drills with simulated real-world failures.</p>
                </div>
                <button
                  onClick={clearFaults}
                  className="px-3 py-1 bg-[#1D2731] hover:bg-[#243340] border border-[#526370]/50 rounded text-xs text-[#DDD5C7]"
                >
                  Clear All Faults
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    id: 'fault_hydraulic_leak',
                    title: 'Hydraulic Manifold Fluid Leak',
                    desc: 'Causes accumulator pressure to bleed down continuously at 15 psi/sec.',
                    severity: 'High Alert'
                  },
                  {
                    id: 'fault_gas_kick',
                    title: 'Downhole Hydrocarbon Gas Kick',
                    desc: 'Simulates 25 bbl formation influx, spiking shut-in casing pressure (SICP).',
                    severity: 'Critical'
                  },
                  {
                    id: 'fault_precharge_loss',
                    title: 'Nitrogen Bladder Pre-Charge Loss',
                    desc: 'Reduces N2 bottle pressure from 1,000 to 600 psi, failing the Boyle drawdown volume check.',
                    severity: 'Compliance Violation'
                  },
                  {
                    id: 'fault_ram_delay',
                    title: 'Hydraulic Ram Seating Jam',
                    desc: 'Increases pipe ram closing duration past the mandatory 30-second limit.',
                    severity: 'Mechanical Defect'
                  }
                ].map((f) => {
                  const isActive = faults.activeFaults.includes(f.id);
                  return (
                    <div
                      key={f.id}
                      className={`p-3.5 rounded-xl border transition-all ${
                        isActive
                          ? 'border-[#BB2031] bg-[#BB2031]/15 ring-1 ring-[#BB2031]'
                          : 'border-[#526370]/40 bg-[#1D2731]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono text-[#ED4E33] uppercase">{f.severity}</span>
                        <button
                          onClick={() => injectFault(f.id)}
                          className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                            isActive
                              ? 'bg-[#BB2031] text-white animate-pulse'
                              : 'bg-[#243340] text-[#EBF1F5] hover:bg-[#ED4E33] hover:text-white'
                          }`}
                        >
                          {isActive ? 'FAULT ACTIVE' : 'Inject Fault'}
                        </button>
                      </div>
                      <h4 className="font-serif font-bold text-sm text-white mb-1">{f.title}</h4>
                      <p className="text-[11px] text-[#DDD5C7] leading-relaxed">{f.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'json' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-serif font-bold text-sm text-[#FDB515]">Cross-District Curriculum Portability</h3>
                <p className="text-xs text-[#DDD5C7]">Export custom drills to share with other district trainers, or import new curriculum packages.</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(exportLessonsJson());
                    const dl = document.createElement('a');
                    dl.setAttribute('href', dataStr);
                    dl.setAttribute('download', `Field_Curriculum_${new Date().toISOString().split('T')[0]}.json`);
                    dl.click();
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white rounded-lg font-medium text-xs shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Curriculum JSON</span>
                </button>
              </div>

              <div>
                <label className="text-xs font-mono text-[#DDD5C7] block mb-1">Paste JSON Package to Import:</label>
                <textarea
                  rows={6}
                  value={importJsonText}
                  onChange={(e) => setImportJsonText(e.target.value)}
                  placeholder="Paste curriculum JSON package here..."
                  className="w-full bg-[#1D2731] border border-[#526370]/60 rounded-lg p-3 font-mono text-[11px] text-white"
                />
                {importStatus && (
                  <p className={`text-xs mt-1 font-mono ${importStatus.includes('Error') ? 'text-[#BB2031]' : 'text-[#779A3E]'}`}>
                    {importStatus}
                  </p>
                )}
                <button
                  onClick={handleImport}
                  className="mt-2 flex items-center gap-1.5 px-3 py-1.5 bg-[#779A3E] hover:bg-[#688835] text-white rounded-lg font-medium text-xs shadow-sm"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Import Package</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
