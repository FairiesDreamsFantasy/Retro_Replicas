import React from 'react';
import { FOYER_NORTH_DESCRIPTION } from './General';
import { Foyer_NorthDimensionsCard } from './Dimensions';
export * from './General';
export * from './Dimensions';
export const Foyer_NorthDescriptionView: React.FC = () => (
  <div className="space-y-3">
    <p className="text-sm text-stone-300 leading-relaxed font-sans">{FOYER_NORTH_DESCRIPTION.text}</p>
    <Foyer_NorthDimensionsCard />
  </div>
);
