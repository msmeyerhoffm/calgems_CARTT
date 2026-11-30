import React from 'react';
import { useLesson } from '../context/LessonContext';
import { BOPComponentType } from '../types/cartt';
import { Plus, Trash2, ArrowUp, ArrowDown, Layers, Box, Settings2 } from 'lucide-react';
import { motion } from 'motion/react';

const COMPONENT_OPTIONS: { type: BOPComponentType; label: string; icon: any }[] = [
  { type: 'casing_head', label: 'Casing Head', icon: Box },
  { type: 'drilling_spool', label: 'Drilling Spool', icon: Settings2 },
  { type: 'pipe_ram', label: 'Pipe Ram', icon: Layers },
  { type: 'blind_ram', label: 'Blind Ram', icon: Layers },
  { type: 'shear_ram', label: 'Shear Ram', icon: Layers },
  { type: 'vbr_ram', label: 'Variable Bore Ram', icon: Layers },
  { type: 'annular', label: 'Annular Preventer', icon: Layers },
  { type: 'double_ram', label: 'Double Ram', icon: Layers },
  { type: 'adapter_flange', label: 'Adapter Flange', icon: Box },
];

export const ModularStackerPanel: React.FC = () => {
  const { 
    bopeState, 
    addComponent, 
    removeComponent, 
    clearStack, 
    toggleModularMode,
    moveComponent
  } = useLesson();

  if (!bopeState.isModularMode) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <Layers size={48} className="text-calgem-blue mb-4 opacity-50" />
        <h3 className="text-xl font-serif text-calgem-mist mb-2">Modular BOPE Stacker</h3>
        <p className="text-sm text-calgem-mist/60 max-w-md mb-6">
          Switch to Modular Mode to build a custom Blowout Preventer stack component-by-component.
        </p>
        <button
          onClick={() => toggleModularMode(true)}
          className="px-6 py-2 bg-calgem-blue text-white rounded font-sans hover:bg-calgem-blue/80 transition-colors"
        >
          Enable Modular Stacker
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-calgem-dark/50 overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-calgem-steel/20">
        <div className="flex items-center gap-2">
          <Layers className="text-calgem-blue" size={20} />
          <h3 className="font-serif text-lg text-calgem-mist">Modular Stack Builder</h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={clearStack}
            className="text-xs px-3 py-1 bg-calgem-red/20 text-calgem-red border border-calgem-red/30 rounded hover:bg-calgem-red/30 transition-colors"
          >
            Clear All
          </button>
          <button
            onClick={() => toggleModularMode(false)}
            className="text-xs px-3 py-1 bg-calgem-steel/20 text-calgem-mist border border-calgem-steel/30 rounded hover:bg-calgem-steel/30 transition-colors"
          >
            Exit Modular Mode
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Component Library */}
        <div className="w-1/3 border-r border-calgem-steel/20 p-4 overflow-y-auto bg-calgem-surface/30">
          <h4 className="text-xs font-mono uppercase tracking-wider text-calgem-mist/40 mb-3">Library</h4>
          <div className="grid grid-cols-1 gap-2">
            {COMPONENT_OPTIONS.map((opt) => (
              <button
                key={opt.type}
                onClick={() => addComponent(opt.type)}
                className="flex items-center gap-3 p-3 bg-calgem-surface hover:bg-calgem-surface-hover border border-calgem-steel/10 rounded text-left transition-all group"
              >
                <div className="p-2 bg-calgem-dark rounded text-calgem-blue group-hover:text-calgem-cyan">
                  <opt.icon size={16} />
                </div>
                <span className="text-sm font-sans text-calgem-mist">{opt.label}</span>
                <Plus size={14} className="ml-auto text-calgem-mist/20 group-hover:text-calgem-blue" />
              </button>
            ))}
          </div>
        </div>

        {/* Active Stack */}
        <div className="flex-1 p-4 overflow-y-auto bg-calgem-dark/20">
          <h4 className="text-xs font-mono uppercase tracking-wider text-calgem-mist/40 mb-3">Current Stack (Bottom to Top)</h4>
          <div className="flex flex-col-reverse gap-2">
            {bopeState.components.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-calgem-steel/10 rounded">
                <p className="text-sm text-calgem-mist/30">No components added</p>
              </div>
            ) : (
              bopeState.components.map((comp, idx) => (
                <motion.div
                  key={comp.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-4 p-3 bg-calgem-surface border border-calgem-blue/20 rounded shadow-lg"
                >
                  <div className="flex flex-col gap-1">
                    <button 
                      onClick={() => moveComponent(comp.id, 'up')}
                      disabled={idx === bopeState.components.length - 1}
                      className="p-1 text-calgem-mist/30 hover:text-calgem-blue disabled:opacity-10"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button 
                      onClick={() => moveComponent(comp.id, 'down')}
                      disabled={idx === 0}
                      className="p-1 text-calgem-mist/30 hover:text-calgem-blue disabled:opacity-10"
                    >
                      <ArrowDown size={14} />
                    </button>
                  </div>
                  
                  <div className="w-10 h-10 bg-calgem-blue/10 rounded flex items-center justify-center text-calgem-blue">
                    <Layers size={20} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="text-sm font-serif text-calgem-mist">{comp.label}</div>
                    <div className="text-[10px] font-mono text-calgem-mist/40 uppercase">
                      {comp.sizeInches}" • {comp.pressureRatingPsi} PSI • {comp.heightFt} FT
                    </div>
                  </div>

                  <button
                    onClick={() => removeComponent(comp.id)}
                    className="p-2 text-calgem-mist/20 hover:text-calgem-red transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
