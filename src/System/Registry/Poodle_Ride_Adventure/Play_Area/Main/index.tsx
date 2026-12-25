import React from 'react';
import { POODLE_PLAY_AREA_MAIN_INFO } from './General';
import { PoodleMenuBar, PoodleMenuBarProps } from './Menu_Bar';
import { PoodleGameView, PoodleGameViewProps } from './Game_View';

export * from './General';
export * from './Game_View';
export * from './Menu_Bar';

export interface PoodlePlayAreaMainProps {
  menuBarProps?: PoodleMenuBarProps;
  gameViewProps: PoodleGameViewProps;
  children?: React.ReactNode;
}

export const PoodlePlayAreaMain: React.FC<PoodlePlayAreaMainProps> = ({
  menuBarProps,
  gameViewProps,
  children
}) => {
  return (
    <main className="relative w-full" role="main">
      {menuBarProps && <PoodleMenuBar {...menuBarProps} />}
      <PoodleGameView {...gameViewProps} />
      {children}
    </main>
  );
};
