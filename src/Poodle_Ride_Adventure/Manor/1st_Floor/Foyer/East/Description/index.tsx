import React from 'react';
import { FOYER_EAST_DESCRIPTION } from './General';
import { Foyer_EastDimensionsCard } from './Dimensions';
export * from './General';
export * from './Dimensions';
export const Foyer_EastDescriptionView: React.FC = () => (
  <div className="space-y-3">
    <p className="text-sm text-stone-300 leading-relaxed font-sans">{FOYER_EAST_DESCRIPTION.text}</p>
    <Foyer_EastDimensionsCard />
  </div>
);
