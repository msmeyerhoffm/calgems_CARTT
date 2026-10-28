/**
 * Header.tsx — Top Navigation Bar adhering to the 3-Zone Top Bar Contract
 * Zone 1: Wordmark & Role Mode Toggle (Participant View vs Trainer Console)
 * Zone 2: 3D Visual Equipment App Switcher
 * Zone 3: Session Roster, Toolbox, QA/QC Review, and Prototype Gallery actions
 */

import React from 'react';
import { useLesson } from '../context/LessonContext';
import { VisualAppId } from '../types/cartt';
import { audioSynth } from '../utils/audioSynth';
import { Shield, Wrench, FileText, Images, Users, GraduationCap, MonitorPlay, Smartphone } from 'lucide-react';

interface Props {
  onOpenAuthoring: () => void;
  onOpenToolbox: () => void;
  onOpenGallery: () => void;
  onOpenSessionModal: () => void;
}

export const Header: React.FC<Props> = ({
  onOpenAuthoring,
  onOpenToolbox,
  onOpenGallery,
  onOpenSessionModal
}) => {
  const {
    userRole,
    setUserRole,
    activeVisualApp,
    setActiveVisualApp,
    session,
    tools,
    setQaqcModalOpen,
    setMobileQrModalOpen
  } = useLesson();

  const equippedCount = tools.filter((t) => t.isEquipped).length;

  return (
    <header className="absolute top-0 left-0 right-0 z-40 h-14 bg-[#1D2731]/95 border-b border-[#526370]/60 px-6 flex items-center justify-between gap-6 backdrop-blur shadow-md select-none">
      {/* Zone 1: Wordmark & Role Toggle */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#3B7EA1]" />
          <span className="font-serif font-bold text-sm tracking-tight text-white whitespace-nowrap">
            WellControl AR Training Simulator
          </span>
          <span className="text-[10px] font-mono text-[#00B0DA] bg-[#00B0DA]/10 px-1.5 py-0.5 rounded border border-[#00B0DA]/30">
            WC-AR
          </span>
        </div>

        {/* Participant vs Trainer Role Segmented Switcher */}
        <div className="hidden sm:flex items-center bg-[#243340] p-0.5 rounded-lg border border-[#526370]/50 text-[11px] font-mono">
          <button
            onClick={() => {
              audioSynth.playSwitchClick();
              setUserRole('trainee');
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
              userRole === 'trainee'
                ? 'bg-[#00B0DA] text-slate-900 font-bold shadow-sm'
                : 'text-[#EBF1F5]/70 hover:text-white'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Participant Mode</span>
          </button>

          <button
            onClick={() => {
              audioSynth.playSwitchClick();
              setUserRole('trainer');
              onOpenSessionModal();
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
              userRole === 'trainer'
                ? 'bg-[#FDB515] text-slate-900 font-bold shadow-sm'
                : 'text-[#EBF1F5]/70 hover:text-white'
            }`}
          >
            <MonitorPlay className="w-3.5 h-3.5" />
            <span>Trainer Console</span>
          </button>
        </div>
      </div>

      {/* Zone 2: Visual Equipment App Tabs */}
      <nav className="hidden md:flex items-center gap-1.5 bg-[#243340] p-1 rounded-xl border border-[#526370]/40 text-xs">
        {[
          { id: 'bope', label: 'BOPE Stack', sub: 'Operational' },
          { id: 'bope_nipple_up', label: 'Stack Nipple-Up', sub: 'Wellhead Install' },
          { id: 'koomey', label: 'Koomey Skid', sub: 'Drawdown' },
          { id: 'wellbore', label: 'Well Abandonment', sub: '14 CCR § 1723' }
        ].map((tab) => {
          const isActive = activeVisualApp === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                audioSynth.playSwitchClick();
                setActiveVisualApp(tab.id as VisualAppId);
              }}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap flex items-center gap-1.5 ${
                isActive
                  ? 'bg-[#3B7EA1] text-white shadow-sm'
                  : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#1D2731]'
              }`}
            >
              <span>{tab.label}</span>
              <span className="text-[9px] font-mono opacity-70">({tab.sub})</span>
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Actions */}
      <div className="flex items-center gap-2 shrink-0 text-xs">
        {/* Mobile Phone AR Preview Trigger */}
        <button
          onClick={() => {
            audioSynth.playSwitchClick();
            setMobileQrModalOpen(true);
          }}
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#3B7EA1]/30 hover:bg-[#3B7EA1]/50 text-[#00B0DA] border border-[#00B0DA]/60 rounded-lg font-medium transition-colors shadow-sm"
          title="Scan QR Code to open on your iPhone or Android phone"
        >
          <Smartphone className="w-3.5 h-3.5 text-[#FDB515]" />
          <span className="font-semibold">Mobile AR</span>
        </button>

        {/* Attendees / Session Manager Button */}
        <button
          onClick={onOpenSessionModal}
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#243340] hover:bg-[#2d3f4f] text-[#00B0DA] border border-[#00B0DA]/40 rounded-lg font-mono text-[11px] transition-colors"
          title="Open Classroom Session & Attendee Roster"
        >
          <Users className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">{session.participants.length} Attendees</span>
        </button>

        {/* Prototype Gallery Button */}
        <button
          onClick={onOpenGallery}
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#243340] hover:bg-[#2d3f4f] text-[#EBF1F5] border border-[#526370]/50 rounded-lg font-medium transition-colors"
          title="View 7 High-Resolution Prototype Visualizations"
        >
          <Images className="w-3.5 h-3.5 text-[#FDB515]" />
          <span className="hidden sm:inline">Prototypes</span>
        </button>

        {/* Toolbox / Tool Extension Drawer Button */}
        <button
          onClick={onOpenToolbox}
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#243340] hover:bg-[#2d3f4f] text-[#EBF1F5] border border-[#526370]/50 rounded-lg font-medium transition-colors relative"
          title="Equipment Toolbox & Attachments"
        >
          <Wrench className="w-3.5 h-3.5 text-[#FDB515]" />
          <span className="hidden sm:inline">Toolbox</span>
          {equippedCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#00B0DA] text-slate-900 font-mono text-[9px] font-bold flex items-center justify-center">
              {equippedCount}
            </span>
          )}
        </button>

        {/* QA/QC Review Modal Trigger */}
        <button
          onClick={() => setQaqcModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#779A3E] hover:bg-[#688835] text-white font-bold rounded-lg transition-colors shadow-md whitespace-nowrap"
          title="Open Field Operations QA/QC Review Checklist"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>QA/QC Review</span>
        </button>
      </div>
    </header>
  );
};
