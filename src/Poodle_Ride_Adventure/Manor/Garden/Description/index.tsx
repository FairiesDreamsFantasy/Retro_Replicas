import React from 'react';
import { GARDEN_DESCRIPTION } from './General';
import { GardenDimensionsCard } from './Dimensions';
export * from './General';
export * from './Dimensions';
export const GardenDescriptionView: React.FC = () => (
  <div className="space-y-3">
    <p className="text-sm text-stone-300 leading-relaxed font-sans">{GARDEN_DESCRIPTION.text}</p>
    <GardenDimensionsCard />
  </div>
);
