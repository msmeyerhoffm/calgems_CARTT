/**
 * ShareWorkModal.tsx — CARTT Live Session Broadcast & Publishing Center
 * Features:
 * 1. Live Session & Participant QR Broadcast:
 *    - Giant high-contrast QR code for participants to scan with iPhone/Android.
 *    - 1-Click "Generate New Unique Session Code" anytime.
 *    - Participant direct join link with copy button.
 *    - Active room live status toggle (Live vs Standby).
 * 2. The Single Trainer Suite Link:
 *    - https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app
 * 3. Step-by-Step GitHub & WebXR Publishing Guide:
 *    - How the app is already live on Google Cloud.
 *    - How to push the git repo to personal/agency GitHub in 2 commands.
 *    - How to deploy on Vercel, Netlify, or GitHub Pages.
 */

import React, { useState, useEffect, useRef } from 'react';
import { useLesson } from '../context/LessonContext';
import { audioSynth } from '../utils/audioSynth';
import QRCode from 'qrcode';
import {
  Share2,
  Copy,
  Check,
  RefreshCw,
  QrCode,
  Users,
  ExternalLink,
  X,
  Radio,
  Eye,
  MonitorPlay,
  GraduationCap,
  Sparkles,
  Layers,
  Zap,
  Globe,
  Sliders,
  CheckCircle2,
  Info,
  Clock,
  Play,
  GitBranch,
  Terminal,
  Server,
  Smartphone
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareWorkModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const {
    session,
    userRole,
    setUserRole,
    joinSessionByCode,
    generateNewSessionCode,
    isRoomLive,
    toggleRoomLiveStatus,
    launchNewLiveSession
  } = useLesson();

  const [activeTab, setActiveTab] = useState<'broadcast' | 'publishing' | 'join'>('broadcast');
  const [copiedParticipantLink, setCopiedParticipantLink] = useState<boolean>(false);
  const [copiedTrainerLink, setCopiedTrainerLink] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [copiedGitCmd, setCopiedGitCmd] = useState<boolean>(false);
  const [inputCode, setInputCode] = useState<string>('');
  const [activeUrlType, setActiveUrlType] = useState<'public' | 'local'>('local');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Use the active live host + subpath (works automatically on GitHub Pages, custom domains & AI Studio)
  const fallbackOrigin = 'https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app';
  const liveAppUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname.replace(/index\.html$/, '')}`
      : fallbackOrigin;
  const currentOrigin = activeUrlType === 'local' ? liveAppUrl : fallbackOrigin;

  // THE ONE LINK FOR TRAINERS: Root app URL
  const trainerSuiteUrl = currentOrigin;

  // PARTICIPANT LIVE ROOM LINK: Target session + trainee role
  const participantLiveUrl = `${currentOrigin}?session=${encodeURIComponent(session.sessionId)}&role=trainee`;

  // Render Giant QR Code for participant join
  useEffect(() => {
    if (isOpen && canvasRef.current && participantLiveUrl) {
      QRCode.toCanvas(
        canvasRef.current,
        participantLiveUrl,
        {
          width: 220,
          margin: 1,
          color: {
            dark: '#1D2731',
            light: '#FFFFFF'
          },
          errorCorrectionLevel: 'H'
        },
        (error) => {
          if (error) console.error('Failed to render QR Code:', error);
        }
      );
    }
  }, [isOpen, participantLiveUrl, activeUrlType, activeTab]);

  if (!isOpen) return null;

  const handleCopy = (text: string, type: 'participant' | 'trainer' | 'code' | 'git') => {
    navigator.clipboard.writeText(text);
    audioSynth.playSwitchClick();
    if (type === 'participant') {
      setCopiedParticipantLink(true);
      setTimeout(() => setCopiedParticipantLink(false), 2500);
    } else if (type === 'trainer') {
      setCopiedTrainerLink(true);
      setTimeout(() => setCopiedTrainerLink(false), 2500);
    } else if (type === 'git') {
      setCopiedGitCmd(true);
      setTimeout(() => setCopiedGitCmd(false), 2500);
    } else {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleOpenNewTab = (url: string) => {
    audioSynth.playSwitchClick();
    window.open(url, '_blank');
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    joinSessionByCode(inputCode.trim(), 'trainee');
    onClose();
  };

  const handleGenerateFreshSession = async () => {
    await launchNewLiveSession();
  };

  const gitPushCommand = `git remote add origin https://github.com/YOUR_USERNAME/cartt.git\ngit push -u origin main`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md select-text">
      <div className="w-full max-w-4xl bg-[#243340] border border-[#00B0DA] rounded-3xl shadow-2xl flex flex-col overflow-hidden text-[#EBF1F5] max-h-[92vh]">
        {/* Header */}
        <div className="p-4 bg-[#1D2731] border-b border-[#526370]/50 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00B0DA]/20 border border-[#00B0DA]/60 flex items-center justify-center text-[#00B0DA]">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold font-serif text-white leading-tight">
                  CARTT Live Session Broadcast &amp; Publishing
                </h2>
                <span className="font-mono text-[10px] text-[#779A3E] bg-[#779A3E]/20 border border-[#779A3E]/40 px-2 py-0.5 rounded font-bold uppercase">
                  ONLINE
                </span>
              </div>
              <span className="text-xs text-[#DDD5C7] font-mono">
                One link for any trainer • Unique code sessions • Participant QR scanner
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Origin switch */}
            <div className="flex items-center gap-1 bg-[#243340] p-0.5 rounded-lg border border-[#526370]/50 text-[10px] font-mono">
              <button
                type="button"
                onClick={() => setActiveUrlType('public')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  activeUrlType === 'public' ? 'bg-[#00B0DA] text-slate-900 font-bold' : 'text-[#DDD5C7] hover:text-white'
                }`}
                title="Use global Cloud preview URL accessible anywhere"
              >
                Cloud URL
              </button>
              <button
                type="button"
                onClick={() => setActiveUrlType('local')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  activeUrlType === 'local' ? 'bg-[#00B0DA] text-slate-900 font-bold' : 'text-[#DDD5C7] hover:text-white'
                }`}
                title="Use local origin"
              >
                Local URL
              </button>
            </div>

            <button
              onClick={onClose}
              className="text-[#EBF1F5]/70 hover:text-white p-1 rounded-lg hover:bg-[#243340] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 px-6 pt-3 bg-[#1D2731] border-b border-[#526370]/40">
          <button
            onClick={() => setActiveTab('broadcast')}
            className={`pb-2.5 px-3 font-semibold text-xs transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === 'broadcast'
                ? 'border-[#00B0DA] text-[#00B0DA]'
                : 'border-transparent text-[#DDD5C7] hover:text-white'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span>Participant QR &amp; Live Room</span>
          </button>
          <button
            onClick={() => setActiveTab('publishing')}
            className={`pb-2.5 px-3 font-semibold text-xs transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === 'publishing'
                ? 'border-[#FDB515] text-[#FDB515]'
                : 'border-transparent text-[#DDD5C7] hover:text-white'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span>Git &amp; WebXR Publishing Guide</span>
          </button>
          <button
            onClick={() => setActiveTab('join')}
            className={`pb-2.5 px-3 font-semibold text-xs transition-colors border-b-2 flex items-center gap-1.5 ${
              activeTab === 'join'
                ? 'border-[#779A3E] text-[#779A3E]'
                : 'border-transparent text-[#DDD5C7] hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Join Existing Code</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto text-xs">

          {/* TAB 1: PARTICIPANT QR & LIVE BROADCAST */}
          {activeTab === 'broadcast' && (
            <div className="space-y-6">
              {/* SECTION: THE ONE TRAINER LINK */}
              <div className="bg-[#1D2731] p-4.5 rounded-2xl border-2 border-[#FDB515]/70 shadow-lg">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#FDB515] font-bold flex items-center gap-1.5">
                        <MonitorPlay className="w-4 h-4 text-[#FDB515]" />
                        <span>The Single Link for Any Trainer</span>
                      </span>
                      <span className="text-[9px] bg-[#FDB515]/20 text-[#FDB515] border border-[#FDB515]/40 px-2 py-0.5 rounded font-mono font-bold">
                        STANDALONE SUITE
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white">
                      Share this root link with any trainer or bookmark it for instruction
                    </h4>
                    <p className="text-[11px] text-[#DDD5C7] leading-relaxed max-w-xl">
                      Anyone opening this link receives the full trainer console: author modules, inspect 3D models, test equipment, and launch custom live rooms on the fly.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleCopy(trainerSuiteUrl, 'trainer')}
                      className="px-3.5 py-2 bg-[#FDB515] hover:bg-[#FDB515]/90 text-slate-900 font-extrabold text-xs rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer hover:scale-105"
                    >
                      {copiedTrainerLink ? (
                        <>
                          <Check className="w-4 h-4 text-slate-900" />
                          <span>Copied Trainer Link!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-slate-900" />
                          <span>Copy Trainer Link</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => handleOpenNewTab(trainerSuiteUrl)}
                      className="p-2 bg-[#243340] hover:bg-[#2D3F4F] text-[#FDB515] border border-[#FDB515]/50 rounded-xl transition-colors cursor-pointer"
                      title="Open Trainer App in New Tab"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 bg-[#243340] px-3.5 py-1.5 rounded-xl border border-[#526370]/50 font-mono text-xs text-[#FDB515] truncate select-all">
                  {trainerSuiteUrl}
                </div>
              </div>

              {/* SECTION: GIANT PARTICIPANT QR BROADCAST HERO */}
              <div className="bg-[#1D2731] p-6 rounded-2xl border-2 border-[#00B0DA] shadow-xl space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#00B0DA] font-bold flex items-center gap-1.5">
                        <Smartphone className="w-4 h-4 text-[#00B0DA]" />
                        <span>Participant Scan &amp; Join Center</span>
                      </span>
                      <span className={`text-[9px] px-2 py-0.5 rounded font-mono font-bold flex items-center gap-1 ${
                        isRoomLive
                          ? 'bg-[#779A3E]/20 text-[#779A3E] border border-[#779A3E]/50'
                          : 'bg-[#ED4E33]/20 text-[#ED4E33] border border-[#ED4E33]/50'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${isRoomLive ? 'bg-[#779A3E] animate-ping' : 'bg-[#ED4E33]'}`} />
                        <span>{isRoomLive ? 'LIVE & READY TO SCAN' : 'ROOM ON STANDBY'}</span>
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white font-serif mt-1">
                      Project this QR Code or display it on your screen for participants
                    </h3>
                  </div>

                  {/* 1-Click Generate New Unique Session Code */}
                  <button
                    onClick={handleGenerateFreshSession}
                    className="px-3.5 py-2 bg-[#00B0DA] hover:bg-[#00B0DA]/90 text-slate-900 font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:scale-105 shrink-0"
                    title="Generate a brand new unique session code on the fly"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Launch New Unique Session</span>
                  </button>
                </div>

                {/* QR Display + Session Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  {/* Left: Giant High-Contrast QR Code */}
                  <div className="flex flex-col items-center justify-center p-5 bg-[#243340] rounded-2xl border border-[#00B0DA]/40 shadow-inner">
                    <div className="bg-white p-3 rounded-2xl shadow-xl border-2 border-slate-300">
                      <canvas ref={canvasRef} className="block" />
                    </div>
                    <span className="mt-3 text-xs font-mono text-[#00B0DA] font-semibold text-center flex items-center gap-1.5">
                      <Smartphone className="w-4 h-4 text-[#FDB515]" />
                      <span>Point iPhone or Android camera at code to join</span>
                    </span>
                  </div>

                  {/* Right: Unique Code & Direct Link Controls */}
                  <div className="space-y-4">
                    <div className="bg-[#243340] p-4 rounded-2xl border border-[#526370]/50 space-y-2">
                      <span className="text-xs font-mono text-[#DDD5C7] uppercase tracking-wider block">
                        Unique Active Session Code
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-mono font-black text-white tracking-widest bg-[#1D2731] px-4 py-1.5 rounded-xl border border-[#00B0DA]/60 select-all">
                          {session.sessionId}
                        </span>
                        <button
                          onClick={() => handleCopy(session.sessionId, 'code')}
                          className="p-2 bg-[#1D2731] hover:bg-[#2D3F4F] text-[#00B0DA] border border-[#526370]/60 rounded-xl"
                          title="Copy session code"
                        >
                          {copiedCode ? <Check className="w-4 h-4 text-[#779A3E]" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                      <p className="text-[11px] text-[#DDD5C7] leading-relaxed">
                        Trainees who scan the QR code join this room immediately with zero login or setup required.
                      </p>
                    </div>

                    {/* Room Status Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={toggleRoomLiveStatus}
                        className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                          isRoomLive
                            ? 'bg-[#779A3E] hover:bg-[#688835] text-white ring-2 ring-[#779A3E]/60'
                            : 'bg-[#ED4E33] hover:bg-[#D43B22] text-white'
                        }`}
                      >
                        <Radio className="w-4 h-4 animate-pulse" />
                        <span>{isRoomLive ? 'Live Room Open (Click to Pause)' : 'Open Live Room for Trainees'}</span>
                      </button>

                      <button
                        onClick={() => handleCopy(participantLiveUrl, 'participant')}
                        className="py-2.5 px-4 bg-[#00B0DA] hover:bg-[#00B0DA]/90 text-slate-900 font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:scale-105 shrink-0"
                      >
                        {copiedParticipantLink ? (
                          <>
                            <Check className="w-4 h-4 text-slate-900" />
                            <span>Copied Link!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 text-slate-900" />
                            <span>Copy Link</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="bg-[#243340] px-3.5 py-2 rounded-xl border border-[#526370]/50 font-mono text-[11px] text-[#00B0DA] truncate select-all">
                      {participantLiveUrl}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: GIT & WEBXR PUBLISHING GUIDE */}
          {activeTab === 'publishing' && (
            <div className="space-y-5">
              <div className="bg-[#1D2731] p-5 rounded-2xl border border-[#FDB515]/60 space-y-3">
                <div className="flex items-center gap-2 text-[#FDB515] font-serif font-bold text-sm">
                  <Globe className="w-5 h-5 text-[#FDB515]" />
                  <span>Is It Already Published? Yes, It Is Live Right Now!</span>
                </div>
                <p className="text-xs text-[#DDD5C7] leading-relaxed">
                  Your application is <strong>already hosted and live on Google Cloud</strong> at:
                </p>
                <div className="bg-[#243340] p-3 rounded-xl border border-[#526370]/60 font-mono text-xs text-[#00B0DA] select-all flex items-center justify-between">
                  <span>https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app</span>
                  <button
                    onClick={() => handleCopy('https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app', 'trainer')}
                    className="text-xs bg-[#00B0DA] text-slate-900 font-bold px-2.5 py-1 rounded-lg ml-2 hover:bg-[#00B0DA]/90"
                  >
                    Copy
                  </button>
                </div>
                <p className="text-[11px] text-[#DDD5C7] leading-relaxed">
                  Anyone in the world on any laptop, iPhone, Android, or Meta Quest VR headset can open this link right now with hardware-accelerated 3D WebGL and WebXR.
                </p>
              </div>

              {/* Step-by-Step GitHub Publishing */}
              <div className="bg-[#1D2731] p-5 rounded-2xl border border-[#3B7EA1]/60 space-y-4">
                <div className="flex items-center gap-2 text-white font-serif font-bold text-sm">
                  <GitBranch className="w-5 h-5 text-[#00B0DA]" />
                  <span>How to Host in Your Own GitHub Repository</span>
                </div>
                <p className="text-xs text-[#DDD5C7] leading-relaxed">
                  A complete local Git repository with all production commits has already been initialized on the <code className="font-mono text-[#00B0DA]">main</code> branch in this workspace. Follow these 2 steps to push it to your GitHub account:
                </p>

                <div className="space-y-3">
                  <div className="bg-[#243340] p-4 rounded-xl border border-[#526370]/50 space-y-2">
                    <span className="font-bold text-xs text-white">Step 1: Create a Repository on GitHub</span>
                    <p className="text-[11px] text-[#DDD5C7]">
                      Go to <a href="https://github.com/new" target="_blank" rel="noreferrer" className="text-[#00B0DA] underline font-mono">https://github.com/new</a>, name it <code className="font-mono text-white">cartt</code>, and leave &ldquo;Add a README&rdquo; unchecked.
                    </p>
                  </div>

                  <div className="bg-[#243340] p-4 rounded-xl border border-[#526370]/50 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-white">Step 2: Push Your Project to GitHub</span>
                      <button
                        onClick={() => handleCopy(gitPushCommand, 'git')}
                        className="px-2.5 py-1 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white text-[10px] font-mono rounded-lg flex items-center gap-1"
                      >
                        {copiedGitCmd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedGitCmd ? 'Copied' : 'Copy Commands'}</span>
                      </button>
                    </div>
                    <pre className="bg-[#1D2731] p-3 rounded-lg font-mono text-xs text-[#00B0DA] overflow-x-auto select-all">
                      {gitPushCommand}
                    </pre>
                    <p className="text-[11px] text-[#DDD5C7]">
                      You can also double-click <code className="font-mono text-[#FDB515]">export-to-github.sh</code> (Mac/Linux) or <code className="font-mono text-[#FDB515]">export-to-github.bat</code> (Windows) inside the project folder to do this automatically!
                    </p>
                  </div>

                  <div className="bg-[#243340] p-4 rounded-xl border border-[#526370]/50 space-y-2">
                    <span className="font-bold text-xs text-white">Step 3: What about WebXR Publishing?</span>
                    <p className="text-[11px] text-[#DDD5C7] leading-relaxed">
                      WebXR is not a hosting platform — it is a browser standard built directly into the codebase. Once hosted on GitHub Pages or connected to Vercel/Netlify, any device (Meta Quest, Vision Pro, mobile phone) accessing your HTTPS URL will automatically run the full WebXR and AR camera passthrough!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: JOIN EXISTING SESSION CODE */}
          {activeTab === 'join' && (
            <div className="bg-[#1D2731] p-6 rounded-2xl border border-[#526370]/50 space-y-4 max-w-lg mx-auto">
              <div>
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#779A3E]" />
                  <span>Join Another Trainer&apos;s Live Room</span>
                </h4>
                <p className="text-xs text-[#DDD5C7] mt-1 leading-relaxed">
                  Enter an existing 4-digit session code (e.g. <code className="text-[#00B0DA] font-mono">FIELD-KERN-2026</code>) to connect directly into that presenter&apos;s live equipment room:
                </p>
              </div>

              <form onSubmit={handleJoin} className="space-y-3">
                <input
                  type="text"
                  placeholder="Enter Session Code (e.g. FIELD-KERN-2026)"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                  className="w-full bg-[#243340] border border-[#526370]/60 rounded-xl px-4 py-2.5 text-white font-mono text-sm uppercase tracking-wider focus:outline-none focus:border-[#00B0DA]"
                />

                <button
                  type="submit"
                  disabled={!inputCode.trim()}
                  className="w-full py-2.5 bg-[#00B0DA] hover:bg-[#00B0DA]/90 disabled:opacity-40 text-slate-900 font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer text-xs"
                >
                  <Eye className="w-4 h-4" />
                  <span>Connect to Live Room</span>
                </button>
              </form>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#1D2731] border-t border-[#526370]/50 flex items-center justify-between text-xs shrink-0">
          <div className="flex items-center gap-2 text-[11px] text-[#DDD5C7] font-mono">
            <span className="w-2 h-2 rounded-full bg-[#779A3E] animate-pulse" />
            <span>Ready to Share Worldwide · 100% Client-Side Three.js &amp; WebXR</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-bold rounded-xl transition-colors cursor-pointer shadow-md"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
