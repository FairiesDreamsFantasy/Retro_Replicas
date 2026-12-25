import React from 'react';
import { FOYER_WEST_DESCRIPTION } from './General';
import { Foyer_WestDimensionsCard } from './Dimensions';
export * from './General';
export * from './Dimensions';
export const Foyer_WestDescriptionView: React.FC = () => (
  <div className="space-y-3">
    <p className="text-sm text-stone-300 leading-relaxed font-sans">{FOYER_WEST_DESCRIPTION.text}</p>
    <Foyer_WestDimensionsCard />
  </div>
);
