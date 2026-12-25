import React from 'react';
import { PoodleLandingHeader } from './Header';
import { PoodleLandingMain } from './Main';

export * from './General';
export * from './Header';
export * from './Main';

export interface PoodleRideLandingLayoutProps {
  onStartGame: () => void;
}

export const PoodleRideLandingLayout: React.FC<PoodleRideLandingLayoutProps> = ({ onStartGame }) => {
  return (
    <PoodleLandingMain>
      <PoodleLandingHeader />
      <button
        onClick={onStartGame}
        className="px-8 py-4 bg-pink-600 hover:bg-pink-500 text-white rounded-full font-bold text-xl transition-all shadow-lg hover:shadow-pink-500/20 active:scale-95"
      >
        ENTER FOYER
      </button>
    </PoodleLandingMain>
  );
};
