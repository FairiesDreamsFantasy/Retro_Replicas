import React from 'react';

export const Bridge: React.FC = () => {
  return (
    <div className="bridge-container w-full h-12 bg-slate-500 border-y-4 border-slate-600 relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-slate-400/30" />
    </div>
  );
};

export default Bridge;
