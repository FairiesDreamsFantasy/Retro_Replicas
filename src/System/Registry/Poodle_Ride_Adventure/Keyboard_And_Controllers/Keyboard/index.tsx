import React from 'react';
import { POODLE_KEYBOARD_BINDINGS, PoodleKeyboardBindingInfo } from './General';

export * from './General';

export const PoodleKeyboardControlsCard: React.FC = () => {
  return (
    <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
      <div className="text-pink-400 font-bold mb-1">KEYBOARD MAPPINGS</div>
      <div className="grid grid-cols-2 gap-1 text-[11px]">
        <div>Forward: <span className="text-white">W / ArrowUp</span></div>
        <div>Turn Left: <span className="text-white">A / ArrowLeft</span></div>
        <div>Turn Right: <span className="text-white">D / ArrowRight</span></div>
        <div>Lean: <span className="text-white">S / ArrowDown</span></div>
        <div>Grasp Collar: <span className="text-white">Space</span></div>
        <div>TTS Toggle: <span className="text-white">T</span></div>
      </div>
    </div>
  );
};
