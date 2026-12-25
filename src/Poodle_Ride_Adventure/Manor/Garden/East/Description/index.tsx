import React from 'react';
import { GARDEN_EAST_DESCRIPTION } from './General';
import { Garden_EastDimensionsCard } from './Dimensions';
export * from './General';
export * from './Dimensions';
export const Garden_EastDescriptionView: React.FC = () => (
  <div className="space-y-3">
    <p className="text-sm text-stone-300 leading-relaxed font-sans">{GARDEN_EAST_DESCRIPTION.text}</p>
    <Garden_EastDimensionsCard />
  </div>
);
