import React from 'react';
import { Compass, Volume2, HelpCircle, ShieldCheck } from 'lucide-react';
import { POODLE_MENU_BAR_INFO } from './General';

export * from './General';

export interface PoodleMenuBarProps {
  area?: string;
  direction?: string;
  isTTSEnabled?: boolean;
  onToggleTTS?: () => void;
  children?: React.ReactNode;
}

export const PoodleMenuBar: React.FC<PoodleMenuBarProps> = ({
  area = 'Foyer',
  direction = 'North',
  isTTSEnabled = true,
  onToggleTTS,
  children
}) => {
  return (
    <div className="sr-only" role="status" aria-live="polite">
      <span>Area: {area}, Facing: {direction}, TTS: {isTTSEnabled ? 'Enabled' : 'Disabled'}</span>
      {children}
    </div>
  );
};
