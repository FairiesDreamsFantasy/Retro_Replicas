import React from 'react';

export const BrickGeneral: React.FC = () => {
  return (
    <div className="p-4 bg-slate-800 text-white rounded shadow">
      <h3 className="text-lg font-bold">Bricks Subsystem</h3>
      <p className="text-sm opacity-80">Handles modular brick-based structural units and masonry logic.</p>
    </div>
  );
};

export default BrickGeneral;
