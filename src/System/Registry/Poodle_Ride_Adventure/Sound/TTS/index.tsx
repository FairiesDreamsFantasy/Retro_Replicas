import React from 'react';
export * from './General';

export interface TTSEngineControllerProps {
  currentEngine: string;
  isTTSEnabled: boolean;
  onAnnounce: (text: string) => void;
}

export const TTSEngineController: React.FC<TTSEngineControllerProps> = ({
  currentEngine,
  isTTSEnabled,
  onAnnounce
}) => {
  return (
    <div className="sr-only" aria-live="polite" aria-atomic="true">
      {isTTSEnabled && `TTS Engine Active: ${currentEngine}`}
    </div>
  );
};
