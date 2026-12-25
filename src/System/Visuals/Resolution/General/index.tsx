import React from 'react';

export type ResolutionMode = 'low' | 'medium' | 'high';

export interface ResolutionOverviewProps {
  currentMode: ResolutionMode;
  onSelectMode?: (mode: ResolutionMode) => void;
}

export const ResolutionModeSelector: React.FC<ResolutionOverviewProps> = ({
  currentMode,
  onSelectMode
}) => {
  const modes: ResolutionMode[] = ['low', 'medium', 'high'];

  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-xl flex items-center justify-between text-xs">
      <span className="text-stone-400 font-mono">RESOLUTION PROFILE:</span>
      <div className="flex gap-2">
        {modes.map(m => (
          <button
            key={m}
            onClick={() => onSelectMode?.(m)}
            className={`px-3 py-1 rounded font-mono uppercase text-[10px] font-bold transition-all ${
              currentMode === m ? 'bg-pink-700 text-white' : 'bg-stone-800 text-stone-400'
            }`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
};
