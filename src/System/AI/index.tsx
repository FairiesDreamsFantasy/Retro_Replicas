import React from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { ExternalAISubsystemView } from './External';

export * from './General';
export * from './External';

export const AISystemView: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-cyan-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            AI & External Intelligence Matrix
          </h3>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
          <Sparkles className="w-3 h-3" />
          <span>SUSTAINABLE CLIENT INTELLIGENCE</span>
        </div>
      </div>

      <ExternalAISubsystemView />
    </div>
  );
};
