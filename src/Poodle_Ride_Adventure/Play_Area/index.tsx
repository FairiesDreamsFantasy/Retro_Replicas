/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useImperativeHandle, forwardRef, RefObject } from 'react';
import { ScreenReader } from '../Logic/ScreenReader';
import { GAME_WIDTH, GAME_HEIGHT } from '../../types';
import { GraphicalRenderer } from '../Engine';

export interface ScreenReaderRef {
  announce: (text: string) => void;
}

export const ScreenReaderManager = forwardRef<ScreenReaderRef>((_props, ref) => {
  const [text, setText] = useState('');
  useImperativeHandle(ref, () => ({
    announce: (newText: string) => setText(newText)
  }));
  return <ScreenReader text={text} />;
});

ScreenReaderManager.displayName = 'ScreenReaderManager';

interface PlayAreaProps {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  isPlaying: boolean;
  onStartGame: () => void;
}

export const PlayArea: React.FC<PlayAreaProps> = ({
  canvasRef,
  isPlaying,
  onStartGame
}) => {
  return (
    <main className="relative space-y-4">
      <div className="rounded-2xl overflow-hidden border-4 border-pink-900 bg-black aspect-[4/3] relative flex items-center justify-center shadow-[0_0_50px_rgba(219,39,119,0.2)]">
        <canvas 
          ref={canvasRef} 
          width={GAME_WIDTH} 
          height={GAME_HEIGHT} 
          className="w-full h-full object-contain z-10" 
          role="img"
          aria-label="Poodle Ride Adventure Game View"
        />
        
        {!isPlaying && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center text-center p-8 z-40">
            <h2 className="text-5xl font-bold mb-4 text-pink-500 uppercase tracking-tighter">Poodle Ride</h2>
            <p className="text-stone-400 max-w-md mb-8">
              Experience the elegance of riding a giant white poodle through Ghana and New Kinxton City.
            </p>
            <button 
              onClick={onStartGame}
              className="px-8 py-4 bg-pink-600 hover:bg-pink-500 text-white rounded-full font-bold text-xl transition-all shadow-[0_0_20px_rgba(219,39,119,0.5)]"
            >
              ENTER FOYER
            </button>
          </div>
        )}
      </div>

      {/* 64-Bit Graphical Renderer Engine Stabilizer Subsystem */}
      <div className="w-full h-48">
        <GraphicalRenderer 
          config={{ viewportWidth: GAME_WIDTH, viewportHeight: 180 }}
          onRenderTick={(ctx, width, height, timeMs) => {
            ctx.fillStyle = '#111827';
            ctx.font = '10px monospace';
            ctx.fillText(`GRAPHICAL RENDERER PIPELINE STABILIZED • 60HZ • t=${Math.floor(timeMs)}ms`, 16, 24);
          }}
        />
      </div>
    </main>
  );
};
