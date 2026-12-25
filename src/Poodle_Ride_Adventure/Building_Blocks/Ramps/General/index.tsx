import React from 'react';

export const RampGeneral: React.FC = () => {
  return (
    <div className="p-4 bg-slate-800 text-white rounded shadow">
      <h3 className="text-lg font-bold">Ramps Subsystem</h3>
      <p className="text-sm opacity-80">Handles vertical elevation transitions and gradient physics.</p>
    </div>
  );
};

export default RampGeneral;
