import React from 'react';
import { POODLE_CONTROLLERS_OVERVIEW } from './General';
import { PoodleKeyboardControlsCard } from './Keyboard';

export * from './General';
export * from './Keyboard';

export const PoodleControllersView: React.FC = () => {
  return (
    <div className="space-y-3">
      <div className="text-xs font-mono text-stone-400">{POODLE_CONTROLLERS_OVERVIEW.description}</div>
      <PoodleKeyboardControlsCard />
    </div>
  );
};
