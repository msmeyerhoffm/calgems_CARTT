/**
 * PrototypeGalleryModal.tsx
 * Interactive Visual Concept & Field Reference Gallery
 * Displays the 7 prototype renders directly inside the application.
 */

import React, { useState } from 'react';
import { useLesson } from '../context/LessonContext';
import { X, Images, ArrowRight, Eye } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const PROTOTYPES = [
  {
    id: 'lifelike_classroom',
    title: '1. Multi-Participant Life-Sized Classroom AR',
    sub: 'Full-scale 20ft tall holographic BOPE stack standing directly on classroom floor with engineers',
    img: '/assets/images/cartt_ar_lifelike_1793148250435.jpg',
    targetMode: 'camera-ar',
    targetApp: 'bope',
    desc: 'Demonstrates the real-world scale requested: multiple adult petroleum engineers and geologists gathering around a life-sized holographic BOPE stack standing on the concrete floor with live digital telemetry labels.'
  },
  {
    id: 'trainee_interface',
    title: '2. Trainee / Inspector Interactive 3D Workstation',
    sub: 'Operational digital twin with hydraulic actuator indicators and bottom control dock',
    img: '/assets/images/cartt_trainee_ui_1793148251241.jpg',
    targetMode: 'studio',
    targetApp: 'bope',
    desc: 'The active operational trainee view featuring a central 3D digital twin of a blowout preventer stack with annotated component callouts, dark slate background (#1D2731), cyan and amber gauges, and ergonomic bottom dock.'
  },
  {
    id: 'trainer_dashboard',
    title: '3. Trainer Authoring & Fault Injection Dashboard',
    sub: 'Instructor control center with live participant roster and real-time failure sliders',
    img: '/assets/images/cartt_trainer_ui_1793148251989.jpg',
    targetMode: 'studio',
    targetApp: 'bope',
    desc: 'Modern desktop software UI for instructors, showing lesson authoring tools, live participant roster list, fault injection controls for pressure drops and gas kicks, and session timeline management.'
  },
  {
    id: 'koomey_simulator',
    title: '4. Koomey Accumulator Drawdown & Boyle\'s Law Simulator',
    sub: '16-bottle accumulator skid with nitrogen bladder cutaway and adiabatic curves',
    img: '/assets/images/cartt_koomey_sim_1793148252385.jpg',
    targetMode: 'studio',
    targetApp: 'koomey',
    desc: 'Technical engineering software interface showing an interactive 3D Koomey accumulator unit with 16 red hydraulic bottles, nitrogen bladder cutaway cross-section, Bourdon pressure gauge cluster reading 3000 psi and 1200 psi, and Boyle\'s Law adiabatic expansion curve.'
  },
  {
    id: 'ar_hangar',
    title: '5. First-Person AR Camera Passthrough (Hangar View)',
    sub: 'First-person view of industrial wellhead projected onto concrete floor with shadow contact',
    img: '/assets/images/cartt_ar_hangar_1793148252728.jpg',
    targetMode: 'camera-ar',
    targetApp: 'bope',
    desc: 'First-person augmented reality point-of-view looking at a full-scale industrial oil wellhead and blowout preventer projected into an open training hangar, with floating translucent holographic inspection rings and digital pressure callouts around valves.'
  },
  {
    id: 'wellbore_abandonment',
    title: '6. Subsurface Wellbore Abandonment & Cementing Twin',
    sub: 'Cutaway geological cross-section with casing strings and 3000 ft cement tag caliper',
    img: '/assets/images/cartt_wellbore_ui_1793148253846.jpg',
    targetMode: 'studio',
    targetApp: 'wellbore',
    desc: 'Technical 3D subsurface well integrity inspection software interface showing a cutaway geological cross-section with casing strings, green and gray cement plugs, digital tag depth measurement caliper at 3000 feet, and Title 14 compliance checklist.'
  },
  {
    id: 'vr_drilling_rig',
    title: '7. Full Immersive Virtual Reality (VR) Drilling Rig Floor',
    sub: 'Offshore rig floor experience with 6DOF controller laser pointer and supervisory HUD',
    img: '/assets/images/cartt_vr_rig_1793148253177.jpg',
    targetMode: 'webxr-vr',
    targetApp: 'bope',
    desc: 'Immersive virtual reality first-person perspective standing on an oil drilling rig floor under dramatic sky, facing a massive red blowout preventer stack with virtual holographic laser pointers and floating supervisory checklist HUD.'
  }
];

export const PrototypeGalleryModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { setSpatialMode, setActiveVisualApp } = useLesson();
  const [selectedProto, setSelectedProto] = useState(PROTOTYPES[0]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md select-text">
      <div className="w-full max-w-5xl max-h-[92vh] bg-[#243340] border border-[#00B0DA] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#EBF1F5]">
        {/* Header */}
        <div className="p-4 bg-[#1D2731] border-b border-[#526370]/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Images className="w-6 h-6 text-[#00B0DA]" />
            <div>
              <h2 className="text-base font-bold font-serif text-white leading-tight">
                CARTT Visual Concept &amp; Field Reference Gallery
              </h2>
              <span className="text-xs text-[#DDD5C7] font-mono">
                High-resolution prototype renders illustrating classroom scale, UI architecture, and VR rig mode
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

        {/* Content Body Split */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-3">
          {/* Thumbnails Sidebar */}
          <div className="p-4 bg-[#1D2731]/80 border-r border-[#526370]/40 overflow-y-auto space-y-2 text-xs">
            <span className="text-[10px] font-mono text-[#FDB515] uppercase tracking-wider block mb-2">
              Select Concept View (7 Renders):
            </span>
            {PROTOTYPES.map((proto) => {
              const isSelected = selectedProto.id === proto.id;
              return (
                <button
                  key={proto.id}
                  onClick={() => setSelectedProto(proto)}
                  className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'border-[#00B0DA] bg-[#00B0DA]/20 text-white shadow-md'
                      : 'border-[#526370]/30 bg-[#243340]/60 text-[#EBF1F5]/80 hover:bg-[#243340]'
                  }`}
                >
                  <img
                    src={proto.img}
                    alt={proto.title}
                    className="w-14 h-10 object-cover rounded-md border border-[#526370]/50 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-xs truncate leading-snug">{proto.title}</h4>
                    <p className="text-[10px] text-[#DDD5C7] truncate mt-0.5">{proto.sub}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Large Preview & Details Stage */}
          <div className="col-span-2 p-6 flex flex-col justify-between overflow-y-auto bg-[#1a232b]">
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden border border-[#526370]/60 shadow-xl bg-black">
                <img
                  src={selectedProto.img}
                  alt={selectedProto.title}
                  className="w-full h-auto max-h-[52vh] object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div>
                <h3 className="font-serif font-bold text-lg text-white mb-1">{selectedProto.title}</h3>
                <p className="text-xs text-[#DDD5C7] leading-relaxed mb-3">{selectedProto.desc}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#526370]/40 flex items-center justify-between">
              <span className="text-xs font-mono text-[#00B0DA]">
                Mapped Viewport: {selectedProto.targetMode} · App: {selectedProto.targetApp}
              </span>
              <button
                onClick={() => {
                  setSpatialMode(selectedProto.targetMode as any);
                  setActiveVisualApp(selectedProto.targetApp as any);
                  onClose();
                }}
                className="flex items-center gap-2 px-4 py-2 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-semibold text-xs rounded-lg transition-colors shadow-md"
              >
                <span>Switch to this Viewport in App</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
