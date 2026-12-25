import React from 'react';

export interface AccessibilitySettingsProps {
  isScreenReaderActive: boolean;
  isHighContrast: boolean;
  isCaptionsEnabled: boolean;
  textSize: string;
  onToggleScreenReader?: () => void;
  onToggleHighContrast?: () => void;
  onToggleCaptions?: () => void;
}

export const AccessibilityControls: React.FC<AccessibilitySettingsProps> = ({
  isScreenReaderActive,
  isHighContrast,
  isCaptionsEnabled,
  textSize,
  onToggleScreenReader,
  onToggleHighContrast,
  onToggleCaptions
}) => {
  return (
    <div className="bg-stone-900 border border-white/10 p-3 rounded-xl space-y-2 text-xs">
      <div className="flex justify-between items-center">
        <span className="text-stone-300">Screen Reader Live:</span>
        <button
          onClick={onToggleScreenReader}
          className={`px-2 py-0.5 rounded font-mono text-[11px] ${
            isScreenReaderActive ? 'bg-emerald-600 text-white font-bold' : 'bg-stone-800 text-stone-400'
          }`}
        >
          {isScreenReaderActive ? 'ACTIVE' : 'STANDBY'}
        </button>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-stone-300">High Contrast:</span>
        <button
          onClick={onToggleHighContrast}
          className={`px-2 py-0.5 rounded font-mono text-[11px] ${
            isHighContrast ? 'bg-pink-600 text-white font-bold' : 'bg-stone-800 text-stone-400'
          }`}
        >
          {isHighContrast ? 'ON' : 'OFF'}
        </button>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-stone-300">Text Size:</span>
        <span className="font-mono text-emerald-400">{textSize}</span>
      </div>
    </div>
  );
};
