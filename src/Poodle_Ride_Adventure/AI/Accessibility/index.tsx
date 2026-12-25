import React from 'react';

export const Accessibility = {
  speak: (text: string, audioEngine: any, isTTSEnabled: boolean, lang: string = 'EN_US') => {
    if (isTTSEnabled) {
      audioEngine.speak(text, lang);
    }
  },
  announceToScreenReader: (text: string, screenReaderRef: React.RefObject<any>, isTTSEnabled: boolean) => {
    if (isTTSEnabled) {
      screenReaderRef.current?.announce(text);
    }
  },
  triggerBarkNotification: (
    audioEngine: any,
    screenReaderRef: React.RefObject<any>,
    isTTSEnabled: boolean,
    barkNotifications: boolean
  ) => {
    audioEngine.playPoodleBark();
    if (barkNotifications) {
      const msg = "The poodle barks elegantly.";
      Accessibility.speak(msg, audioEngine, isTTSEnabled);
      Accessibility.announceToScreenReader(msg, screenReaderRef, isTTSEnabled);
    }
  }
};
