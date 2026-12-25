import React from 'react';
import { POODLE_LANDING_MAIN_INFO } from './General';

export * from './General';

export interface PoodleLandingMainProps {
  children: React.ReactNode;
  className?: string;
}

export const PoodleLandingMain: React.FC<PoodleLandingMainProps> = ({
  children,
  className = "w-full space-y-6 flex flex-col items-center"
}) => {
  return (
    <main className={className} role="main">
      {children}
    </main>
  );
};
