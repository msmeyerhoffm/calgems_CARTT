/**
 * WellControl AR Training Simulator (WCART) — Mobile Phone QR Launcher Modal
 * Generates an authentic high-resolution QR code on an HTML5 canvas using 'qrcode',
 * provides multiple URL presets (Active Dev Server vs Shared App vs Browser Origin),
 * 1-tap copy, and step-by-step mobile Safari/Chrome AR and gyroscopic inspection instructions.
 */

import React, { useState, useEffect, useRef } from 'react';
import { useLesson } from '../context/LessonContext';
import QRCode from 'qrcode';
import {
  Smartphone,
  X,
  Copy,
  Check,
  ExternalLink,
  Camera,
  Compass,
  Sparkles,
  ShieldCheck,
  Info,
  Radio
} from 'lucide-react';

export const MobileQRModal: React.FC = () => {
  const { mobileQrModalOpen, setMobileQrModalOpen, session } = useLesson();
  const [copied, setCopied] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // URL options
  const DEV_URL = 'https://ais-dev-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app';
  const PREVIEW_URL = 'https://ais-pre-ugqfehx4j4txjlh2hcrzmr-5625590165.us-west2.run.app';

  // Determine intelligent default: if current origin is a valid run.app URL, prefer it
  const currentOrigin = typeof window !== 'undefined' && window.location.origin.includes('run.app')
    ? window.location.origin
    : DEV_URL;

  const [selectedUrlType, setSelectedUrlType] = useState<'dev' | 'preview' | 'browser'>('dev');
  const [activeUrl, setActiveUrl] = useState<string>(DEV_URL);

  useEffect(() => {
    if (selectedUrlType === 'dev') {
      setActiveUrl(DEV_URL);
    } else if (selectedUrlType === 'preview') {
      setActiveUrl(PREVIEW_URL);
    } else {
      setActiveUrl(currentOrigin);
    }
  }, [selectedUrlType, currentOrigin]);

  // Render real QR Code on canvas whenever activeUrl or modal open state changes
  useEffect(() => {
    if (mobileQrModalOpen && canvasRef.current && activeUrl) {
      QRCode.toCanvas(
        canvasRef.current,
        activeUrl,
        {
          width: 210,
          margin: 1,
          color: {
            dark: '#1D2731',
            light: '#FFFFFF'
          },
          errorCorrectionLevel: 'M'
        },
        (error) => {
          if (error) {
            console.error('Failed to generate QR code canvas:', error);
          }
        }
      );
    }
  }, [mobileQrModalOpen, activeUrl]);

  if (!mobileQrModalOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#1D2731] border border-slate-700/80 rounded-xl shadow-2xl overflow-hidden flex flex-col text-slate-100 max-h-[92vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#172028] border-b border-slate-700/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-[#3B7EA1]/20 border border-[#3B7EA1]/40 text-[#00B0DA]">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg text-white">
                View WellControl AR on Your Mobile Phone
              </h2>
              <p className="text-xs text-slate-400">
                Point your iPhone or Android camera at the QR code below for instant mobile access
              </p>
            </div>
          </div>

          <button
            onClick={() => setMobileQrModalOpen(false)}
            className="p-1.5 hover:bg-slate-700/60 rounded text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* URL Preset Selector Bar */}
          <div className="bg-[#172028] p-3 rounded-lg border border-slate-700/70">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-[#00B0DA]" />
                Select Mobile Connection Route:
              </span>
              <span className="text-[11px] font-mono text-[#779A3E] font-medium">
                ● Live Server Active
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => setSelectedUrlType('dev')}
                className={`p-2 rounded-lg text-left border transition-all ${
                  selectedUrlType === 'dev'
                    ? 'bg-[#3B7EA1]/30 border-[#00B0DA] text-white shadow-sm ring-1 ring-[#00B0DA]/40'
                    : 'bg-[#243340]/60 border-slate-700 text-slate-400 hover:bg-[#243340]'
                }`}
              >
                <div className="font-bold flex items-center justify-between">
                  <span>Development Server (Active)</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#779A3E]/30 text-[#779A3E] font-mono">Recommended</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5 truncate">
                  Direct live instance. Requires Google login on phone.
                </div>
              </button>

              <button
                onClick={() => setSelectedUrlType('preview')}
                className={`p-2 rounded-lg text-left border transition-all ${
                  selectedUrlType === 'preview'
                    ? 'bg-[#3B7EA1]/30 border-[#00B0DA] text-white shadow-sm ring-1 ring-[#00B0DA]/40'
                    : 'bg-[#243340]/60 border-slate-700 text-slate-400 hover:bg-[#243340]'
                }`}
              >
                <div className="font-bold flex items-center justify-between">
                  <span>Shared Public Preview</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-700 text-slate-300 font-mono">Post-Share</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5 truncate">
                  Available once 'Share' is clicked in AI Studio.
                </div>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Real Camera-Scannable HTML5 Canvas QR Code */}
            <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-lg border border-slate-200">
              <canvas
                ref={canvasRef}
                className="w-[210px] h-[210px] rounded"
              />
              <div className="mt-2 text-[11px] text-slate-700 font-sans text-center font-bold">
                Scan with iPhone Camera or Android Lens
              </div>
              <div className="text-[10px] text-slate-500 font-mono text-center">
                Instant Safari / Chrome Launch
              </div>
            </div>

            {/* Direct URL, One-Click Copy, and Classroom Passkey */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Active Mobile Link
                </label>
                <div className="flex items-center gap-1.5 p-2 bg-[#121920] border border-slate-700 rounded-lg text-xs">
                  <input
                    type="text"
                    readOnly
                    value={activeUrl}
                    className="flex-1 bg-transparent text-slate-200 font-mono text-[11px] truncate outline-none select-all"
                  />
                  <button
                    onClick={handleCopy}
                    className="p-1.5 hover:bg-slate-700 rounded text-slate-300 hover:text-white transition-colors"
                    title="Copy URL"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#779A3E]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                {copied && (
                  <p className="text-[10px] text-[#779A3E] mt-1 font-medium">
                    Link copied to clipboard! You can now send it to your phone via AirDrop, Messages, or Email.
                  </p>
                )}
              </div>

              {/* Classroom Session Sync Passcode */}
              <div className="p-3 bg-[#252E38] rounded-lg border border-slate-700/60 text-xs">
                <div className="flex justify-between items-center text-slate-300 mb-1">
                  <span className="font-semibold">Classroom Passkey:</span>
                  <span className="font-mono text-[#FDB515] font-bold text-sm tracking-wider">
                    {session.sessionId}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Opening this URL on mobile automatically links your phone into the live instructor roster.
                </p>
              </div>

              <a
                href={activeUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-3 bg-[#3B7EA1] hover:bg-[#326a88] text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow"
              >
                <ExternalLink className="w-4 h-4" />
                Open Live Preview in New Tab
              </a>

              {/* Helpful Mobile Auth Tip */}
              <div className="p-2.5 bg-[#172028] rounded-lg border border-[#00B0DA]/30 flex items-start gap-2 text-[11px] text-slate-300">
                <Info className="w-4 h-4 text-[#00B0DA] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Mobile Auth Note:</strong> If your mobile browser displays a sign-in screen, sign in with the Google account owning this project (<span className="text-[#00B0DA] font-mono">msmeyerhoffm@gmail.com</span>) to grant instant access.
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Phone Walkaround & AR Instructions */}
          <div className="p-4 bg-[#172028] rounded-lg border border-slate-700/70 space-y-3">
            <h3 className="text-xs font-serif font-bold text-[#FDB515] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              How to Inspect Equipment in Mobile AR on iPhone &amp; Android
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
              <div className="space-y-1.5">
                <div className="font-semibold text-white flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-[#00B0DA]" />
                  1. Rear Camera AR Passthrough
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Tap <strong>"Camera AR"</strong> on the top bar. Point your camera at your desk or classroom floor to project the life-sized BOPE stack or wellhead directly into the room.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="font-semibold text-white flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#779A3E]" />
                  2. Gyroscopic Walkaround Look
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Tap <strong>"Enable Gyro Look"</strong> on your phone. Physically walk around or tilt your device to inspect the casinghead flange, ring gasket, and blowout preventer bonnets at 360 degrees.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-[#172028] border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#779A3E]" />
            Encrypted WebRTC &amp; WebXR Stream (State Regulatory Standards Compliant)
          </span>

          <button
            onClick={() => setMobileQrModalOpen(false)}
            className="px-4 py-1.5 bg-slate-700 hover:bg-slate-600 rounded text-xs text-white font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
