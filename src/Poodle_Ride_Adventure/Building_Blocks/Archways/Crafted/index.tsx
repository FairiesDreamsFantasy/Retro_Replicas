import React from 'react';

export const CraftedArchway: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <div className="crafted-archway relative w-64 h-64 border-t-8 border-x-8 border-amber-800 rounded-t-full flex items-end justify-center overflow-hidden shadow-2xl">
      <div className="absolute inset-0 bg-amber-900/5 pointer-events-none" />
      {children}
    </div>
  );
};

export default CraftedArchway;
