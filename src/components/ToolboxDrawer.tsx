/**
 * ToolboxDrawer.tsx
 * Pluggable Tool & Feature Extension Architecture
 * Allows attaching new testing instruments to the AR/VR equipment.
 */

import React, { useState } from 'react';
import { useLesson } from '../context/LessonContext';
import { ToolExtension } from '../types/cartt';
import { Wrench, Radio, Gauge, Activity, Check, Plus, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ToolboxDrawer: React.FC<Props> = ({ isOpen, onClose }) => {
  const { tools, toggleEquipTool } = useLesson();
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newTool, setNewTool] = useState<Partial<ToolExtension>>({
    name: '',
    category: 'measurement',
    description: '',
    readingLabel: 'Sensor Reading',
    currentValue: '100',
    unit: 'psi',
    targetTolerance: 'Standard API tolerance'
  });

  if (!isOpen) return null;

  const getIcon = (cat: string) => {
    switch (cat) {
      case 'measurement':
        return <Radio className="w-4 h-4 text-[#00B0DA]" />;
      case 'diagnostics':
        return <Gauge className="w-4 h-4 text-[#FDB515]" />;
      case 'safety':
        return <Activity className="w-4 h-4 text-[#ED4E33]" />;
      default:
        return <Wrench className="w-4 h-4 text-[#779A3E]" />;
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-96 bg-[#243340] border-l border-[#3B7EA1] shadow-2xl flex flex-col overflow-hidden text-[#EBF1F5] select-text">
      {/* Header */}
      <div className="p-4 bg-[#1D2731] border-b border-[#526370]/50 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Wrench className="w-5 h-5 text-[#FDB515]" />
          <div>
            <h3 className="font-serif font-bold text-sm text-white">Equipment Toolbox &amp; Add-ons</h3>
            <span className="text-[10px] text-[#DDD5C7] font-mono">Dynamic Tool Extension Registry</span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-[#EBF1F5]/70 hover:text-white p-1 rounded hover:bg-[#243340]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tools List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
        <div className="flex items-center justify-between pb-1">
          <span className="text-[10px] font-mono text-[#DDD5C7]">AVAILABLE INSTRUMENTS:</span>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1 text-[11px] text-[#00B0DA] hover:underline"
          >
            <Plus className="w-3 h-3" />
            <span>Add New Tool</span>
          </button>
        </div>

        {tools.map((tool) => (
          <div
            key={tool.id}
            className={`p-3 rounded-xl border transition-all ${
              tool.isEquipped
                ? 'border-[#00B0DA] bg-[#00B0DA]/10 ring-1 ring-[#00B0DA]'
                : 'border-[#526370]/40 bg-[#1D2731]'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <div className="flex items-center gap-2">
                {getIcon(tool.category)}
                <h4 className="font-semibold text-xs text-white leading-tight">{tool.name}</h4>
              </div>
              <button
                onClick={() => toggleEquipTool(tool.id)}
                className={`px-2.5 py-1 rounded text-[10px] font-bold transition-colors ${
                  tool.isEquipped
                    ? 'bg-[#00B0DA] text-slate-900'
                    : 'bg-[#243340] text-[#EBF1F5] hover:bg-[#3B7EA1]'
                }`}
              >
                {tool.isEquipped ? 'EQUIPPED' : 'EQUIP'}
              </button>
            </div>

            <p className="text-[11px] text-[#DDD5C7] mb-2 leading-relaxed">{tool.description}</p>

            <div className="grid grid-cols-2 gap-2 bg-[#243340] p-2 rounded-lg font-mono text-[10px]">
              <div>
                <span className="text-[#DDD5C7]/70 block">{tool.readingLabel}:</span>
                <span className="text-white font-bold text-xs">
                  {tool.currentValue} {tool.unit}
                </span>
              </div>
              <div>
                <span className="text-[#DDD5C7]/70 block">Target Spec:</span>
                <span className="text-[#779A3E] truncate block">{tool.targetTolerance}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Tool Dialog */}
      {showAddModal && (
        <div className="p-4 bg-[#1D2731] border-t border-[#526370]/50 space-y-2 text-xs">
          <h4 className="font-serif font-bold text-xs text-[#FDB515]">Register New Equipment Sensor</h4>
          <input
            type="text"
            placeholder="Instrument Name"
            value={newTool.name}
            onChange={(e) => setNewTool({ ...newTool, name: e.target.value })}
            className="w-full bg-[#243340] border border-[#526370]/50 rounded px-2.5 py-1 text-white text-[11px]"
          />
          <input
            type="text"
            placeholder="Description & Purpose"
            value={newTool.description}
            onChange={(e) => setNewTool({ ...newTool, description: e.target.value })}
            className="w-full bg-[#243340] border border-[#526370]/50 rounded px-2.5 py-1 text-white text-[11px]"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Reading Value"
              value={newTool.currentValue}
              onChange={(e) => setNewTool({ ...newTool, currentValue: e.target.value })}
              className="bg-[#243340] border border-[#526370]/50 rounded px-2 py-1 text-white text-[11px]"
            />
            <input
              type="text"
              placeholder="Unit (e.g. psi, ppm)"
              value={newTool.unit}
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
              onClick={() => {
                if (newTool.name) {
                  // Add tool
                  setShowAddModal(false);
                }
              }}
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
