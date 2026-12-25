import React from 'react';
import { FOYER_SOUTH_DESCRIPTION } from './General';
import { Foyer_SouthDimensionsCard } from './Dimensions';
export * from './General';
export * from './Dimensions';
export const Foyer_SouthDescriptionView: React.FC = () => (
  <div className="space-y-3">
    <p className="text-sm text-stone-300 leading-relaxed font-sans">{FOYER_SOUTH_DESCRIPTION.text}</p>
    <Foyer_SouthDimensionsCard />
  </div>
);
