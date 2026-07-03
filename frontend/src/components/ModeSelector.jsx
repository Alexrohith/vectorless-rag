import React from 'react';
import { Zap, Brain, Minimize2, Maximize } from 'lucide-react';

export default function ModeSelector() {
  const modes = [
    { id: 'fast', label: 'Fast', icon: Zap, active: false },
    { id: 'deep', label: 'Deep search', icon: Brain, active: true },
    { id: 'in-depth', label: 'In-depth', icon: Minimize2, active: false },
    { id: 'holistic', label: 'Holistic', icon: Maximize, active: false },
  ];

  return (
    <div className="flex items-center justify-center gap-3 flex-wrap mt-4">
      {modes.map((mode) => (
        <button
          key={mode.id}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium glass-pill ${
            mode.active ? 'active border-purple-400/50 text-white' : 'text-white/70'
          }`}
        >
          <mode.icon className={`w-4 h-4 ${mode.active ? 'text-purple-400' : 'text-white/50'}`} />
          {mode.label}
        </button>
      ))}
    </div>
  );
}
