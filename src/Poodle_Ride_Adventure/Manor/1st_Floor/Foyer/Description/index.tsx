import React from 'react';
import { FOYER_DESCRIPTION } from './General';
import { FoyerDimensionsCard } from './Dimensions';
export * from './General';
export * from './Dimensions';
export const FoyerDescriptionView: React.FC = () => (
  <div className="space-y-3">
    <p className="text-sm text-stone-300 leading-relaxed font-sans">{FOYER_DESCRIPTION.text}</p>
    <FoyerDimensionsCard />
  </div>
);
