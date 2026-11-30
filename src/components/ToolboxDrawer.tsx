/**
 * ToolboxDrawer.tsx
 * Pluggable Tool & Feature Extension Architecture with Photorealistic Equipment Photography.
 * Allows attaching real field inspection & P&A instruments to the AR/VR workspace.
 */

import React, { useState } from 'react';
import { useLesson } from '../context/LessonContext';
import { ToolExtension } from '../types/cartt';
import { WELL_ABD_IMAGES } from '../data/wellAbandonmentData';
import { audioSynth } from '../utils/audioSynth';
import { Wrench, Plus, X, CheckCircle2 } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

function getToolPhoto(tool: ToolExtension): string {
  const id = tool.id.toLowerCase();
  const name = tool.name.toLowerCase();
  if (id.includes('perf') || name.includes('perforat')) return WELL_ABD_IMAGES.perfRetainer;
  if (id.includes('cutter') || name.includes('cutter')) return WELL_ABD_IMAGES.casingCutter;
  if (id.includes('overshot') || name.includes('overshot')) return WELL_ABD_IMAGES.bowenOvershot;
  if (id.includes('magnet') || id.includes('fish') || name.includes('magnet') || name.includes('fish')) {
    return WELL_ABD_IMAGES.fishingMagnet;
  }
  if (id.includes('retainer') || name.includes('retainer') || name.includes('bridge')) {
    return WELL_ABD_IMAGES.castIronRetainer;
  }
  if (id.includes('bailer') || name.includes('bailer')) return WELL_ABD_IMAGES.dumpBailer;
  if (id.includes('wireline') || name.includes('wireline')) return WELL_ABD_IMAGES.wirelineTruck;
  return WELL_ABD_IMAGES.gaugesBench;
}

export const ToolboxDrawer: React.FC<Props> = ({ isOpen, onClose }) => {
  const { tools, toggleEquipTool, addCustomTool } = useLesson();
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newTool, setNewTool] = useState<Partial<ToolExtension>>({
    name: '',
    category: 'measurement',
    description: '',
    readingLabel: 'Sensor Reading',
    currentValue: '100',
    unit: 'psi',
    targetTolerance: 'Standard CalGEM / API tolerance'
  });

  if (!isOpen) return null;

  const handleSaveTool = () => {
    if (!newTool.name || !newTool.name.trim()) return;
    audioSynth.playSuccessChime();
    addCustomTool({
      id: `tool_custom_${Date.now()}`,
      name: newTool.name.trim(),
      category: newTool.category || 'measurement',
      icon: 'Wrench',
      description: newTool.description?.trim() || 'Custom field inspection instrument.',
      readingLabel: newTool.readingLabel || 'Reading',
      currentValue: newTool.currentValue || '0',
      unit: newTool.unit || 'psi',
      calibrated: true,
      isEquipped: true,
      targetTolerance: newTool.targetTolerance || 'CalGEM Witness Spec'
    });
    setNewTool({
      name: '',
      category: 'measurement',
      description: '',
      readingLabel: 'Sensor Reading',
      currentValue: '100',
      unit: 'psi',
      targetTolerance: 'Standard CalGEM / API tolerance'
    });
    setShowAddModal(false);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-96 max-w-[92vw] bg-[#243340] border-l border-[#3B7EA1] shadow-2xl flex flex-col overflow-hidden text-[#EBF1F5] select-text">
      {/* Header */}
      <div className="p-4 bg-[#1D2731] border-b border-[#526370]/50 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Wrench className="w-5 h-5 text-[#FDB515]" />
          <div>
            <h3 className="font-serif font-bold text-sm text-white">Photorealistic Field Toolbox</h3>
            <span className="text-[10px] text-[#DDD5C7] font-mono">
              Real CalGEM Inspection &amp; P&amp;A Instruments
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-[#EBF1F5]/70 hover:text-white p-1 rounded hover:bg-[#243340]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tools List with Real Studio/Field Photography */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
        <div className="flex items-center justify-between pb-1">
          <span className="text-[10px] font-mono text-[#DDD5C7]">
            AVAILABLE INSTRUMENTS ({tools.length}):
          </span>
          <button
            onClick={() => setShowAddModal((v) => !v)}
            className="flex items-center gap-1 text-[11px] text-[#00B0DA] hover:underline font-semibold"
          >
            <Plus className="w-3 h-3" />
            <span>Add New Tool</span>
          </button>
        </div>

        {tools.map((tool) => (
          <div
            key={tool.id}
            className={`rounded-xl border overflow-hidden transition-all ${
              tool.isEquipped
                ? 'border-[#00B0DA] bg-[#00B0DA]/10 ring-1 ring-[#00B0DA]'
                : 'border-[#526370]/40 bg-[#1D2731]'
            }`}
          >
            {/* Photorealistic Equipment Thumbnail */}
            <div className="relative h-28 bg-[#121920] overflow-hidden">
              <img
                src={getToolPhoto(tool)}
                alt={tool.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D2731] via-transparent to-transparent" />
              <button
                onClick={() => toggleEquipTool(tool.id)}
                className={`absolute top-2 right-2 px-2.5 py-1 rounded-lg text-[10px] font-bold shadow-md flex items-center gap-1 transition-colors ${
                  tool.isEquipped
                    ? 'bg-[#00B0DA] text-slate-900'
                    : 'bg-[#1D2731]/90 text-[#EBF1F5] border border-[#526370]/60 hover:bg-[#3B7EA1]'
                }`}
              >
                {tool.isEquipped && <CheckCircle2 className="w-3 h-3" />}
                <span>{tool.isEquipped ? 'EQUIPPED' : 'EQUIP TOOL'}</span>
              </button>
            </div>

            <div className="p-3">
              <h4 className="font-serif font-bold text-xs text-white leading-tight mb-1">
                {tool.name}
              </h4>
              <p className="text-[11px] text-[#DDD5C7] mb-2 leading-relaxed">{tool.description}</p>

              <div className="grid grid-cols-2 gap-2 bg-[#243340] p-2 rounded-lg font-mono text-[10px]">
                <div>
                  <span className="text-[#DDD5C7]/70 block">{tool.readingLabel}:</span>
                  <span className="text-white font-bold text-xs tabular-nums">
                    {tool.currentValue} {tool.unit}
                  </span>
                </div>
                <div>
                  <span className="text-[#DDD5C7]/70 block">Target Spec:</span>
                  <span className="text-[#779A3E] block">{tool.targetTolerance}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Tool Dialog */}
      {showAddModal && (
        <div className="p-4 bg-[#1D2731] border-t border-[#526370]/50 space-y-2 text-xs">
          <h4 className="font-serif font-bold text-xs text-[#FDB515]">
            Register New Equipment Sensor
          </h4>
          <input
            type="text"
            placeholder="Instrument Name"
            value={newTool.name || ''}
            onChange={(e) => setNewTool({ ...newTool, name: e.target.value })}
            className="w-full bg-[#243340] border border-[#526370]/50 rounded px-2.5 py-1.5 text-white text-[11px]"
          />
          <input
            type="text"
            placeholder="Description & Purpose"
            value={newTool.description || ''}
            onChange={(e) => setNewTool({ ...newTool, description: e.target.value })}
            className="w-full bg-[#243340] border border-[#526370]/50 rounded px-2.5 py-1.5 text-white text-[11px]"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Reading Value"
              value={newTool.currentValue || ''}
              onChange={(e) => setNewTool({ ...newTool, currentValue: e.target.value })}
              className="bg-[#243340] border border-[#526370]/50 rounded px-2 py-1 text-white text-[11px]"
            />
            <input
              type="text"
              placeholder="Unit (e.g. psi, ppm)"
              value={newTool.unit || ''}
              onChange={(e) => setNewTool({ ...newTool, unit: e.target.value })}
              className="bg-[#243340] border border-[#526370]/50 rounded px-2 py-1 text-white text-[11px]"
            />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              onClick={() => setShowAddModal(false)}
              className="px-2.5 py-1 text-[11px] text-[#DDD5C7] hover:underline"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveTool}
              className="px-3 py-1 bg-[#3B7EA1] hover:bg-[#00B0DA] text-white font-bold text-[11px] rounded"
            >
              Save Tool
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
