import React from 'react';
import { POODLE_ACCESSORIES_CATALOG } from './General';
import { PoodleTiaraCard } from './Tiara';
import { PoodleCollarCard } from './Collar';

export * from './General';
export * from './Tiara';
export * from './Collar';

export const PoodleAccessoriesView: React.FC = () => (
  <div className="space-y-2">
    <div className="text-xs font-mono font-bold text-stone-300">ACCESSORIES MANIFEST</div>
    <PoodleTiaraCard />
    <PoodleCollarCard />
  </div>
);
