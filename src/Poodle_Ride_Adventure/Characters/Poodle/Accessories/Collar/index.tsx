import React from 'react';
import { POODLE_COLLAR_INFO, renderPoodleCollar } from './General';

export * from './General';

export const PoodleCollarCard: React.FC = () => (
  <div className="text-xs font-mono text-pink-300">Collar: {POODLE_COLLAR_INFO.baseColor} with {POODLE_COLLAR_INFO.diamondCount} diamonds</div>
);
