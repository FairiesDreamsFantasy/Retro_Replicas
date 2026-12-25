import React from 'react';
import { ARDEN_DENIS_KEYBOARD_LAYOUT, ArdenDenisKeyboardLayoutInfo } from './General';

export * from './General';

export const ArdenDenisLayoutCard: React.FC = () => {
  return (
    <div className="p-3 bg-stone-900/90 border border-sky-500/30 rounded-lg text-xs font-mono text-stone-300">
      <div className="text-sky-400 font-bold mb-1">ARDEN DENIS KEYBOARD LAYOUT (ASDW / WASD)</div>
      <div className="text-stone-400 text-[11px] mb-2">{ARDEN_DENIS_KEYBOARD_LAYOUT.description}</div>
      <div className="grid grid-cols-2 gap-1 text-[11px]">
        <div>Forward: <span className="text-white">W / ArrowUp</span></div>
        <div>Reverse: <span className="text-white">S / ArrowDown</span></div>
        <div>Turn Left: <span className="text-white">A / ArrowLeft</span></div>
        <div>Turn Right: <span className="text-white">D / ArrowRight</span></div>
        <div>Jump: <span className="text-white">Space</span></div>
        <div>Lean: <span className="text-white">L</span></div>
        <div>Collar: <span className="text-white">C</span></div>
        <div>Bark: <span className="text-white">O / B</span></div>
      </div>
    </div>
  );
};
