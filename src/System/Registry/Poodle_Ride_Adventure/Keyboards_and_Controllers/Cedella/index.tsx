import React from 'react';
import { C湧DELLA_KEYBOARD_LAYOUT, CedellaKeyboardLayoutInfo } from './General';

export * from './General';

export const CedellaLayoutCard: React.FC = () => {
  return (
    <div className="p-3 bg-stone-900/90 border border-pink-500/30 rounded-lg text-xs font-mono text-stone-300">
      <div className="text-pink-400 font-bold mb-1">CÉDELLA KEYBOARD LAYOUT (ORIGINAL ARROW KEYS)</div>
      <div className="text-stone-400 text-[11px] mb-2">{C湧DELLA_KEYBOARD_LAYOUT.description}</div>
      <div className="grid grid-cols-2 gap-1 text-[11px]">
        <div>Forward: <span className="text-white">ArrowUp</span></div>
        <div>Reverse: <span className="text-white">ArrowDown</span></div>
        <div>Turn Left: <span className="text-white">ArrowLeft</span></div>
        <div>Turn Right: <span className="text-white">ArrowRight</span></div>
        <div>Bark: <span className="text-white">S</span></div>
        <div>Area Info: <span className="text-white">A (Double/Triple tap)</span></div>
        <div>Lean: <span className="text-white">L</span></div>
        <div>Collar: <span className="text-white">C</span></div>
        <div>Pet Poodle: <span className="text-white">P</span></div>
        <div>Jump: <span className="text-white">Space</span></div>
      </div>
    </div>
  );
};
