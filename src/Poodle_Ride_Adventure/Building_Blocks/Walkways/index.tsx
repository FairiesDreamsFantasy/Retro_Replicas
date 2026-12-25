import React from 'react';

export const Walkway: React.FC = () => {
  return (
    <div className="walkway-container w-full h-8 bg-slate-400 border-x-2 border-slate-500 flex items-center justify-between px-4">
      <div className="w-4 h-full bg-slate-500/50" />
      <div className="w-4 h-full bg-slate-500/50" />
      <div className="w-4 h-full bg-slate-500/50" />
    </div>
  );
};

export default Walkway;
