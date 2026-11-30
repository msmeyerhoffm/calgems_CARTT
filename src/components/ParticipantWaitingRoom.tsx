/**
 * ParticipantWaitingRoom.tsx — CalGEM Trainee Session Gate & Lobby
 * Trainees can ONLY access CARTT when connected to an existing trainer session
 * that the instructor has actively opened (sessionExistsInDb && isRoomLive).
 * Removes all role-escalation escape hatches for external trainee links.
 */

import React, { useState } from 'react';
import { useLesson } from '../context/LessonContext';
import { audioSynth } from '../utils/audioSynth';
import {
  Shield,
  Radio,
  Users,
  Lock,
  Volume2,
  BookOpen,
  MonitorPlay,
  Smartphone,
  UserCheck
} from 'lucide-react';
import { CALGEM_INSPECTION_MODULES } from '../data/modulesData';

interface Props {
  onOpenSessionModal?: () => void;
}

export const ParticipantWaitingRoom: React.FC<Props> = () => {
  const {
    session,
    setUserRole,
    isExternalTraineeLink,
    sessionExistsInDb,
    sessionSyncReady,
    joinSessionByCode,
    activeParticipant,
    updateTraineeProfile,
    activeVisualApp,
    activeLesson
  } = useLesson();

  const [inputCode, setInputCode] = useState<string>('');
  const [nameInput, setNameInput] = useState<string>(activeParticipant.name || '');
  const [profileSaved, setProfileSaved] = useState<boolean>(false);
  const [testedAudio, setTestedAudio] = useState<boolean>(false);

  const activeModule =
    CALGEM_INSPECTION_MODULES.find((m) => m.id === activeVisualApp) ||
    CALGEM_INSPECTION_MODULES[0];

  const handleJoinDifferentRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    joinSessionByCode(inputCode.trim(), 'trainee');
    setInputCode('');
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    updateTraineeProfile(nameInput);
    audioSynth.playSwitchClick();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const handleTestChime = () => {
    audioSynth.playSuccessChime();
    setTestedAudio(true);
    setTimeout(() => setTestedAudio(false), 2000);
  };

  const handleReturnToTrainerPreview = () => {
    if (isExternalTraineeLink) return;
    audioSynth.playSwitchClick();
    setUserRole('trainer');
  };

  const statusHeadline = !sessionSyncReady
    ? 'Checking Trainer Session...'
    : !sessionExistsInDb
      ? 'No Active Trainer Session Found for This Code'
      : 'Waiting for Trainer to Open Live Session';

  const statusDescription = !sessionSyncReady
    ? 'Verifying session code with the live CalGEM classroom server.'
    : !sessionExistsInDb
      ? `Session "${session.sessionId}" has not been opened by a trainer yet. Enter the session code displayed on your instructor's screen, or wait for your trainer to launch the room.`
      : 'Your screen is synced to your trainer. The moment your instructor opens the session, your phone will automatically enter the active lesson step and enable live touch AR.';

  const badgeLabel = !sessionSyncReady
    ? 'Checking Session'
    : !sessionExistsInDb
      ? 'Session Not Open'
      : 'Waiting for Trainer';

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-3.5rem)] flex items-center justify-center p-4 md:p-8 bg-gradient-to-br from-[#1D2731] via-[#243340] to-[#1D2731] overflow-y-auto">
      <div className="relative z-10 w-full max-w-2xl bg-[#1D2731]/95 border border-[#3B7EA1]/60 rounded-2xl shadow-2xl overflow-hidden">
        {/* Top Header Banner */}
        <div className="bg-[#243340] border-b border-[#526370]/60 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#3B7EA1]/20 border border-[#00B0DA]/40 flex items-center justify-center text-[#00B0DA]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#00B0DA] font-semibold block">
                CalGEM Trainee Session Gate
              </span>
              <h1 className="text-lg font-serif font-bold text-white tracking-tight">
                CalGEM AR Training Tool (CARTT)
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#1D2731] border border-[#FDB515]/50 px-3 py-1.5 rounded-lg">
            <Lock className="w-3.5 h-3.5 text-[#FDB515]" />
            <span className="text-xs font-mono font-bold text-[#FDB515] uppercase">
              {badgeLabel}
            </span>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-5 md:p-6 space-y-5">
          {/* Primary Session Status Card */}
          <div className="bg-[#243340] border border-[#00B0DA]/50 rounded-2xl p-5 text-center space-y-3">
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-[#DDD5C7] uppercase tracking-wider block">
                Trainer Session Code
              </span>
              <div className="inline-block text-2xl sm:text-3xl font-mono font-black text-white tracking-widest bg-[#1D2731] px-5 py-2 rounded-xl border border-[#00B0DA]/60 select-all">
                {session.sessionId}
              </div>
            </div>

            <div className="space-y-1.5 max-w-lg mx-auto">
              <h2 className="text-base font-serif font-bold text-white">{statusHeadline}</h2>
              <p className="text-xs sm:text-sm text-[#DDD5C7] leading-relaxed">{statusDescription}</p>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#1D2731] border border-[#526370]/60 rounded-lg text-[11px] font-mono text-[#00B0DA]">
              <Radio className="w-3.5 h-3.5 shrink-0" />
              <span>Locked to Trainer · Auto-Unlocks When Session Opens</span>
            </div>
          </div>

          {/* Join Trainer Session Code Form (Primary Action for Trainees) */}
          <form
            onSubmit={handleJoinDifferentRoom}
            className="bg-[#243340]/70 border border-[#526370]/50 rounded-xl p-4 space-y-2.5"
          >
            <label
              htmlFor="trainee-session-code"
              className="text-xs font-semibold text-white block"
            >
              Enter Trainer Session Code
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="trainee-session-code"
                type="text"
                placeholder="e.g. KERN-4821 or COAST-1823"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                className="flex-1 bg-[#1D2731] border border-[#526370] rounded-lg px-3 py-2 font-mono text-xs text-white placeholder-[#DDD5C7]/50 focus:outline-none focus:border-[#00B0DA]"
              />
              <button
                type="submit"
                disabled={!inputCode.trim()}
                className="px-4 py-2 bg-[#00B0DA] disabled:opacity-40 text-slate-900 font-bold rounded-lg text-xs hover:bg-[#00B0DA]/90 transition-colors cursor-pointer"
              >
                Connect to Session
              </button>
            </div>
          </form>

          {/* 2-Column Info: Trainee Name & Mobile AR Readiness */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Trainee Name Registration */}
            <div className="bg-[#243340]/60 border border-[#526370]/50 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-white font-serif font-bold text-sm">
                <UserCheck className="w-4 h-4 text-[#779A3E]" />
                <span>Your Trainee Roster Name</span>
              </div>
              <form onSubmit={handleSaveName} className="flex gap-2">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Your Full Name"
                  className="flex-1 min-w-0 bg-[#1D2731] border border-[#526370] rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#00B0DA]"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-semibold rounded-lg text-xs shrink-0"
                >
                  {profileSaved ? 'Saved' : 'Save'}
                </button>
              </form>
              <div className="flex items-center justify-between text-[11px] text-[#DDD5C7] pt-1 border-t border-[#526370]/30">
                <span className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#00B0DA]" />
                  <span>Trainees in Session:</span>
                </span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {sessionExistsInDb ? session.participants.length : 0}
                </span>
              </div>
            </div>

            {/* Active Session Preview & Phone AR Info */}
            <div className="bg-[#243340]/60 border border-[#526370]/50 rounded-xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-white font-serif font-bold text-sm">
                <Smartphone className="w-4 h-4 text-[#00B0DA]" />
                <span>Mobile AR &amp; Sync Ready</span>
              </div>
              <div className="space-y-1 text-[11px] text-[#DDD5C7]">
                <div className="flex justify-between gap-2">
                  <span>Queued Module:</span>
                  <span className="font-semibold text-white truncate">
                    {sessionExistsInDb ? activeModule.shortTitle : 'Awaiting Trainer'}
                  </span>
                </div>
                {sessionExistsInDb && (
                  <div className="flex justify-between gap-2">
                    <span>Lesson:</span>
                    <span className="font-semibold text-[#00B0DA] truncate max-w-[165px]">
                      {activeLesson?.title}
                    </span>
                  </div>
                )}
              </div>
              <p className="text-[11px] text-[#DDD5C7]/85 leading-relaxed">
                Once open, tap <strong>Live Phone AR</strong> to place the equipment in front of you and tap rams, valves, or tools directly on your screen.
              </p>
              <button
                type="button"
                onClick={handleTestChime}
                className="w-full py-1.5 px-3 bg-[#1D2731] hover:bg-[#2D3F4F] border border-[#526370]/60 rounded-lg text-[11px] font-mono text-[#DDD5C7] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#FDB515]" />
                <span>{testedAudio ? 'Audio Ready' : 'Test Device Audio'}</span>
              </button>
            </div>
          </div>

          {/* ONLY shown if a Trainer locally toggled into Trainee Preview (NEVER shown on trainee QR/invite links) */}
          {!isExternalTraineeLink && (
            <div className="pt-2 border-t border-[#526370]/40 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
              <span className="text-[#DDD5C7] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#FDB515]" />
                <span>Local Trainer Preview Mode — External trainee links cannot switch roles.</span>
              </span>
              <button
                type="button"
                onClick={handleReturnToTrainerPreview}
                className="px-3.5 py-1.5 bg-[#FDB515] hover:bg-[#FDB515]/90 text-slate-900 rounded-lg font-bold text-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <MonitorPlay className="w-3.5 h-3.5" />
                <span>Return to Trainer Console</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
