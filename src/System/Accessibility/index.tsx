import React from 'react';
export * from './General';
import { AccessibilityControls } from './General';

export interface AccessibilityViewProps {
  isScreenReaderActive?: boolean;
  isHighContrast?: boolean;
  isCaptionsEnabled?: boolean;
  textSize?: string;
  onToggleScreenReader?: () => void;
  onToggleHighContrast?: () => void;
  onToggleCaptions?: () => void;
}

export const AccessibilitySystemView: React.FC<AccessibilityViewProps> = ({
  isScreenReaderActive = true,
  isHighContrast = false,
  isCaptionsEnabled = true,
  textSize = 'Standard',
  onToggleScreenReader,
  onToggleHighContrast,
  onToggleCaptions
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Accessibility Integration Layer
      </div>
      <AccessibilityControls
        isScreenReaderActive={isScreenReaderActive}
        isHighContrast={isHighContrast}
        isCaptionsEnabled={isCaptionsEnabled}
        textSize={textSize}
        onToggleScreenReader={onToggleScreenReader}
        onToggleHighContrast={onToggleHighContrast}
        onToggleCaptions={onToggleCaptions}
      />
    </div>
  );
};
