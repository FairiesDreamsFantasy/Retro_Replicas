import React from 'react';

export const WoodBlock: React.FC = () => {
  return (
    <div className="wood-block w-full h-full bg-amber-800 border-2 border-amber-950 shadow-inner overflow-hidden">
      <div className="w-full h-0.5 bg-amber-900/30 my-1" />
      <div className="w-full h-0.5 bg-amber-900/30 my-1" />
    </div>
  );
};

export default WoodBlock;
