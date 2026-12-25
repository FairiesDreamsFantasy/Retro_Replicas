import React from 'react';
export * from './General';
import { KeyboardMatrixDisplay } from './General';

export interface KeyboardControllerProps {
  activeKeys?: string[];
  onKeyPress?: (key: string) => void;
}

export const KeyboardControllerView: React.FC<KeyboardControllerProps> = ({
  activeKeys = [],
  onKeyPress
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Keyboard Interface Controller
      </div>
      <KeyboardMatrixDisplay activeKeys={activeKeys} onKeyPress={onKeyPress} />
    </div>
  );
};
