/**
 * TrainerShortcutModal.tsx — 1-Click Launcher & Desktop Shortcut Hub for Trainers
 * Provides downloadable shortcuts, browser PWA installation instructions,
 * and GitHub repository commands for easy workstation launching.
 */

import React, { useState } from 'react';
import {
  X,
  Download,
  Terminal,
  Monitor,
  Apple,
  ExternalLink,
  Copy,
  Check,
  Zap,
  Github,
  Play,
  FileText,
  FolderArchive,
  Image
} from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const TrainerShortcutModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    audioSynth.playSwitchClick();
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const downloadWindowsBat = () => {
    audioSynth.playSwitchClick();
    const content = `@echo off
title CalGEM AR Training Tool (CARTT) - Trainer Launcher
color 0B
cls
echo ======================================================================
echo    CALIFORNIA GEOLOGIC ENERGY MANAGEMENT DIVISION (CalGEM)
echo    CARTT - Oilfield Well Control AR Training Simulator
echo ======================================================================
echo.
echo [*] Checking local environment...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed on this system.
    echo Please install Node.js (v18+) to run CARTT on your workstation.
    pause
    exit /b 1
)
if not exist "node_modules\\" (
    echo [*] First time launch detected. Installing required packages...
    call npm install
)
echo [*] Starting CARTT local server on port 3000...
start "" http://localhost:3000
npm run dev
pause
`;
    const blob = new Blob([content], { type: 'application/x-bat' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Launch-CARTT.bat';
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadWindowsShortcutCreator = () => {
    audioSynth.playSwitchClick();
    const content = `@echo off
title Create CARTT Desktop Shortcut
color 0A
cls
echo ======================================================================
echo    Creating CalGEM CARTT Desktop Shortcut...
echo ======================================================================
echo.
set SCRIPT_DIR=%~dp0
set TARGET_FILE=%SCRIPT_DIR%Launch-CARTT.bat
set SHORTCUT_NAME=CalGEM AR Training Tool.lnk
set DESKTOP_DIR=%USERPROFILE%\\Desktop

echo Set oWS = WScript.CreateObject("WScript.Shell") > CreateShortcut.vbs
echo sLinkFile = "%DESKTOP_DIR%\\%SHORTCUT_NAME%" >> CreateShortcut.vbs
echo Set oLink = oWS.CreateShortcut(sLinkFile) >> CreateShortcut.vbs
echo oLink.TargetPath = "%TARGET_FILE%" >> CreateShortcut.vbs
echo oLink.WorkingDirectory = "%SCRIPT_DIR%" >> CreateShortcut.vbs
echo oLink.Description = "Launch CalGEM AR Training Tool (CARTT) Simulator" >> CreateShortcut.vbs
echo oLink.Save >> CreateShortcut.vbs
cscript //nologo CreateShortcut.vbs
del CreateShortcut.vbs

echo [SUCCESS] Shortcut created on your Desktop:
echo "%DESKTOP_DIR%\\%SHORTCUT_NAME%"
echo.
echo You can now double-click this shortcut anytime to start CARTT!
echo.
pause
`;
    const blob = new Blob([content], { type: 'application/x-bat' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'create-desktop-shortcut.bat';
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadMacCommand = () => {
    audioSynth.playSwitchClick();
    const content = `#!/bin/bash
cd "$(dirname "$0")"
echo "======================================================================"
echo "   CALIFORNIA GEOLOGIC ENERGY MANAGEMENT DIVISION (CalGEM)"
echo "   CARTT - Oilfield Well Control AR Training Simulator"
echo "======================================================================"
echo ""
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not found on your system PATH."
    echo "Please install Node.js from https://nodejs.org"
    read -p "Press Enter to exit..."
    exit 1
fi
if [ ! -d "node_modules" ]; then
    echo "[*] Installing dependencies (first run only)..."
    npm install
fi
echo "[*] Launching CARTT in default web browser..."
sleep 2 && open http://localhost:3000 &
npm run dev
`;
    const blob = new Blob([content], { type: 'application/x-sh' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Launch-CARTT.command';
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadExportBat = () => {
    audioSynth.playSwitchClick();
    const content = `@echo off
title Export CARTT to GitHub
color 0B
cls
echo ======================================================================
echo    CALIFORNIA GEOLOGIC ENERGY MANAGEMENT DIVISION (CalGEM)
echo    CARTT - Export Project to GitHub
echo ======================================================================
echo.
set /p REPO_URL="Paste your GitHub repository URL (e.g. https://github.com/USERNAME/REPO.git): "
if "%REPO_URL%"=="" (
    echo [ERROR] No URL provided. Aborted.
    pause
    exit /b 1
)
git remote remove origin 2>nul
git remote add origin %REPO_URL%
git branch -M main
git add .
git commit -m "feat: CalGEM AR Training Tool (CARTT) release" 2>nul
git push -u origin main
pause
`;
    const blob = new Blob([content], { type: 'application/x-bat' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'export-to-github.bat';
    a.click();
    URL.revokeObjectURL(url);
  };

  // PWA Install state
  const [installPrompt, setInstallPrompt] = React.useState<any>(null);
  const [isInstalled, setIsInstalled] = React.useState<boolean>(false);

  React.useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const triggerInstall = async () => {
    if (!installPrompt) return;
    audioSynth.playSwitchClick();
    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setIsInstalled(true);
    }
    setInstallPrompt(null);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm select-none">
      <div className="relative w-full max-w-2xl bg-[#1D2731] border border-[#526370]/60 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-[#EBF1F5] animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-5 bg-[#243340] border-b border-[#526370]/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#FDB515]/10 border border-[#FDB515]/30">
              <Zap className="w-5 h-5 text-[#FDB515]" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-white tracking-tight">
                Desktop App & GitHub Export Center
              </h2>
              <p className="text-xs text-[#EBF1F5]/70 font-sans mt-0.5">
                Install as a native desktop window, use 1-click launchers, or push to GitHub
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#EBF1F5]/70 hover:text-white hover:bg-[#1D2731] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Section 1: True Desktop App (PWA Standalone) */}
          <div className="bg-[#243340] p-4 rounded-xl border border-[#00B0DA]/50 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Monitor className="w-5 h-5 text-[#00B0DA]" />
                <h3 className="font-serif font-bold text-sm text-white">
                  Native Desktop App (Windowed & Dock Icon)
                </h3>
              </div>
              <span className="font-mono text-[10px] text-[#779A3E] bg-[#779A3E]/10 px-2 py-0.5 rounded border border-[#779A3E]/30 font-semibold">
                PWA Certified
              </span>
            </div>
            <p className="text-xs text-[#EBF1F5]/80 font-sans leading-relaxed">
              Install CARTT as a standalone windowed desktop application on your PC or Mac. It runs without browser navigation bars and places its own official CalGEM icon on your taskbar:
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {installPrompt ? (
                <button
                  onClick={triggerInstall}
                  className="px-4 py-2 bg-[#00B0DA] hover:bg-[#0090b3] text-slate-900 font-bold text-xs rounded-xl flex items-center gap-2 transition-all shadow-md active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  <span>Click to Install Desktop App Now</span>
                </button>
              ) : isInstalled ? (
                <span className="text-xs font-mono text-[#779A3E] flex items-center gap-1.5 font-bold">
                  <Check className="w-4 h-4" />
                  <span>Already Installed on this Desktop</span>
                </span>
              ) : (
                <div className="text-xs text-[#FDB515] bg-[#FDB515]/10 border border-[#FDB515]/30 p-2.5 rounded-lg w-full flex items-center gap-2 font-sans">
                  <span>In Chrome or Edge: Click the <strong>Install App icon (computer screen with down arrow)</strong> on the right side of the address bar!</span>
                </div>
              )}
            </div>
          </div>

          {/* Section 2: Official CalGEM CARTT Brand Logos */}
          <div className="bg-[#243340] p-4 rounded-xl border border-[#00B0DA]/50 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Image className="w-5 h-5 text-[#00B0DA]" />
                <h3 className="font-serif font-bold text-sm text-white">
                  Official Brand Logos & App Icons (High-Res Vector SVG)
                </h3>
              </div>
              <span className="font-mono text-[10px] text-[#00B0DA] bg-[#00B0DA]/10 px-2 py-0.5 rounded border border-[#00B0DA]/30 font-semibold">
                Vector &amp; Print Ready
              </span>
            </div>

            <p className="text-xs text-[#EBF1F5]/80 font-sans leading-relaxed">
              Download clean vector logos for executive slide decks, reports, whitepapers, and intranet bookmarks:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Logo 1: Square App Icon */}
              <a
                href="/handover/calgem-cartt-logo-mark.svg"
                download="calgem-cartt-logo-mark.svg"
                className="p-3 bg-[#1D2731] hover:bg-[#2D3F4F] border border-[#526370]/60 hover:border-[#00B0DA] rounded-xl text-left transition-all group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-white font-bold text-xs mb-1">
                    <span>App Logo Mark</span>
                    <Download className="w-3.5 h-3.5 text-[#00B0DA] group-hover:translate-y-0.5 transition-transform" />
                  </div>
                  <span className="text-[10px] text-[#00B0DA] font-mono block">calgem-cartt-logo-mark.svg</span>
                  <p className="text-[10px] text-[#EBF1F5]/60 font-sans mt-1">
                    512×512 square mark with California shield, derrick, and cyan rim.
                  </p>
                </div>
                <div className="mt-2 pt-2 border-t border-[#526370]/40 flex items-center justify-between text-[10px] text-[#DDD5C7]">
                  <span>Square SVG</span>
                  <span className="text-[#779A3E] font-bold">1-Click</span>
                </div>
              </a>

              {/* Logo 2: Horizontal Header Banner */}
              <a
                href="/handover/calgem-cartt-logo-horizontal.svg"
                download="calgem-cartt-logo-horizontal.svg"
                className="p-3 bg-[#1D2731] hover:bg-[#2D3F4F] border border-[#526370]/60 hover:border-[#FDB515] rounded-xl text-left transition-all group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-white font-bold text-xs mb-1">
                    <span>Horizontal Banner</span>
                    <Download className="w-3.5 h-3.5 text-[#FDB515] group-hover:translate-y-0.5 transition-transform" />
                  </div>
                  <span className="text-[10px] text-[#FDB515] font-mono block">calgem-cartt-logo-horizontal.svg</span>
                  <p className="text-[10px] text-[#EBF1F5]/60 font-sans mt-1">
                    Full banner with Dept of Conservation &amp; Division of Geologic Energy wordmarks.
                  </p>
                </div>
                <div className="mt-2 pt-2 border-t border-[#526370]/40 flex items-center justify-between text-[10px] text-[#DDD5C7]">
                  <span>1200×320 Banner</span>
                  <span className="text-[#FDB515] font-bold">1-Click</span>
                </div>
              </a>

              {/* Logo 3: Light Whitepaper Mode */}
              <a
                href="/handover/calgem-cartt-logo-light.svg"
                download="calgem-cartt-logo-light.svg"
                className="p-3 bg-[#1D2731] hover:bg-[#2D3F4F] border border-[#526370]/60 hover:border-[#779A3E] rounded-xl text-left transition-all group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-white font-bold text-xs mb-1">
                    <span>Light Print Logo</span>
                    <Download className="w-3.5 h-3.5 text-[#779A3E] group-hover:translate-y-0.5 transition-transform" />
                  </div>
                  <span className="text-[10px] text-[#779A3E] font-mono block">calgem-cartt-logo-light.svg</span>
                  <p className="text-[10px] text-[#EBF1F5]/60 font-sans mt-1">
                    Crisp dark slate text for PDF export, whitepaper printing, and letterhead.
                  </p>
                </div>
                <div className="mt-2 pt-2 border-t border-[#526370]/40 flex items-center justify-between text-[10px] text-[#DDD5C7]">
                  <span>Print &amp; PDF</span>
                  <span className="text-[#779A3E] font-bold">1-Click</span>
                </div>
              </a>
            </div>
          </div>

          {/* Section 3: Complete Handover Documentation & Module Authoring Kit */}
          <div className="bg-[#243340] p-4 rounded-xl border border-[#779A3E]/60 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderArchive className="w-5 h-5 text-[#779A3E]" />
                <h3 className="font-serif font-bold text-sm text-white">
                  Shipping Handover Kit &amp; Custom Module Authoring Templates
                </h3>
              </div>
              <span className="font-mono text-[10px] text-[#779A3E] bg-[#779A3E]/10 px-2 py-0.5 rounded border border-[#779A3E]/30 font-semibold">
                Ship Ready
              </span>
            </div>

            <p className="text-xs text-[#EBF1F5]/80 font-sans leading-relaxed">
              Everything prepared to ship to CalGEM leadership, training officers, and district engineers:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {/* Trainer Manual */}
              <a
                href="/handover/TRAINER_MANUAL.md"
                download="CalGEM_CARTT_TRAINER_MANUAL.md"
                className="p-3 bg-[#1D2731] hover:bg-[#2D3F4F] border border-[#526370]/50 rounded-lg flex items-center justify-between transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#FDB515]" />
                  <div>
                    <span className="font-bold text-white block">Trainer &amp; Instructor Manual</span>
                    <span className="text-[10px] text-[#DDD5C7]">Step-by-step custom module authoring &amp; fault injection</span>
                  </div>
                </div>
                <Download className="w-3.5 h-3.5 text-[#FDB515] group-hover:translate-y-0.5 transition-transform" />
              </a>

              {/* Trainee Onboarding Guide */}
              <a
                href="/handover/PARTICIPANT_ONBOARDING_GUIDE.md"
                download="CalGEM_CARTT_PARTICIPANT_ONBOARDING_GUIDE.md"
                className="p-3 bg-[#1D2731] hover:bg-[#2D3F4F] border border-[#526370]/50 rounded-lg flex items-center justify-between transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#00B0DA]" />
                  <div>
                    <span className="font-bold text-white block">Participant Onboarding Guide</span>
                    <span className="text-[10px] text-[#DDD5C7]">Clean 1-page handout ready to email or print</span>
                  </div>
                </div>
                <Download className="w-3.5 h-3.5 text-[#00B0DA] group-hover:translate-y-0.5 transition-transform" />
              </a>

              {/* Custom Lesson JSON Template */}
              <a
                href="/handover/sample-custom-lesson.json"
                download="sample-custom-lesson.json"
                className="p-3 bg-[#1D2731] hover:bg-[#2D3F4F] border border-[#526370]/50 rounded-lg flex items-center justify-between transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#779A3E]" />
                  <div>
                    <span className="font-bold text-white block">Custom Module Template (JSON)</span>
                    <span className="text-[10px] text-[#DDD5C7]">Ready to import into Lesson Authoring Engine</span>
                  </div>
                </div>
                <Download className="w-3.5 h-3.5 text-[#779A3E] group-hover:translate-y-0.5 transition-transform" />
              </a>

              {/* Executive Whitepaper */}
              <a
                href="/handover/CARTT_WHITEPAPER_EXECUTIVE_SUMMARY.md"
                download="CalGEM_CARTT_WHITEPAPER_SUMMARY.md"
                className="p-3 bg-[#1D2731] hover:bg-[#2D3F4F] border border-[#526370]/50 rounded-lg flex items-center justify-between transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#ED4E33]" />
                  <div>
                    <span className="font-bold text-white block">Executive Whitepaper Summary</span>
                    <span className="text-[10px] text-[#DDD5C7]">14 CCR § 1722.5 &amp; DOGGR M07 regulatory basis</span>
                  </div>
                </div>
                <Download className="w-3.5 h-3.5 text-[#ED4E33] group-hover:translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Section 4: 1-Click Launchers */}
          <div>
            <h3 className="font-serif font-bold text-sm text-[#00B0DA] flex items-center gap-2 mb-2">
              <Play className="w-4 h-4 text-[#00B0DA]" />
              <span>Double-Clickable Node.js Workstation Launchers</span>
            </h3>
            <p className="text-xs text-[#EBF1F5]/80 font-sans mb-3">
              Double-clicking these files automatically starts your local Node.js server and launches the simulator:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Windows Launcher Button */}
              <button
                onClick={downloadWindowsBat}
                className="p-3.5 bg-[#243340] hover:bg-[#2D3F4F] border border-[#526370]/60 hover:border-[#00B0DA] rounded-xl text-left transition-all group flex items-start justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-2 text-white font-bold text-xs mb-1">
                    <Monitor className="w-4 h-4 text-[#00B0DA]" />
                    <span>Launch-CARTT.bat</span>
                  </div>
                  <p className="text-[11px] text-[#EBF1F5]/70 font-sans">
                    Windows 1-click launcher. Starts server and browser.
                  </p>
                </div>
                <Download className="w-4 h-4 text-[#00B0DA] shrink-0 mt-0.5 group-hover:translate-y-0.5 transition-transform" />
              </button>

              {/* Windows Desktop Shortcut Creator */}
              <button
                onClick={downloadWindowsShortcutCreator}
                className="p-3.5 bg-[#243340] hover:bg-[#2D3F4F] border border-[#526370]/60 hover:border-[#FDB515] rounded-xl text-left transition-all group flex items-start justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-2 text-white font-bold text-xs mb-1">
                    <Zap className="w-4 h-4 text-[#FDB515]" />
                    <span>create-desktop-shortcut.bat</span>
                  </div>
                  <p className="text-[11px] text-[#EBF1F5]/70 font-sans">
                    Creates an icon titled &quot;CalGEM AR Training Tool&quot; on your Desktop.
                  </p>
                </div>
                <Download className="w-4 h-4 text-[#FDB515] shrink-0 mt-0.5 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Section 5: GitHub Export & Push */}
          <div className="bg-[#243340] p-4 rounded-xl border border-[#526370]/50 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Github className="w-4 h-4 text-[#FDB515]" />
                <h4 className="font-serif font-bold text-xs text-white">Export &amp; Push to GitHub</h4>
              </div>
              <button
                onClick={downloadExportBat}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-[#1D2731] hover:bg-[#2D3F4F] border border-[#526370]/50 rounded-lg text-[11px] font-mono text-[#00B0DA] transition-colors cursor-pointer"
                title="Download 1-click batch script to push to GitHub"
              >
                <Download className="w-3 h-3" />
                <span>export-to-github.bat</span>
              </button>
            </div>

            <p className="text-xs text-[#EBF1F5]/80 font-sans">
              To publish this codebase to your team&apos;s GitHub organization:
            </p>

            <ol className="text-xs text-[#EBF1F5]/80 space-y-1.5 list-decimal list-inside font-sans">
              <li>Create a new repository at <strong>github.com/new</strong> (leave &quot;Add README&quot; unchecked).</li>
              <li>Run the automated export script or paste these commands into your terminal:</li>
            </ol>

            <div className="flex items-center justify-between bg-[#1D2731] px-3 py-2 rounded-lg border border-[#526370]/40 font-mono text-xs text-[#00B0DA]">
              <span className="truncate">git remote add origin https://github.com/USERNAME/cartt-training-tool.git</span>
              <button
                onClick={() => handleCopy('git remote add origin https://github.com/USERNAME/cartt-training-tool.git', 'cmd1')}
                className="ml-2 p-1 text-[#526370] hover:text-white transition-colors cursor-pointer"
              >
                {copiedText === 'cmd1' ? <Check className="w-3.5 h-3.5 text-[#779A3E]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex items-center justify-between bg-[#1D2731] px-3 py-2 rounded-lg border border-[#526370]/40 font-mono text-xs text-[#00B0DA]">
              <span className="truncate">git push -u origin main</span>
              <button
                onClick={() => handleCopy('git push -u origin main', 'cmd2')}
                className="ml-2 p-1 text-[#526370] hover:text-white transition-colors cursor-pointer"
              >
                {copiedText === 'cmd2' ? <Check className="w-3.5 h-3.5 text-[#779A3E]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#1D2731] border-t border-[#526370]/50 flex items-center justify-between text-xs">
          <span className="font-mono text-[11px] text-[#526370]">
            Local Port: http://localhost:3000
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-medium rounded-lg transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
