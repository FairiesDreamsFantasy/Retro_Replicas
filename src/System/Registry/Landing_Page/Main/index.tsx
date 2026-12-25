import React from 'react';
import { LANDING_PAGE_MAIN_INFO } from './General';

export * from './General';

export interface LandingPageMainElementProps {
  children: React.ReactNode;
  className?: string;
}

export const LandingPageMainElement: React.FC<LandingPageMainElementProps> = ({
  children,
  className = "space-y-12 relative z-10"
}) => {
  return (
    <main className={className} role="main">
      {children}
    </main>
  );
};
