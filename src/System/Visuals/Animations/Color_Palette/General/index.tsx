import React from 'react';

export interface ColorPaletteGeneralProps {
  paletteName: string;
  colors: string[];
}

export const ColorPaletteGeneralDisplay: React.FC<ColorPaletteGeneralProps> = ({
  paletteName,
  colors
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg space-y-2 text-xs">
      <div className="flex justify-between font-mono text-stone-400">
        <span>PALETTE: <strong className="text-white">{paletteName}</strong></span>
        <span>{colors.length} SWATCHES</span>
      </div>
      <div className="flex gap-1.5 overflow-x-auto py-1">
        {colors.map((c, i) => (
          <div
            key={i}
            className="w-6 h-6 rounded border border-white/10 shrink-0"
            style={{ backgroundColor: c }}
            title={c}
          />
        ))}
      </div>
    </div>
  );
};
