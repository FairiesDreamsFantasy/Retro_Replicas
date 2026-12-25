import React from 'react';

export const Archway: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <div className="archway-container relative w-64 h-64 border-t-8 border-x-8 border-slate-400 rounded-t-full flex items-end justify-center overflow-hidden">
      {children}
    </div>
  );
};

export default Archway;
