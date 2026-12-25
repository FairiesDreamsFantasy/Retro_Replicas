import React from 'react';

export interface ControllerGeneralProps {
  controllerType: string;
  connected: boolean;
}

export const ControllerStatusDisplay: React.FC<ControllerGeneralProps> = ({
  controllerType,
  connected
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-xl flex justify-between text-xs font-mono text-stone-400">
      <span>DEVICE: <strong className="text-white">{controllerType}</strong></span>
      <span>STATUS: <strong className={connected ? "text-emerald-400" : "text-amber-500"}>{connected ? "CONNECTED" : "DISCONNECTED"}</strong></span>
    </div>
  );
};
