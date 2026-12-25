import React from 'react';
import { KEYBOARD_CONTROLLERS_MANIFEST } from './General';
import { CedellaLayoutCard } from './Cedella';
import { ArdenDenisLayoutCard } from './Arden_Denis';
import { PoodleKeyboardOverview } from './Keyboard';

export * from './General';
export * from './Cedella';
export * from './Arden_Denis';
export * from './Keyboard';

export const KeyboardsAndControllersView: React.FC<{ activeLayout?: 'Cedella' | 'Arden_Denis' }> = ({ activeLayout = 'Cedella' }) => {
  return (
    <div className="space-y-4 p-4 bg-stone-900/95 border border-white/10 rounded-xl text-xs font-mono">
      <div className="flex justify-between items-center border-b border-white/10 pb-2">
        <span className="text-pink-400 font-bold text-sm">KEYBOARDS & CONTROLLERS SUBSYSTEM</span>
        <span className="text-[10px] px-2 py-0.5 rounded bg-pink-500/20 text-pink-300">
          Active: {activeLayout === 'Cedella' ? 'Cédella (Original Arrow Keys)' : 'Arden Denis (ASDW)'}
        </span>
      </div>
      <PoodleKeyboardOverview activeLayout={activeLayout} />
    </div>
  );
};
