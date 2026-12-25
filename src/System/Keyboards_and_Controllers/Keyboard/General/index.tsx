import React from 'react';

export interface KeyboardLayoutProps {
  activeKeys: string[];
  onKeyPress?: (key: string) => void;
}

export const KeyboardMatrixDisplay: React.FC<KeyboardLayoutProps> = ({
  activeKeys,
  onKeyPress
}) => {
  const primaryKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyP', 'KeyI', 'KeyL', 'KeyS', 'KeyC', 'KeyH'];

  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-xl space-y-2 text-xs">
      <div className="text-stone-400 font-mono">ACTIVE INPUT MATRIX:</div>
      <div className="flex flex-wrap gap-1">
        {primaryKeys.map(k => {
          const isActive = activeKeys.includes(k);
          return (
            <button
              key={k}
              onClick={() => onKeyPress?.(k)}
              className={`px-2 py-1 rounded font-mono text-[10px] transition-colors ${
                isActive ? 'bg-pink-600 text-white font-bold' : 'bg-stone-800 text-stone-400'
              }`}
            >
              {k.replace('Key', '').replace('Arrow', '↑ ')}
            </button>
          );
        })}
      </div>
    </div>
  );
};
