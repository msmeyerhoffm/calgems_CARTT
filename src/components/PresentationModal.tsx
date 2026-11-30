import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Share2, Users, MonitorPlay, Smartphone, Shield, Layers, Zap } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onOpenShortcuts?: () => void;
}

export const PresentationModal: React.FC<Props> = ({ isOpen, onClose, onOpenShortcuts }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!isOpen) return null;

  const slides = [
    {
      title: "CalGEM AR Training Tool (CARTT)",
      subtitle: "The Future of Well Control & Field Inspection Training",
      icon: <Shield className="w-16 h-16 text-[#FDB515]" />,
      content: (
        <div className="space-y-4">
          <p className="text-xl">A cross-platform spatial simulator for oilfield engineers and inspectors.</p>
          <ul className="list-disc list-inside space-y-2 text-[#EBF1F5]/80">
            <li>High-fidelity procedural 3D equipment twins</li>
            <li>Real-time collaborative classroom synchronization</li>
            <li>Multi-device support: PC, iPhone, Android, and Quest 3 (VR)</li>
          </ul>
        </div>
      )
    },
    {
      title: "Real-Time Multi-User Sync",
      subtitle: "Unified Spatial Training Across Devices",
      icon: <Users className="w-16 h-16 text-[#00B0DA]" />,
      content: (
        <div className="space-y-4">
          <p>CARTT leverages Firebase Firestore for instantaneous state propagation:</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#243340] p-4 rounded-lg border border-[#3B7EA1]/30">
              <h4 className="text-[#3B7EA1] font-bold mb-2">Trainer Broadcast</h4>
              <p className="text-sm opacity-80">Instructors control the "Master State". All valve changes, test sequences, and faults are pushed to participants instantly.</p>
            </div>
            <div className="bg-[#243340] p-4 rounded-lg border border-[#3B7EA1]/30">
              <h4 className="text-[#3B7EA1] font-bold mb-2">Trainee Telemetry</h4>
              <p className="text-sm opacity-80">Instructors monitor student progress, viewport mode (AR/VR), and physical metrics (PSI, torque) in real-time.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "How to Present on Microsoft Teams",
      subtitle: "Seamless Participant Onboarding",
      icon: <MonitorPlay className="w-16 h-16 text-[#779A3E]" />,
      content: (
        <div className="space-y-4">
          <div className="bg-[#BB2031]/10 border-l-4 border-[#BB2031] p-4">
            <h4 className="font-bold text-[#BB2031]">Live Demo Instructions:</h4>
            <ol className="list-decimal list-inside space-y-2 mt-2">
              <li>Open this app in your browser and click <strong>"Trainer Console"</strong>.</li>
              <li>Share your screen in Teams so they see the 3D dashboard.</li>
              <li>Post the <strong>Join Link</strong> in the Teams chat (use the "Share" button below).</li>
              <li>Ask team members to open the link on their PCs (for Desktop 3D) or scan the <strong>Mobile AR</strong> QR code for an iPhone/Android experience.</li>
            </ol>
          </div>
        </div>
      )
    },
    {
      title: "Modular BOPE Stacker",
      subtitle: "Interactive Engineering & \"Nipple-Up\" Scenarios",
      icon: <Layers className="w-16 h-16 text-[#E07A5F]" />,
      content: (
        <div className="space-y-4">
          <p>Move beyond static models with the Modular Assembly Engine:</p>
          <ul className="list-disc list-inside space-y-2 text-[#EBF1F5]/80">
            <li>Select components from the industrial palette (Annular, Pipe Rams, etc.)</li>
            <li>Verify stack height and flange alignment for specific rig clearances</li>
            <li>Practice the 12-stud API cross-star torque sequence to 1,450 ft-lbs</li>
            <li>Conduct initial connection pressure tests (14 CCR § 1722.5)</li>
          </ul>
        </div>
      )
    },
    {
      title: "Trainer Console & Fault Injection",
      subtitle: "The Instructor's Command Center",
      icon: <Zap className="w-16 h-16 text-[#FDB515]" />,
      content: (
        <div className="space-y-4">
          <p>Simulate high-risk events in a safe, controlled environment:</p>
          <div className="bg-[#1D2731] border border-[#526370] p-4 rounded flex gap-4 items-center">
            <Smartphone className="w-10 h-10 text-[#00B0DA]" />
            <div>
              <p className="font-bold text-[#00B0DA]">Classroom Broadcast</p>
              <p className="text-sm opacity-70">Send emergency alerts to every student's screen instantly.</p>
            </div>
          </div>
          <div className="bg-[#1D2731] border border-[#526370] p-4 rounded flex gap-4 items-center">
            <MonitorPlay className="w-10 h-10 text-[#BB2031]" />
            <div>
              <p className="font-bold text-[#BB2031]">Fault Injection</p>
              <p className="text-sm opacity-70">Trigger hydraulic leaks, precharge loss, or ram delays to test student reactions.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "The \"No Node.js\" Advantage",
      subtitle: "Cloud-Powered Deployment",
      icon: <MonitorPlay className="w-16 h-16 text-[#3B7EA1]" />,
      content: (
        <div className="space-y-4">
          <p className="text-lg">Can your team use it without installing anything?</p>
          <div className="bg-[#243340] p-6 rounded-xl border-2 border-[#00B0DA]">
            <h4 className="text-2xl font-serif text-white mb-2">YES.</h4>
            <p className="opacity-90 leading-relaxed">
              Because CARTT is a **Progressive Web App (PWA)** hosted in the cloud, your team only needs a web browser.
              <br /><br />
              They do **NOT** need Node.js, Python, or any special software. The real-time sync is handled by our Firebase cloud backend, meaning you can demo from your workstation while they interact from their laptops or phones anywhere in the world.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "1-Click Desktop Launch & GitHub",
      subtitle: "Zero-Friction Instructor Startup",
      icon: <Zap className="w-16 h-16 text-[#FDB515]" />,
      content: (
        <div className="space-y-4">
          <p className="text-base text-white/90">
            For trainers running locally on work computers without typing terminal commands:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="bg-[#1D2731] p-4 rounded-xl border border-[#00B0DA]/40">
              <h5 className="font-bold text-[#00B0DA] mb-1">Double-Click Launchers</h5>
              <p className="text-xs opacity-80 leading-relaxed">
                Double-click <strong>Launch-CARTT.bat</strong> (Windows) or <strong>Launch-CARTT.command</strong> (Mac). It starts the local server and automatically pops open your browser!
              </p>
            </div>
            <div className="bg-[#1D2731] p-4 rounded-xl border border-[#FDB515]/40">
              <h5 className="font-bold text-[#FDB515] mb-1">Desktop Shortcut Icon</h5>
              <p className="text-xs opacity-80 leading-relaxed">
                Run <strong>create-desktop-shortcut.bat</strong> to place a permanent shortcut icon on your Windows Desktop for 1-click access anytime.
              </p>
            </div>
          </div>
          <div className="bg-[#1D2731] px-4 py-2.5 rounded-lg border border-[#526370]/40 flex items-center justify-between text-xs font-mono">
            <span className="text-[#EBF1F5]/80">GitHub: https://github.com/CalGEM/cartt-training-tool</span>
            <span className="text-[#779A3E] font-bold">git clone ready</span>
          </div>
          {onOpenShortcuts && (
            <div className="pt-2 text-center">
              <button
                onClick={() => {
                  audioSynth.playSwitchClick();
                  onClose();
                  onOpenShortcuts();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#FDB515] hover:bg-[#FDB515]/90 text-slate-900 font-bold text-xs rounded-lg shadow-md transition-transform hover:scale-105"
              >
                <Zap className="w-4 h-4 fill-slate-900 text-slate-900" />
                <span>Open Desktop Shortcuts & Download Scripts</span>
              </button>
            </div>
          )}
        </div>
      )
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(s => s + 1);
      audioSynth.playSwitchClick();
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(s => s - 1);
      audioSynth.playSwitchClick();
    }
  };

  const copyJoinLink = () => {
    navigator.clipboard.writeText(window.location.origin);
    audioSynth.playSwitchClick();
    alert('Join link copied to clipboard! Paste this into your Teams chat.');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#1D2731]/95 backdrop-blur-md">
      <div className="relative w-full max-w-5xl aspect-video bg-[#243340] rounded-2xl border border-[#526370]/50 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="h-16 border-b border-[#526370]/40 px-8 flex items-center justify-between bg-[#1D2731]">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-[#3B7EA1]" />
            <span className="font-serif font-bold text-lg uppercase tracking-wider">CARTT Presentation</span>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-12 flex flex-col items-center justify-center text-center">
          <div className="mb-8 p-6 bg-[#1D2731] rounded-full shadow-inner border border-[#526370]/20 animate-pulse">
            {slides[currentSlide].icon}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            {slides[currentSlide].title}
          </h1>
          <h2 className="text-xl md:text-2xl font-sans text-[#00B0DA] font-medium mb-12 uppercase tracking-widest">
            {slides[currentSlide].subtitle}
          </h2>

          <div className="max-w-2xl text-left font-sans text-lg text-[#EBF1F5]/90">
            {slides[currentSlide].content}
          </div>
        </div>

        {/* Footer / Controls */}
        <div className="h-24 border-t border-[#526370]/40 px-12 flex items-center justify-between bg-[#1D2731]">
          <div className="flex items-center gap-6">
            <button 
              onClick={copyJoinLink}
              className="flex items-center gap-2 px-4 py-2 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white rounded-lg font-bold transition-all shadow-md group"
            >
              <Share2 className="w-4 h-4 group-hover:scale-110" />
              <span>Copy Teams Join Link</span>
            </button>
            <div className="text-sm font-mono text-[#526370]">
              SLIDE {currentSlide + 1} OF {slides.length}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className={`p-3 rounded-full border border-[#526370] transition-all ${currentSlide === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white/10 hover:border-[#00B0DA]'}`}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button 
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className={`p-3 rounded-full bg-[#00B0DA] text-slate-900 transition-all ${currentSlide === slides.length - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-105 active:scale-95 shadow-lg shadow-[#00B0DA]/20'}`}
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 h-1 bg-[#00B0DA] transition-all duration-500 ease-out" style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }} />
      </div>
    </div>
  );
};
