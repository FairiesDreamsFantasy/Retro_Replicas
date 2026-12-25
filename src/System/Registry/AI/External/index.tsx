import React from 'react';
import { GeminiAIRegistryCard } from './Gemini';

export * from './General';
export * from './Gemini';

export const ExternalAIRegistryView: React.FC = () => {
  return (
    <div className="space-y-4">
      <GeminiAIRegistryCard />
    </div>
  );
};
