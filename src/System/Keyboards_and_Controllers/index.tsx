import React from 'react';
export * from './General';
export * from './Keyboard';
import { ControllerStatusDisplay } from './General';
import { KeyboardMatrixDisplay } from './Keyboard';

export interface KeyboardsAndControllersViewProps {
  controllerType?: string;
  connected?: boolean;
  activeKeys?: string[];
  onKeyPress?: (key: string) => void;
}

export const KeyboardsAndControllersView: React.FC<KeyboardsAndControllersViewProps> = ({
  controllerType = 'Standard Keyboard + Gamepad Layer',
  connected = true,
  activeKeys = [],
  onKeyPress
}) => {
  return (
    <div className="space-y-3">
      <ControllerStatusDisplay controllerType={controllerType} connected={connected} />
      <KeyboardMatrixDisplay activeKeys={activeKeys} onKeyPress={onKeyPress} />
    </div>
  );
};
