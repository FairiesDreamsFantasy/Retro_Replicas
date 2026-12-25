import React from 'react';
import { KEYBOARD_LAYOUTS, KeyboardLayoutType, POODLE_KEYBOARD_BINDINGS } from './General';
import { CedellaLayoutCard } from '../Cedella';
import { ArdenDenisLayoutCard } from '../Arden_Denis';

export * from './General';
export * from '../Cedella';
export * from '../Arden_Denis';

export const PoodleKeyboardOverview: React.FC<{ activeLayout?: KeyboardLayoutType }> = ({ activeLayout = 'Cedella' }) => {
  return (
    <div className="space-y-4">
      {activeLayout === 'Cedella' ? <CedellaLayoutCard /> : <ArdenDenisLayoutCard />}
    </div>
  );
};
