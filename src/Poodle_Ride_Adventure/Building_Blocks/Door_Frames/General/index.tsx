import React from 'react';

export const DoorFrameGeneral: React.FC = () => {
  return (
    <div className="p-4 bg-slate-800 text-white rounded shadow">
      <h3 className="text-lg font-bold">Door Frame Subsystem</h3>
      <p className="text-sm opacity-80">Handles frame rendering and collision boundaries for doors.</p>
    </div>
  );
};

export default DoorFrameGeneral;
