import React from 'react';
import { PoodlePlayAreaHeader, PoodlePlayAreaHeaderProps } from './Header';
import { PoodlePlayAreaMain, PoodlePlayAreaMainProps } from './Main';

export * from './General';
export * from './Header';
export * from './Main';

export interface PoodlePlayAreaLayoutProps {
  headerProps: PoodlePlayAreaHeaderProps;
  mainProps: PoodlePlayAreaMainProps;
  children?: React.ReactNode;
}

export const PoodlePlayAreaLayout: React.FC<PoodlePlayAreaLayoutProps> = ({
  headerProps,
  mainProps,
  children
}) => {
  return (
    <div className="w-full space-y-6">
      <PoodlePlayAreaHeader {...headerProps} />
      <PoodlePlayAreaMain {...mainProps} />
      {children}
    </div>
  );
};
