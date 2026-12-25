import React from 'react';
import { EXTERIOR_DESCRIPTION } from './General';
import { ExteriorDimensionsCard } from './Dimensions';
export * from './General';
export * from './Dimensions';
export const ExteriorDescriptionView: React.FC = () => (
  <div className="space-y-3">
    <p className="text-sm text-stone-300 leading-relaxed font-sans">{EXTERIOR_DESCRIPTION.text}</p>
    <ExteriorDimensionsCard />
  </div>
);
