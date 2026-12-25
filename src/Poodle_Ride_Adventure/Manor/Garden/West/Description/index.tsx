import React from 'react';
import { GARDEN_WEST_DESCRIPTION } from './General';
import { Garden_WestDimensionsCard } from './Dimensions';
export * from './General';
export * from './Dimensions';
export const Garden_WestDescriptionView: React.FC = () => (
  <div className="space-y-3">
    <p className="text-sm text-stone-300 leading-relaxed font-sans">{GARDEN_WEST_DESCRIPTION.text}</p>
    <Garden_WestDimensionsCard />
  </div>
);
