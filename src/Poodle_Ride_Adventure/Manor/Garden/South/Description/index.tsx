import React from 'react';
import { GARDEN_SOUTH_DESCRIPTION } from './General';
import { Garden_SouthDimensionsCard } from './Dimensions';
export * from './General';
export * from './Dimensions';
export const Garden_SouthDescriptionView: React.FC = () => (
  <div className="space-y-3">
    <p className="text-sm text-stone-300 leading-relaxed font-sans">{GARDEN_SOUTH_DESCRIPTION.text}</p>
    <Garden_SouthDimensionsCard />
  </div>
);
