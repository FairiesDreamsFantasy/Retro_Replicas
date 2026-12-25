import React from 'react';
import { GARDEN_NORTH_DESCRIPTION } from './General';
import { Garden_NorthDimensionsCard } from './Dimensions';
export * from './General';
export * from './Dimensions';
export const Garden_NorthDescriptionView: React.FC = () => (
  <div className="space-y-3">
    <p className="text-sm text-stone-300 leading-relaxed font-sans">{GARDEN_NORTH_DESCRIPTION.text}</p>
    <Garden_NorthDimensionsCard />
  </div>
);
