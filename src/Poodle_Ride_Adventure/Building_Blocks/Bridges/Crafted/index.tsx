import React from 'react';

export const CraftedBridge: React.FC = () => {
  return (
    <div className="crafted-bridge w-full h-12 bg-amber-900 border-y-4 border-amber-950 shadow-2xl relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
    </div>
  );
};

export default CraftedBridge;
