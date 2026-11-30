/**
 * ModuleDrawer.tsx — Slide-out Sequential Curriculum (Module 1 → Module 7)
 * & CalGEM Inspection Modules Drawer.
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useLesson } from '../context/LessonContext';
import { CALGEM_INSPECTION_MODULES, InspectionModuleInfo } from '../data/modulesData';
import { audioSynth } from '../utils/audioSynth';
import { RestorationModalMode } from './SiteRestorationModal';
import {
  X,
  Search,
  CheckCircle2,
  Shield,
  Anchor,
  Gauge,
  Layers,
  Activity,
  Flame,
  ArrowRight
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onOpenRestorationModal?: (mode?: RestorationModalMode) => void;
}

export const ModuleDrawer: React.FC<Props> = ({
  isOpen,
  onClose,
  onOpenRestorationModal
}) => {
  const { activeLesson, setActiveVisualApp, selectLesson, setWellboreState } = useLesson();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const categories = [
    { id: 'all', label: 'All (Module 1 → 7)' },
    { id: 'Intervention & P&A', label: 'Well ABD & UIC' },
    { id: 'Drilling & Well Control', label: 'BOPE & Koomey' },
    { id: 'Production & Surface', label: 'Production' },
    { id: 'Environmental & Compliance', label: 'Environmental' }
  ];

  const filteredModules = useMemo(() => {
    return CALGEM_INSPECTION_MODULES.filter((mod) => {
      const matchesCategory = selectedCategory === 'all' || mod.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === '' ||
        mod.title.toLowerCase().includes(q) ||
        mod.regulation.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q) ||
        mod.competencies.some((c) => c.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleSelectModule = (mod: InspectionModuleInfo) => {
    audioSynth.playSwitchClick();
    setActiveVisualApp(mod.id);
    if (mod.defaultLessonId) {
      selectLesson(mod.defaultLessonId);
    }
    if (mod.id === 'wellbore' && mod.targetSubView) {
      if (mod.targetSubView === 'site_restoration' && onOpenRestorationModal) {
        onOpenRestorationModal('compare');
      } else if (mod.targetSubView !== 'site_restoration') {
        setWellboreState((prev) => ({
          ...prev,
          subView: mod.targetSubView!
        }));
      }
    }
    onClose();
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-5 h-5 text-[#3B7EA1]" />;
      case 'Anchor':
        return <Anchor className="w-5 h-5 text-[#00B0DA]" />;
      case 'Gauge':
        return <Gauge className="w-5 h-5 text-[#FDB515]" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-[#DDD5C7]" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-[#ED4E33]" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-[#779A3E]" />;
      default:
        return <Shield className="w-5 h-5 text-[#3B7EA1]" />;
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 top-14 bg-black/60 z-30 transition-opacity"
        aria-hidden="true"
      />

      <aside
        className="fixed top-14 left-0 bottom-0 z-40 w-96 max-w-[90vw] bg-[#1D2731] border-r border-[#526370]/60 shadow-2xl flex flex-col text-[#EBF1F5] select-none"
        role="dialog"
        aria-label="CalGEM Sequential Curriculum Drawer"
      >
        <div className="p-4 bg-[#243340] border-b border-[#526370]/50 flex items-center justify-between">
          <div>
            <h2 className="font-serif font-bold text-base text-white tracking-tight">
              Sequential Curriculum (Modules 1–7)
            </h2>
            <p className="text-[11px] text-[#EBF1F5]/70 font-sans mt-0.5">
              Start at Module 1 and step through all Terminator 3 &amp; CalGEM units
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#EBF1F5]/70 hover:text-white hover:bg-[#1D2731] transition-colors"
            title="Close Drawer (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 bg-[#1D2731] border-b border-[#526370]/40 space-y-2.5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#526370]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search modules, Terminator 3, BOPE..."
              className="w-full bg-[#243340] border border-[#526370]/50 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-[#526370] focus:outline-none focus:border-[#00B0DA]"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px] font-sans">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  audioSynth.playSwitchClick();
                  setSelectedCategory(cat.id);
                }}
                className={`px-2.5 py-1 rounded-md whitespace-nowrap transition-colors font-medium ${
                  selectedCategory === cat.id
                    ? 'bg-[#3B7EA1] text-white'
                    : 'bg-[#243340] text-[#EBF1F5]/70 hover:text-white hover:bg-[#2D3F4F]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {filteredModules.map((mod, index) => {
            const isActive = activeLesson.id === mod.defaultLessonId;
            return (
              <div
                key={`${mod.id}_${index}`}
                onClick={() => handleSelectModule(mod)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer group ${
                  isActive
                    ? 'bg-[#2D3F4F] border-[#00B0DA] ring-1 ring-[#00B0DA]/40 shadow-md'
                    : 'bg-[#243340] border-[#526370]/40 hover:border-[#3B7EA1] hover:bg-[#283847]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-[#1D2731] border border-[#526370]/40">
                      {getIcon(mod.iconName)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[#00B0DA] font-semibold">
                          {mod.regulation}
                        </span>
                        {isActive && (
                          <span className="flex items-center gap-1 font-mono text-[9px] text-[#779A3E] bg-[#779A3E]/10 px-1.5 py-0.5 rounded border border-[#779A3E]/30 font-semibold">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            Active Module
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif font-bold text-sm text-white group-hover:text-[#00B0DA] transition-colors leading-snug">
                        {mod.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-2 text-xs text-[#EBF1F5]/80 font-sans leading-relaxed">
                  {mod.description}
                </p>

                <div className="mt-2.5 pt-2 border-t border-[#526370]/30 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-[#EBF1F5]/60 font-mono">
                  {mod.competencies.map((comp, idx) => (
                    <React.Fragment key={idx}>
                      <span>{comp}</span>
                      {idx < mod.competencies.length - 1 && <span className="opacity-40">·</span>}
                    </React.Fragment>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between text-xs pt-2">
                  <span className="text-[10px] font-mono text-[#DDD5C7]/70">
                    Module {mod.moduleNumber} · {mod.category}
                  </span>
                  <button
                    className={`flex items-center gap-1 px-3 py-1 rounded-md text-[11px] font-medium ${
                      isActive
                        ? 'bg-[#00B0DA] text-slate-900 font-bold'
                        : 'bg-[#3B7EA1]/40 text-[#00B0DA] group-hover:bg-[#3B7EA1] group-hover:text-white'
                    }`}
                  >
                    <span>{isActive ? 'Current Module' : 'Open Module'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-3 bg-[#1D2731] border-t border-[#526370]/50 text-center text-[10px] text-[#DDD5C7]/70 font-mono">
          State of California · CalGEM Well Abandonment &amp; Field Curriculum
        </div>
      </aside>
    </>
  );
};
