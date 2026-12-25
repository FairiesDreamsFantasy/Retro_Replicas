import React from 'react';

export const Fence: React.FC = () => {
  return (
    <div className="fence-container h-24 border-y-4 border-slate-600 flex items-center justify-around bg-slate-800/20">
      <div className="w-1 h-full bg-slate-600" />
      <div className="w-1 h-full bg-slate-600" />
      <div className="w-1 h-full bg-slate-600" />
      <div className="w-1 h-full bg-slate-600" />
    </div>
  );
};

export default Fence;
