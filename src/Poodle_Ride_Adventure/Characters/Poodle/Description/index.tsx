import React from 'react';
import { POODLE_DESCRIPTION_INFO } from './General';
import { PoodleDimensionsCard } from './Dimensions';

export * from './General';
export * from './Dimensions';

export const PoodleDescriptionView: React.FC = () => {
  return (
    <div className="space-y-3">
      <p className="text-sm text-stone-300 leading-relaxed font-sans">{POODLE_DESCRIPTION_INFO.text}</p>
      <PoodleDimensionsCard />
    </div>
  );
};
