import React from 'react';

export const Doorway: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <div className="doorway-container relative border-x-4 border-t-4 border-amber-900 h-64 w-48 flex items-end justify-center bg-transparent">
      {children}
    </div>
  );
};

export default Doorway;
