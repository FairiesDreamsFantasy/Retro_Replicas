import React from 'react';

export interface Anim3DGeneralProps {
  perspectiveFocalLength: number;
  depthSorting: boolean;
}

export const Anim3DGeneralDisplay: React.FC<Anim3DGeneralProps> = ({
  perspectiveFocalLength,
  depthSorting
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>FOCAL: <strong className="text-white">{perspectiveFocalLength}px</strong></span>
      <span>DEPTH SORT: <strong className={depthSorting ? "text-emerald-400" : "text-stone-500"}>{depthSorting ? "Z-BUFFER" : "OFF"}</strong></span>
    </div>
  );
};
