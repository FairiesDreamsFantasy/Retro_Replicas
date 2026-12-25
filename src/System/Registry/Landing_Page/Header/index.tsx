import React from 'react';
import { LANDING_PAGE_HEADER_INFO } from './General';

export * from './General';

export interface LandingPageHeaderElementProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  onOpenInsertAI?: () => void;
  children?: React.ReactNode;
}

export const LandingPageHeaderElement: React.FC<LandingPageHeaderElementProps> = ({
  title = "Retro Replicas",
  subtitle = "A curated selection of immersive, accessible, and high-fidelity 64-bit adventure experiences.",
  badge = "Fairies Dreams & Fantasy",
  onOpenInsertAI,
  children
}) => {
  return (
    <header className="text-center space-y-4">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono tracking-wide">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span>{badge}</span>
      </div>

      <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white font-mono">
        {title}
      </h1>

      <p className="text-stone-400 text-sm sm:text-base max-w-xl mx-auto font-sans leading-relaxed">
        {subtitle}
      </p>

      {children}
    </header>
  );
};
