import React from 'react';
import { POODLE_LANDING_HEADER_INFO } from './General';

export * from './General';

export interface PoodleLandingHeaderProps {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export const PoodleLandingHeader: React.FC<PoodleLandingHeaderProps> = ({
  title = "Poodle Ride",
  subtitle = "Experience the elegance of riding a giant white poodle through Ghana and New Kinxton City.",
  children
}) => {
  return (
    <header className="flex flex-col items-center text-center space-y-3">
      <h2 className="text-4xl md:text-5xl font-black text-pink-500 uppercase tracking-tight">
        {title}
      </h2>
      <p className="text-stone-400 text-sm max-w-md">
        {subtitle}
      </p>
      {children}
    </header>
  );
};
