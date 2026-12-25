import React from 'react';
import { GeminiAIView } from './Gemini';

export * from './General';
export * from './Gemini';

export const ExternalAISubsystemView: React.FC = () => {
  return (
    <div className="space-y-4">
      <GeminiAIView />
    </div>
  );
};
