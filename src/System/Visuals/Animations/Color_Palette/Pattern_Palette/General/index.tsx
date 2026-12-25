import React from 'react';

export interface PatternPaletteGeneralProps {
  patterns: string[];
  activePattern: string;
  onSelectPattern?: (pattern: string) => void;
}

export const PatternPaletteDisplay: React.FC<PatternPaletteGeneralProps> = ({
  patterns,
  activePattern,
  onSelectPattern
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg space-y-2 text-xs">
      <div className="text-stone-400 font-mono">PATTERNS ({patterns.length}):</div>
      <div className="flex flex-wrap gap-1">
        {patterns.map(p => (
          <button
            key={p}
            onClick={() => onSelectPattern?.(p)}
            className={`px-2 py-0.5 rounded font-mono text-[10px] ${
              activePattern === p ? 'bg-pink-700 text-white font-bold' : 'bg-stone-800 text-stone-400'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
};
