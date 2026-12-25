import React from 'react';

export const ConcreteBlock: React.FC = () => {
  return (
    <div className="concrete-block w-16 h-8 bg-slate-500 border border-slate-600 shadow-md flex items-center justify-around">
      <div className="w-4 h-4 bg-slate-600/30 rounded-sm" />
      <div className="w-4 h-4 bg-slate-600/30 rounded-sm" />
    </div>
  );
};

export default ConcreteBlock;
