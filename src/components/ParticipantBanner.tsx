/**
 * ParticipantBanner.tsx
 * Floating telemetry banner for Trainee / Participant Mode
 * Displays active attendee persona, session status, and instructor broadcasts.
 */

import React from 'react';
import { useLesson } from '../context/LessonContext';
import { Users, Radio, AlertCircle, X, ChevronDown } from 'lucide-react';

interface Props {
  onOpenSessionModal: () => void;
}

export const ParticipantBanner: React.FC<Props> = ({ onOpenSessionModal }) => {
  const {
    userRole,
    setUserRole,
    activeParticipant,
    setActiveParticipant,
    session,
    broadcastMessageToClass
  } = useLesson();

  if (userRole !== 'trainee') return null;

  return (
    <div className="absolute top-16 left-6 z-30 flex flex-col gap-2 max-w-md pointer-events-none select-none">
      {/* Active Attendee Badge & Quick Persona Selector */}
      <div className="pointer-events-auto bg-[#1D2731]/95 border border-[#00B0DA]/60 px-3.5 py-2 rounded-xl shadow-2xl backdrop-blur flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center font-bold font-mono text-white text-xs shrink-0"
            style={{ backgroundColor: activeParticipant.avatarColor || '#00B0DA' }}
          >
            {activeParticipant.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono text-[#00B0DA] font-bold uppercase tracking-wider">
                PARTICIPANT VIEW
              </span>
              <span className="text-[9px] text-[#DDD5C7]/70 font-mono">({session.sessionId})</span>
            </div>
            <h4 className="font-semibold text-white text-xs leading-tight">{activeParticipant.name}</h4>
            <span className="text-[10px] text-[#DDD5C7] block">{activeParticipant.title} · {activeParticipant.district}</span>
          </div>
        </div>

        {/* Quick Switch Attendee Dropdown */}
        <div className="flex items-center gap-1">
          <select
            value={activeParticipant.id}
            onChange={(e) => {
              const matched = session.participants.find((p) => p.id === e.target.value);
              if (matched) setActiveParticipant(matched);
            }}
            className="bg-[#243340] border border-[#526370]/60 rounded px-2 py-1 text-[11px] text-[#EBF1F5] font-sans cursor-pointer"
            title="Switch Attendee Persona"
          >
            {session.participants.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.spatialMode.replace('webxr-', '')})
              </option>
            ))}
          </select>

          <button
            onClick={onOpenSessionModal}
            className="p-1 hover:text-[#00B0DA] text-[#DDD5C7]"
            title="Manage Attendees & Roster"
          >
            <Users className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Instructor Broadcast Banner (if present) */}
      {session.broadcastMessage && (
        <div className="pointer-events-auto bg-[#BB2031]/95 border border-[#ED4E33] px-3.5 py-2 rounded-xl shadow-2xl backdrop-blur flex items-start justify-between gap-2 text-xs text-white animate-bounce-subtle">
          <div className="flex items-start gap-2">
            <Radio className="w-4 h-4 text-[#FDB515] shrink-0 mt-0.5 animate-pulse" />
            <div>
              <span className="text-[10px] font-mono text-[#FDB515] font-bold block uppercase">
                INSTRUCTOR BROADCAST
              </span>
              <p className="text-[11px] leading-snug">{session.broadcastMessage}</p>
            </div>
          </div>
          <button
            onClick={() => broadcastMessageToClass('')}
            className="text-white/70 hover:text-white p-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
