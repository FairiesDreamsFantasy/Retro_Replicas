import React from 'react';

export const CraftedFence: React.FC = () => {
  return (
    <div className="crafted-fence h-24 border-y-4 border-amber-900 flex items-center justify-around bg-amber-800/10">
      <div className="w-2 h-full bg-amber-900 rounded-t-full shadow-md" />
      <div className="w-2 h-full bg-amber-900 rounded-t-full shadow-md" />
      <div className="w-2 h-full bg-amber-900 rounded-t-full shadow-md" />
      <div className="w-2 h-full bg-amber-900 rounded-t-full shadow-md" />
    </div>
  );
};

export default CraftedFence;
