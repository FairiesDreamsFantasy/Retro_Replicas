import React from 'react';
import { renderRiderHands, RiderHandsInfo } from './General';

export * from './General';

export const RiderPOVOverlay: React.FC<{ isLeaning: boolean; isGraspingCollar: boolean }> = ({
  isLeaning,
  isGraspingCollar
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-end pb-20">
      {isLeaning && (
        <div className="text-white/60 text-sm font-medium mb-4 bg-black/30 px-3.5 py-1 rounded-full backdrop-blur-sm border border-white/10">
          Leaning forward towards the poodle&apos;s warm furry head...
        </div>
      )}
      {isGraspingCollar && (
        <div className="text-white/60 text-sm font-medium bg-black/30 px-3.5 py-1 rounded-full backdrop-blur-sm border border-white/10">
          Grasping the pink collar...
        </div>
      )}
    </div>
  );
};
