import React from 'react';

export interface SystemGeneralProps {
  systemTitle?: string;
  version?: string;
  status?: string;
  uptimeSeconds?: number;
}

export const SystemGeneralOverview: React.FC<SystemGeneralProps> = ({
  systemTitle = "Poodle Ride Adventure Core System",
  version = "64-Bit Ultra Pro v2.4",
  status = "ONLINE",
  uptimeSeconds = 3600
}) => {
  const hours = Math.floor(uptimeSeconds / 3600);
  const minutes = Math.floor((uptimeSeconds % 3600) / 60);

  return (
    <div className="bg-stone-950 border border-white/10 p-4 rounded-xl space-y-2 text-xs">
      <div className="flex justify-between items-center">
        <span className="font-bold text-stone-200">{systemTitle}</span>
        <span className="text-emerald-400 font-mono font-bold text-[10px] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
          {status}
        </span>
      </div>
      <div className="flex justify-between text-stone-400 font-mono text-[11px]">
        <span>Build: {version}</span>
        <span>Uptime: {hours}h {minutes}m</span>
      </div>
    </div>
  );
};
