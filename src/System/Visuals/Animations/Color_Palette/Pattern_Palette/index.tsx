import React from 'react';
export * from './General';
import { PatternPaletteDisplay } from './General';

export interface PatternPaletteViewProps {
  patterns?: string[];
  activePattern?: string;
  onSelectPattern?: (pattern: string) => void;
}

const defaultPatterns = ['Pink/White Checker', 'Diamond Collar Stripe', 'Garden Brick Grid', 'Cobblestone Foyer'];

export const PatternPaletteControllerView: React.FC<PatternPaletteViewProps> = ({
  patterns = defaultPatterns,
  activePattern = defaultPatterns[0],
  onSelectPattern
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Pattern Palette Generator
      </div>
      <PatternPaletteDisplay
        patterns={patterns}
        activePattern={activePattern}
        onSelectPattern={onSelectPattern}
      />
    </div>
  );
};
