/**
 * Header.tsx — Clean, Module-Scoped 3-Zone Top Bar
 * Zone 1: CalGEM Wordmark + Modules Switcher
 * Zone 2: Single "Navigate Module" Dropdown (scoped strictly to the active module's lessons & slides)
 * Zone 3: Context-Renamed Regulatory Checklist Button + Compact "Session & Tools" Menu
 */

import React, { useState, useRef, useEffect } from 'react';
import { useLesson } from '../context/LessonContext';
import { CALGEM_INSPECTION_MODULES } from '../data/modulesData';
import { getModuleChecklistMeta } from '../utils/moduleChecklistMeta';
import { audioSynth } from '../utils/audioSynth';
import {
  Shield,
  Wrench,
  FileText,
  Layers,
  Users,
  GraduationCap,
  MonitorPlay,
  Smartphone,
  LogIn,
  LogOut,
  Presentation,
  ChevronDown,
  Zap,
  UserCheck,
  QrCode,
  MoreHorizontal,
  BookOpen,
  Lock,
  Video
} from 'lucide-react';
import { auth } from '../utils/firebase';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from 'firebase/auth';

interface Props {
  onOpenAuthoring: () => void;
  onOpenToolbox: () => void;
  onOpenModuleDrawer: () => void;
  onOpenSessionModal: () => void;
  onOpenPresentation: () => void;
  onOpenShortcutModal: () => void;
  onEnterLivePhoneAR?: () => void;
  showWaitingRoom?: boolean;
}

export const Header: React.FC<Props> = ({
  onOpenAuthoring,
  onOpenToolbox,
  onOpenModuleDrawer,
  onOpenSessionModal,
  onOpenPresentation,
  onOpenShortcutModal,
  onEnterLivePhoneAR,
  showWaitingRoom = false
}) => {
  const {
    userRole,
    setUserRole,
    isExternalTraineeLink,
    isTraineeLocked,
    activeParticipant,
    setActiveParticipant,
    activeVisualApp,
    lessons,
    activeLesson,
    selectLesson,
    activeStepIndex,
    setActiveStepIndex,
    session,
    isRoomLive,
    launchNewLiveSession,
    tools,
    setQaqcModalOpen,
    setMobileQrModalOpen,
    setShareWorkModalOpen,
    fieldPhotos,
    wellstarSubmissions
  } = useLesson();

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [menuOpen]);

  const handleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      audioSynth.playSwitchClick();
      setMenuOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSignOut = () => {
    signOut(auth);
    audioSynth.playSwitchClick();
    setMenuOpen(false);
  };

  const activeModuleMeta = CALGEM_INSPECTION_MODULES.find((m) => m.id === activeVisualApp);
  const checklistMeta = getModuleChecklistMeta(activeVisualApp, activeLesson.id);
  const moduleLessons = lessons.filter((l) => l.visualApp === activeVisualApp);
  const equippedCount = tools.filter((t) => t.isEquipped).length;
  const evidenceCount = fieldPhotos.length + wellstarSubmissions.length;

  const currentNavValue = `step::${activeLesson.id}::${activeStepIndex}`;

  const handleModuleNavChange = (val: string) => {
    audioSynth.playSwitchClick();
    if (val.startsWith('step::')) {
      const parts = val.split('::');
      const lessonId = parts[1];
      const stepIdx = parseInt(parts[2], 10);
      if (lessonId !== activeLesson.id) {
        selectLesson(lessonId);
      }
      if (!Number.isNaN(stepIdx)) {
        setActiveStepIndex(stepIdx);
      }
    } else if (val.startsWith('lesson::')) {
      const lessonId = val.replace('lesson::', '');
      selectLesson(lessonId);
    }
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-40 h-14 bg-[#1D2731]/95 border-b border-[#526370]/60 px-4 flex items-center justify-between gap-4 backdrop-blur shadow-md select-none">
      {/* Zone 1: Brand Wordmark + Active Module Switcher (Read-only badge for trainees) */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#3B7EA1] shrink-0" />
          <span className="font-serif font-bold text-sm tracking-tight text-white whitespace-nowrap hidden md:inline">
            CalGEM AR Training Tool
          </span>
          <span className="font-serif font-bold text-sm tracking-tight text-white md:hidden">
            CARTT
          </span>
        </div>

        {isTraineeLocked ? (
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#243340] border border-[#00B0DA]/45 rounded-lg text-xs text-white">
            <Lock className="w-3.5 h-3.5 text-[#00B0DA] shrink-0" />
            <span className="font-semibold truncate max-w-[130px] sm:max-w-[190px]">
              {showWaitingRoom ? `Room ${session.sessionId}` : activeModuleMeta?.shortTitle || 'Synced Session'}
            </span>
          </div>
        ) : (
          <button
            onClick={() => {
              audioSynth.playSwitchClick();
              onOpenModuleDrawer();
            }}
            className="flex items-center gap-2 px-2.5 py-1.5 bg-[#243340] hover:bg-[#2D3F4F] text-white border border-[#526370]/70 hover:border-[#00B0DA] rounded-lg transition-colors text-xs"
            title="Switch CalGEM Training Module"
          >
            <Layers className="w-3.5 h-3.5 text-[#00B0DA] shrink-0" />
            <span className="font-semibold truncate max-w-[150px] sm:max-w-[200px]">
              {activeModuleMeta?.shortTitle || 'Modules'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-[#DDD5C7] shrink-0" />
          </button>
        )}
      </div>

      {/* Zone 2: Single Module-Scoped Navigation Dropdown (Locked read-only status for trainees) */}
      <div className="flex-1 flex items-center justify-center min-w-0 max-w-md">
        {isTraineeLocked ? (
          <div className="w-full flex items-center justify-center gap-2 bg-[#243340]/80 border border-[#526370]/50 rounded-lg px-3 py-1.5 text-xs text-[#EBF1F5] truncate">
            <Lock className="w-3.5 h-3.5 text-[#FDB515] shrink-0" />
            <span className="truncate font-medium">
              {showWaitingRoom
                ? `Session ${session.sessionId} · Waiting for Trainer`
                : `Slide ${activeStepIndex + 1}/${activeLesson.steps.length}: ${
                    activeLesson.steps[activeStepIndex]?.title || activeLesson.title
                  }`}
            </span>
          </div>
        ) : (
          <div className="relative w-full flex items-center">
            <select
              aria-label="Navigate within active module"
              value={currentNavValue}
              onChange={(e) => handleModuleNavChange(e.target.value)}
              className="w-full appearance-none bg-[#243340] hover:bg-[#2B3C4B] border border-[#526370]/70 focus:border-[#00B0DA] focus:outline-none rounded-lg pl-3 pr-8 py-1.5 text-xs text-white font-medium truncate cursor-pointer transition-colors"
            >
              <optgroup label={`Current Lesson: ${activeLesson.title}`}>
                {activeLesson.steps.map((st, idx) => (
                  <option key={st.id} value={`step::${activeLesson.id}::${idx}`}>
                    Slide {idx + 1}/{activeLesson.steps.length}: {st.title}
                  </option>
                ))}
              </optgroup>

              {moduleLessons.length > 1 && (
                <optgroup label={`Other Lessons in ${activeModuleMeta?.shortTitle || 'This Module'}`}>
                  {moduleLessons
                    .filter((l) => l.id !== activeLesson.id)
                    .map((l) => (
                      <option key={l.id} value={`lesson::${l.id}`}>
                        {l.title}
                      </option>
                    ))}
                </optgroup>
              )}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#00B0DA] pointer-events-none absolute right-2.5" />
          </div>
        )}
      </div>

      {/* Zone 3: Live Phone AR (Trainees) + Context-Renamed Checklist + Compact Trainer Tools */}
      <div className="flex items-center gap-2 shrink-0 text-xs">
        {isTraineeLocked && !showWaitingRoom && onEnterLivePhoneAR && (
          <button
            onClick={() => {
              audioSynth.playSwitchClick();
              onEnterLivePhoneAR();
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#00B0DA] hover:bg-[#00B0DA]/90 text-slate-900 font-bold rounded-lg transition-colors shadow-sm whitespace-nowrap"
            title="Launch Live Rear-Camera Phone AR"
          >
            <Video className="w-3.5 h-3.5 shrink-0" />
            <span>Live AR</span>
          </button>
        )}

        {(!isTraineeLocked || !showWaitingRoom) && (
          <button
            onClick={() => {
              audioSynth.playSwitchClick();
              setQaqcModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#779A3E] hover:bg-[#688835] text-white font-semibold rounded-lg transition-colors shadow-sm whitespace-nowrap"
            title={`${checklistMeta.modalTitle} (${checklistMeta.citation})`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate max-w-[130px] sm:max-w-[220px]">{checklistMeta.buttonLabel}</span>
            {evidenceCount > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-black/25 font-mono text-[10px] tabular-nums">
                {evidenceCount}
              </span>
            )}
          </button>
        )}

        {/* Local Preview Exit Button (only if Trainer toggled Trainee Preview locally; hidden for real trainee links) */}
        {isTraineeLocked && !isExternalTraineeLink && (
          <button
            onClick={() => {
              audioSynth.playSwitchClick();
              setUserRole('trainer');
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-[#FDB515] hover:bg-[#FDB515]/90 text-slate-900 font-bold rounded-lg transition-colors whitespace-nowrap"
            title="Exit Trainee Preview and Return to Trainer Console"
          >
            <MonitorPlay className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exit Preview</span>
          </button>
        )}

        {/* Trainer-Only Secondary Session & Tools Menu */}
        {!isTraineeLocked && (
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => {
              audioSynth.playSwitchClick();
              setMenuOpen((o) => !o);
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors ${
              menuOpen
                ? 'bg-[#3B7EA1] border-[#00B0DA] text-white'
                : 'bg-[#243340] hover:bg-[#2D3F4F] border-[#526370]/70 text-[#EBF1F5]'
            }`}
            title="Session, Trainer Tools & Settings"
            aria-expanded={menuOpen}
          >
            <MoreHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline font-medium">Tools</span>
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-[#1D2731] border border-[#526370]/80 rounded-xl shadow-2xl py-2 z-50 text-xs">
              {/* Role Toggle */}
              <div className="px-3 pb-2 mb-2 border-b border-[#526370]/40">
                <div className="text-[10px] font-mono uppercase text-[#DDD5C7]/80 mb-1.5">
                  Workspace Mode
                </div>
                <div className="grid grid-cols-2 gap-1 bg-[#161F27] p-0.5 rounded-lg border border-[#526370]/40">
                  <button
                    onClick={() => {
                      audioSynth.playSwitchClick();
                      setUserRole('trainer');
                      setMenuOpen(false);
                    }}
                    className={`flex items-center justify-center gap-1 py-1.5 rounded-md font-semibold transition-colors ${
                      userRole === 'trainer'
                        ? 'bg-[#FDB515] text-slate-900'
                        : 'text-[#EBF1F5]/75 hover:text-white'
                    }`}
                  >
                    <MonitorPlay className="w-3.5 h-3.5" />
                    <span>Trainer</span>
                  </button>
                  <button
                    onClick={() => {
                      audioSynth.playSwitchClick();
                      const target =
                        session.participants.find((p) => p.id === 'aoge_elena_rostova') ||
                        session.participants[0];
                      if (target) setActiveParticipant(target);
                      setUserRole('trainee');
                      setMenuOpen(false);
                    }}
                    className={`flex items-center justify-center gap-1 py-1.5 rounded-md font-semibold transition-colors ${
                      userRole === 'trainee'
                        ? 'bg-[#00B0DA] text-slate-900'
                        : 'text-[#EBF1F5]/75 hover:text-white'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Trainee</span>
                  </button>
                </div>
                {userRole === 'trainee' && (
                  <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#00B0DA] font-mono">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span className="truncate">{activeParticipant.name}</span>
                  </div>
                )}
              </div>

              {/* Classroom & Device Actions */}
              <div className="px-1.5 space-y-0.5">
                <button
                  onClick={() => {
                    audioSynth.playSwitchClick();
                    setMenuOpen(false);
                    if (userRole === 'trainer' && !isRoomLive) {
                      launchNewLiveSession();
                    } else {
                      setShareWorkModalOpen(true);
                    }
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[#243340] text-left text-[#EBF1F5]"
                >
                  <span className="flex items-center gap-2">
                    <QrCode className="w-3.5 h-3.5 text-[#779A3E]" />
                    <span>{isRoomLive ? 'Live Session QR' : 'Launch Session & QR'}</span>
                  </span>
                  <span className="font-mono text-[10px] text-[#779A3E]">{session.sessionId}</span>
                </button>

                <button
                  onClick={() => {
                    audioSynth.playSwitchClick();
                    setMenuOpen(false);
                    onOpenSessionModal();
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[#243340] text-left text-[#EBF1F5]"
                >
                  <span className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-[#00B0DA]" />
                    <span>Classroom Roster</span>
                  </span>
                  <span className="font-mono text-[10px] text-[#DDD5C7] tabular-nums">
                    {session.participants.length}
                  </span>
                </button>

                <button
                  onClick={() => {
                    audioSynth.playSwitchClick();
                    setMenuOpen(false);
                    setMobileQrModalOpen(true);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-[#243340] text-left text-[#EBF1F5]"
                >
                  <Smartphone className="w-3.5 h-3.5 text-[#FDB515]" />
                  <span>Open on Phone (Mobile AR)</span>
                </button>

                <button
                  onClick={() => {
                    audioSynth.playSwitchClick();
                    setMenuOpen(false);
                    onOpenToolbox();
                  }}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[#243340] text-left text-[#EBF1F5]"
                >
                  <span className="flex items-center gap-2">
                    <Wrench className="w-3.5 h-3.5 text-[#FDB515]" />
                    <span>Equipment Toolbox</span>
                  </span>
                  {equippedCount > 0 && (
                    <span className="font-mono text-[10px] text-[#00B0DA] tabular-nums">
                      {equippedCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => {
                    audioSynth.playSwitchClick();
                    setMenuOpen(false);
                    onOpenPresentation();
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-[#243340] text-left text-[#EBF1F5]"
                >
                  <Presentation className="w-3.5 h-3.5 text-[#FDB515]" />
                  <span>Presentation Deck</span>
                </button>

                <button
                  onClick={() => {
                    audioSynth.playSwitchClick();
                    setMenuOpen(false);
                    onOpenAuthoring();
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-[#243340] text-left text-[#EBF1F5]"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#00B0DA]" />
                  <span>Lesson Editor</span>
                </button>

                <button
                  onClick={() => {
                    audioSynth.playSwitchClick();
                    setMenuOpen(false);
                    onOpenShortcutModal();
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-[#243340] text-left text-[#EBF1F5]"
                >
                  <Zap className="w-3.5 h-3.5 text-[#FDB515]" />
                  <span>Shortcuts &amp; Shipping Kit</span>
                </button>
              </div>

              {/* Account Sign In / Out */}
              <div className="mt-2 pt-2 px-1.5 border-t border-[#526370]/40">
                {currentUser ? (
                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[#243340] text-left text-[#DDD5C7]"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <LogOut className="w-3.5 h-3.5 text-[#ED4E33] shrink-0" />
                      <span className="truncate">{currentUser.email || 'Sign Out'}</span>
                    </span>
                  </button>
                ) : (
                  <button
                    onClick={handleSignIn}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-[#243340] text-left text-[#00B0DA] font-semibold"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Sign In with Google</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
        )}
      </div>
    </header>
  );
};
