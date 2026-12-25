import React from 'react';

export const CraftedWalkway: React.FC = () => {
  return (
    <div className="crafted-walkway w-full h-8 bg-amber-200 border-x-4 border-amber-800 flex items-center justify-between px-4 shadow-inner">
      <div className="w-6 h-full bg-amber-800/20 rounded-sm" />
      <div className="w-6 h-full bg-amber-800/20 rounded-sm" />
      <div className="w-6 h-full bg-amber-800/20 rounded-sm" />
    </div>
  );
};

export default CraftedWalkway;
