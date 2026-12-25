import React from 'react';

export interface AnimationsSummaryProps {
  activePipelinedPipelines: string[];
}

export const AnimationsPipelineSummary: React.FC<AnimationsSummaryProps> = ({
  activePipelinedPipelines
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-xl space-y-2 text-xs">
      <div className="text-stone-400 font-mono">ACTIVE ANIMATION SHADERS ({activePipelinedPipelines.length}):</div>
      <div className="flex flex-wrap gap-1.5">
        {activePipelinedPipelines.map(p => (
          <span key={p} className="px-2 py-0.5 rounded bg-stone-950 border border-white/5 text-pink-400 font-mono text-[10px]">
            {p}
          </span>
        ))}
      </div>
    </div>
  );
};
