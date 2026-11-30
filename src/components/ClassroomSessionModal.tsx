/**
 * ClassroomSessionModal.tsx
 * Classroom Roster & Attendee Onboarding Engine for CARTT
 * Answers:
 * 1. How participants get loaded into participant mode
 * 2. How the trainer loads and oversees their attendees in real-time
 */

import React, { useState } from 'react';
import { useLesson } from '../context/LessonContext';
import { Participant } from '../types/cartt';
import {
  Users,
  UserPlus,
  Radio,
  Eye,
  Zap,
  Send,
  Copy,
  Check,
  FileSpreadsheet,
  Trash2,
  X,
  Share2,
  Video,
  Glasses,
  Move3d,
  UserCheck
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ClassroomSessionModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const {
    session,
    activeParticipant,
    setActiveParticipant,
    userRole,
    setUserRole,
    addParticipant,
    removeParticipant,
    broadcastMessageToClass,
    syncStepToAllTrainees,
    injectFaultToParticipant,
    setShareWorkModalOpen
  } = useLesson();

  const [activeTab, setActiveTab] = useState<'roster' | 'add_attendee' | 'bulk_import' | 'broadcast'>('roster');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [broadcastInput, setBroadcastInput] = useState<string>('');

  // Add Single Attendee Form state
  const [nameInput, setNameInput] = useState<string>('');
  const [emailInput, setEmailInput] = useState<string>('');
  const [titleInput, setTitleInput] = useState<string>('Field Engineer (FE)');
  const [districtInput, setDistrictInput] = useState<string>('Inland / Bakersfield');

  // Bulk Import state
  const [bulkCsvInput, setBulkCsvInput] = useState<string>('');

  if (!isOpen) return null;

  const handleCopyJoinLink = () => {
    const baseUrl = `${window.location.origin}${window.location.pathname.replace(/index\.html$/, '')}`;
    navigator.clipboard.writeText(`${baseUrl}?session=${encodeURIComponent(session.sessionId)}&role=trainee`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleAddSingle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    addParticipant({
      name: nameInput.trim(),
      email: emailInput.trim() || `${nameInput.toLowerCase().replace(/\s+/g, '.')}@conservation.ca.gov`,
      title: titleInput,
      district: districtInput,
      spatialMode: 'camera-ar',
      status: 'online-ar'
    });
    setNameInput('');
    setEmailInput('');
    setActiveTab('roster');
  };

  const handleBulkImport = () => {
    if (!bulkCsvInput.trim()) return;
    const lines = bulkCsvInput.split('\n');
    lines.forEach((line) => {
      const parts = line.split(',').map((s) => s.trim());
      if (parts[0]) {
        addParticipant({
          name: parts[0],
          title: parts[1] || 'Field Compliance Inspector',
          district: parts[2] || 'Inland / Bakersfield',
          email: `${parts[0].toLowerCase().replace(/\s+/g, '.')}@conservation.ca.gov`,
          spatialMode: 'camera-ar',
          status: 'online-ar'
        });
      }
    });
    setBulkCsvInput('');
    setActiveTab('roster');
  };

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastInput.trim()) return;
    broadcastMessageToClass(broadcastInput.trim());
    setBroadcastInput('');
  };

  const getViewportIcon = (mode: string) => {
    switch (mode) {
      case 'camera-ar':
      case 'webxr-ar':
        return (
          <span title="In Live Camera AR">
            <Video className="w-3.5 h-3.5 text-[#00B0DA]" />
          </span>
        );
      case 'webxr-vr':
        return (
          <span title="In Immersive VR">
            <Glasses className="w-3.5 h-3.5 text-[#FDB515]" />
          </span>
        );
      default:
        return (
          <span title="In 3D Studio">
            <Move3d className="w-3.5 h-3.5 text-[#DDD5C7]" />
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md select-text">
      <div className="w-full max-w-5xl max-h-[92vh] bg-[#243340] border border-[#3B7EA1] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#EBF1F5]">
        {/* Header */}
        <div className="p-4 bg-[#1D2731] border-b border-[#526370]/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-[#00B0DA]" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold font-serif text-white leading-tight">
                  Classroom Session &amp; Attendee Manager
                </h2>
                <span className="font-mono text-xs text-[#00B0DA] bg-[#00B0DA]/10 border border-[#00B0DA]/30 px-2 py-0.5 rounded">
                  Session: {session.sessionId}
                </span>
              </div>
              <span className="text-xs text-[#DDD5C7] font-mono">
                {session.title} · Instructor: {session.instructorName}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                setShareWorkModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#779A3E]/20 hover:bg-[#779A3E]/30 text-xs font-mono text-[#779A3E] border border-[#779A3E]/60 rounded-lg font-bold transition-colors"
              title="Get Shareable Participant Link (To Show People Your Work Live)"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Participant Link</span>
            </button>
            <button
              onClick={handleCopyJoinLink}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1D2731] hover:bg-[#243340] text-xs font-mono text-[#00B0DA] border border-[#00B0DA]/40 rounded-lg transition-colors"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-[#779A3E]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Link Copied!' : 'Copy Join Link'}</span>
            </button>
            <button
              onClick={onClose}
              className="text-[#EBF1F5]/70 hover:text-white p-1 rounded-lg hover:bg-[#243340]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#526370]/40 px-6 bg-[#1D2731]/60 text-xs">
          <button
            onClick={() => setActiveTab('roster')}
            className={`py-2.5 px-4 font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'roster'
                ? 'border-[#00B0DA] text-[#00B0DA]'
                : 'border-transparent text-[#EBF1F5]/70 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Active Attendees ({session.participants.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('add_attendee')}
            className={`py-2.5 px-4 font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'add_attendee'
                ? 'border-[#FDB515] text-[#FDB515]'
                : 'border-transparent text-[#EBF1F5]/70 hover:text-white'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Single Attendee</span>
          </button>

          <button
            onClick={() => setActiveTab('bulk_import')}
            className={`py-2.5 px-4 font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'bulk_import'
                ? 'border-[#779A3E] text-[#779A3E]'
                : 'border-transparent text-[#EBF1F5]/70 hover:text-white'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Bulk Roster Import (CSV)</span>
          </button>

          <button
            onClick={() => setActiveTab('broadcast')}
            className={`py-2.5 px-4 font-medium border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'broadcast'
                ? 'border-[#ED4E33] text-[#ED4E33]'
                : 'border-transparent text-[#EBF1F5]/70 hover:text-white'
            }`}
          >
            <Radio className="w-4 h-4" />
            <span>Classroom Broadcast &amp; Sync</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-6 text-xs">
          {/* TAB 1: ATTENDEE ROSTER & LIVE TELEMETRY */}
          {activeTab === 'roster' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-sm text-white">Live Classroom Attendee Roster</h3>
                  <p className="text-xs text-[#DDD5C7]">
                    Click <strong className="text-[#00B0DA]">"View As Attendee"</strong> to preview that engineer&apos;s exact AR/VR viewport and progress.
                  </p>
                </div>
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="text-[#779A3E] flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#779A3E]" />
                    {session.participants.filter((p) => p.status.startsWith('online')).length} Online
                  </span>
                </div>
              </div>

              {/* 1-Click Load Test Trainee Callout */}
              <div className="bg-[#1D2731] border-2 border-[#00B0DA] p-3.5 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#00B0DA] flex items-center justify-center font-bold text-slate-900 font-mono text-sm shrink-0 shadow">
                    ER
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-[#00B0DA] font-bold uppercase tracking-wider">
                        ⭐ 1-Click Test Trainee Account
                      </span>
                      <span className="text-[9px] bg-[#779A3E]/20 text-[#779A3E] border border-[#779A3E]/40 px-1.5 py-0.2 rounded font-mono font-bold">
                        READY TO TEST
                      </span>
                    </div>
                    <h4 className="font-bold text-white text-xs">Elena Rostova — Associate Oil &amp; Gas Eng (AOGE)</h4>
                    <span className="text-[11px] text-[#DDD5C7]">Coastal District · In VR / Camera AR · Step 5/7 (98% Score)</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const p = session.participants.find((x) => x.id === 'aoge_elena_rostova') || session.participants[0];
                    if (p) setActiveParticipant(p);
                    setUserRole('trainee');
                    onClose();
                  }}
                  className="w-full sm:w-auto px-4 py-2 bg-[#00B0DA] hover:bg-[#00B0DA]/90 text-slate-900 font-bold text-xs rounded-lg shadow-md transition-all flex items-center justify-center gap-1.5 hover:scale-105 shrink-0 cursor-pointer"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Load This Participant &amp; Start Testing</span>
                </button>
              </div>

              {/* Roster Table */}
              <div className="overflow-x-auto rounded-xl border border-[#526370]/40">
                <table className="w-full text-left font-sans text-xs">
                  <thead className="bg-[#1D2731] border-b border-[#526370]/50 text-[10px] font-mono text-[#DDD5C7] uppercase">
                    <tr>
                      <th className="p-3">Attendee Name &amp; Title</th>
                      <th className="p-3">District</th>
                      <th className="p-3">Mode</th>
                      <th className="p-3">Lesson Progress</th>
                      <th className="p-3">Drawdown Status</th>
                      <th className="p-3">Live Telemetry</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#526370]/30 bg-[#1D2731]/60">
                    {session.participants.map((p) => {
                      const isCurrentActive = activeParticipant.id === p.id && userRole === 'trainee';
                      return (
                        <tr
                          key={p.id}
                          className={`hover:bg-[#243340] transition-colors ${
                            isCurrentActive ? 'bg-[#00B0DA]/15 ring-1 ring-[#00B0DA]' : ''
                          }`}
                        >
                          <td className="p-3">
                            <div className="flex items-center gap-2.5">
                              <div
                                className="w-7 h-7 rounded-full flex items-center justify-center font-bold font-mono text-white text-xs shrink-0"
                                style={{ backgroundColor: p.avatarColor || '#3B7EA1' }}
                              >
                                {p.name.charAt(0)}
                              </div>
                              <div>
                                <span className="font-semibold text-white block text-xs leading-snug">
                                  {p.name}
                                </span>
                                <span className="text-[10px] text-[#DDD5C7] block">{p.title}</span>
                              </div>
                            </div>
                          </td>

                          <td className="p-3 font-mono text-[11px] text-[#DDD5C7]">
                            {p.district}
                          </td>

                          <td className="p-3">
                            <div className="flex items-center gap-1.5 font-mono text-[11px]">
                              {getViewportIcon(p.spatialMode)}
                              <span className="capitalize">{p.spatialMode.replace('webxr-', '')}</span>
                            </div>
                          </td>

                          <td className="p-3">
                            <div className="w-28 space-y-1">
                              <div className="flex justify-between text-[10px] font-mono">
                                <span>Step {p.currentStepIndex + 1}/{p.totalSteps}</span>
                                <span className="text-[#00B0DA] font-bold">{p.scorePercent}%</span>
                              </div>
                              <div className="w-full bg-[#1D2731] h-1.5 rounded-full overflow-hidden">
                                <div
                                  className="bg-[#00B0DA] h-full"
                                  style={{ width: `${((p.currentStepIndex + 1) / p.totalSteps) * 100}%` }}
                                />
                              </div>
                            </div>
                          </td>

                          <td className="p-3">
                            {p.drawdownPassed ? (
                              <span className="text-[10px] font-mono text-[#779A3E] bg-[#779A3E]/15 border border-[#779A3E]/30 px-2 py-0.5 rounded font-bold">
                                PASSED (1,660 PSI)
                              </span>
                            ) : (
                              <span className="text-[10px] font-mono text-[#FDB515] bg-[#FDB515]/10 border border-[#FDB515]/30 px-2 py-0.5 rounded">
                                IN PROGRESS
                              </span>
                            )}
                          </td>

                          <td className="p-3 font-mono text-[10px]">
                            <div className="text-[#DDD5C7]">Wellhead: <span className="text-white font-bold">{p.wellheadPsi}</span> psi</div>
                            <div className="text-[#DDD5C7]">Accum: <span className="text-[#00B0DA] font-bold">{p.accumulatorPsi}</span> psi</div>
                            {p.faultInjected && (
                              <span className="text-[#ED4E33] font-bold text-[9px] block">⚠️ {p.faultInjected}</span>
                            )}
                          </td>

                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => {
                                  setActiveParticipant(p);
                                  setUserRole('trainee');
                                  onClose();
                                }}
                                className={`px-2.5 py-1 rounded text-[11px] font-medium flex items-center gap-1 transition-colors ${
                                  isCurrentActive
                                    ? 'bg-[#779A3E] text-white'
                                    : 'bg-[#3B7EA1] hover:bg-[#00B0DA] text-white'
                                }`}
                                title="Switch perspective to this attendee"
                              >
                                <Eye className="w-3 h-3" />
                                <span>{isCurrentActive ? 'Active View' : 'View As'}</span>
                              </button>

                              <button
                                onClick={() => injectFaultToParticipant(p.id, 'Hydraulic Leak')}
                                className="p-1 hover:text-[#ED4E33] text-[#DDD5C7]"
                                title="Inject localized fault to this attendee"
                              >
                                <Zap className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => removeParticipant(p.id)}
                                className="p-1 hover:text-[#BB2031] text-[#DDD5C7]"
                                title="Remove attendee from session"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: ADD SINGLE ATTENDEE */}
          {activeTab === 'add_attendee' && (
            <div className="max-w-xl mx-auto space-y-4 bg-[#1D2731] p-6 rounded-2xl border border-[#526370]/50">
              <div>
                <h3 className="font-serif font-bold text-sm text-[#FDB515] mb-1">Add Certified Field Attendee</h3>
                <p className="text-xs text-[#DDD5C7]">Enroll an engineer or geologist into the active training session.</p>
              </div>

              <form onSubmit={handleAddSingle} className="space-y-3 font-mono">
                <div>
                  <label className="text-[10px] text-[#DDD5C7] block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rachel Adams, PE"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full bg-[#243340] border border-[#526370]/60 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-[#DDD5C7] block mb-1">State Email Address</label>
                  <input
                    type="email"
                    placeholder="r.adams@conservation.ca.gov"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full bg-[#243340] border border-[#526370]/60 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-[#DDD5C7] block mb-1">Job Title / Role</label>
                    <select
                      value={titleInput}
                      onChange={(e) => setTitleInput(e.target.value)}
                      className="w-full bg-[#243340] border border-[#526370]/60 rounded-lg p-2.5 text-xs text-white"
                    >
                      <option value="Field Engineer (FE)">Field Engineer (FE)</option>
                      <option value="Associate Oil & Gas Eng (AOGE)">Associate Oil &amp; Gas Eng (AOGE)</option>
                      <option value="Senior Oil & Gas Eng (SOGE)">Senior Oil &amp; Gas Eng (SOGE)</option>
                      <option value="Field Compliance Inspector">Field Compliance Inspector</option>
                      <option value="District Petroleum Geologist">District Petroleum Geologist</option>
                      <option value="Newly Certified FE">Newly Certified FE</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-[#DDD5C7] block mb-1">Operations District</label>
                    <select
                      value={districtInput}
                      onChange={(e) => setDistrictInput(e.target.value)}
                      className="w-full bg-[#243340] border border-[#526370]/60 rounded-lg p-2.5 text-xs text-white"
                    >
                      <option value="Inland / Bakersfield">Inland / Bakersfield</option>
                      <option value="Coastal / Orcutt">Coastal / Orcutt</option>
                      <option value="Coastal / Ventura">Coastal / Ventura</option>
                      <option value="Southern / Long Beach">Southern / Long Beach</option>
                      <option value="Northern / Sacramento">Northern / Sacramento</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end pt-3">
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-5 py-2 bg-[#779A3E] hover:bg-[#688835] text-white font-bold text-xs rounded-lg transition-colors shadow-md"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Enroll Attendee into Session</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 3: BULK IMPORT (CSV) */}
          {activeTab === 'bulk_import' && (
            <div className="max-w-2xl mx-auto space-y-4 bg-[#1D2731] p-6 rounded-2xl border border-[#526370]/50">
              <div>
                <h3 className="font-serif font-bold text-sm text-[#779A3E] mb-1">Bulk Attendee Import (CSV)</h3>
                <p className="text-xs text-[#DDD5C7]">Paste a list of attendees formatted as: <code>Name, Job Title, District</code></p>
              </div>

              <textarea
                rows={6}
                value={bulkCsvInput}
                onChange={(e) => setBulkCsvInput(e.target.value)}
                placeholder={"Kylie Morgan, Field Engineer (FE), Inland / Bakersfield\nRobert Tanaka, Associate Oil & Gas Eng, Coastal / Orcutt\nSamantha Brooks, Petroleum Geologist, Southern / Long Beach"}
                className="w-full bg-[#243340] border border-[#526370]/60 rounded-lg p-3 font-mono text-[11px] text-white"
              />

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setBulkCsvInput('')}
                  className="px-3 py-1.5 bg-[#243340] text-xs text-[#DDD5C7] rounded-lg"
                >
                  Clear
                </button>
                <button
                  onClick={handleBulkImport}
                  className="flex items-center gap-2 px-5 py-2 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-bold text-xs rounded-lg transition-colors shadow-md"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Import All Attendees</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: BROADCAST & SYNC */}
          {activeTab === 'broadcast' && (
            <div className="max-w-xl mx-auto space-y-5 bg-[#1D2731] p-6 rounded-2xl border border-[#526370]/50">
              <div>
                <h3 className="font-serif font-bold text-sm text-[#ED4E33] mb-1">Classroom Broadcast &amp; Step Sync</h3>
                <p className="text-xs text-[#DDD5C7]">Send immediate supervisory alerts or force-advance all student screens.</p>
              </div>

              {/* Broadcast Alert */}
              <form onSubmit={handleSendBroadcast} className="space-y-2">
                <label className="text-[10px] font-mono text-[#DDD5C7] block">Instructor Alert Message to Class:</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={broadcastInput}
                    onChange={(e) => setBroadcastInput(e.target.value)}
                    placeholder="e.g. Attention class: Please close the pipe rams and prepare for kick influx."
                    className="flex-1 bg-[#243340] border border-[#526370]/60 rounded-lg p-2.5 text-xs text-white"
                  />
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 px-4 py-2 bg-[#ED4E33] hover:bg-[#d63a20] text-white font-bold text-xs rounded-lg transition-colors shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Broadcast</span>
                  </button>
                </div>
              </form>

              {/* Force Step Sync */}
              <div className="pt-3 border-t border-[#526370]/40 space-y-2">
                <label className="text-[10px] font-mono text-[#DDD5C7] block">Force Synchronize Entire Class to Step:</label>
                <div className="grid grid-cols-4 gap-2">
                  {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
                    <button
                      key={idx}
                      onClick={() => syncStepToAllTrainees(idx)}
                      className="p-2 bg-[#243340] hover:bg-[#3B7EA1] border border-[#526370]/40 rounded-lg font-mono text-xs text-white transition-colors"
                    >
                      Step {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
