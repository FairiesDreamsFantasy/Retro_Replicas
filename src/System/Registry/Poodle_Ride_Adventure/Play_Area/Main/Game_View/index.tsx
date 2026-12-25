import React, { RefObject } from 'react';
import { POODLE_GAME_VIEW_INFO } from './General';
import { GAME_WIDTH, GAME_HEIGHT } from '../../../../../../types';

export * from './General';

export interface PoodleGameViewProps {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  isPlaying: boolean;
  onStartGame?: () => void;
  children?: React.ReactNode;
}

export const PoodleGameView: React.FC<PoodleGameViewProps> = ({
  canvasRef,
  isPlaying,
  onStartGame,
  children
}) => {
  return (
    <div className="rounded-2xl overflow-hidden border-4 border-pink-900 bg-black aspect-[4/3] relative flex items-center justify-center shadow-2xl">
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        className="w-full h-full object-contain"
        role="img"
        aria-label="Poodle Ride Adventure Game View"
      />

      {!isPlaying && onStartGame && (
        <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center text-center p-8 z-40">
          <h2 className="text-5xl font-bold mb-4 text-pink-500 uppercase tracking-tighter">Poodle Ride</h2>
          <p className="text-stone-400 max-w-md mb-8 text-sm">
            Experience the elegance of riding a giant white poodle through Ghana and New Kinxton City.
          </p>
          <button
            onClick={onStartGame}
            className="px-8 py-4 bg-pink-600 hover:bg-pink-500 text-white rounded-full font-bold text-xl transition-all shadow-lg hover:shadow-pink-500/20 active:scale-95"
          >
            ENTER FOYER
          </button>
        </div>
      )}

      {children}
    </div>
  );
};
