/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from "react";
import { InterstitialAdProps } from "./types";

export const BaseInterstitialAd: React.FC<InterstitialAdProps> = ({
  onClose,
  onAdComplete,
  gameName = "Fairies Dreams & Fantasy Adventure",
  themeColor = "lime",
  skipCountdownSeconds = 15,
  maxDurationSeconds = 120,
  zoneId = "13",
  reviveId = "fe1f19a638c05881542e31deb5ef01ad"
}) => {
  const [timeLeft, setTimeLeft] = useState(maxDurationSeconds);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const scriptInjectedRef = useRef(false);

  const canSkip = secondsElapsed >= skipCountdownSeconds;
  const remainingSecondsUntilSkip = Math.max(0, skipCountdownSeconds - secondsElapsed);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);

      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Dynamic insertion of Revive Adserver async script strictly per request
    if (!scriptInjectedRef.current) {
      scriptInjectedRef.current = true;
      const script = document.createElement("script");
      script.async = true;
      script.src = "//ads.fairiesdreamsfantasy.com/adserver/www/delivery/asyncjs.php";
      document.body.appendChild(script);

      try {
        const windowWithRevive = window as any;
        if (windowWithRevive.reviveAsync) {
          windowWithRevive.reviveAsync.detect();
        }
      } catch (err) {
        console.warn("Revive re-detect warning:", err);
      }
    }

    return () => {
      clearInterval(interval);
    };
  }, []);

  const handleSkip = () => {
    if (canSkip) {
      if (onClose) onClose();
      if (onAdComplete) onAdComplete();
    }
  };

  // Skip automatically if max duration completes
  useEffect(() => {
    if (timeLeft === 0) {
      if (onClose) onClose();
      if (onAdComplete) onAdComplete();
    }
  }, [timeLeft, onClose, onAdComplete]);

  // Dynamic Theme Palette Definitions
  const themeClasses = {
    lime: {
      textPrimary: "text-green-400",
      textHeading: "text-green-200",
      textSubtle: "text-green-700",
      textAccent: "text-green-300",
      divider: "bg-green-900/60",
      cardBorder: "border-green-900/40",
      glow: "shadow-[0_0_40px_rgba(34,197,94,0.15)]",
      buttonActive: "bg-green-500 text-black hover:bg-green-400 shadow-[0_0_15px_rgba(34,197,94,0.4)]"
    },
    pink: {
      textPrimary: "text-pink-400",
      textHeading: "text-pink-200",
      textSubtle: "text-pink-700",
      textAccent: "text-pink-300",
      divider: "bg-pink-900/60",
      cardBorder: "border-pink-900/40",
      glow: "shadow-[0_0_40px_rgba(236,72,153,0.15)]",
      buttonActive: "bg-pink-600 text-white hover:bg-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.4)]"
    },
    emerald: {
      textPrimary: "text-emerald-400",
      textHeading: "text-emerald-200",
      textSubtle: "text-emerald-700",
      textAccent: "text-emerald-300",
      divider: "bg-emerald-900/60",
      cardBorder: "border-emerald-900/40",
      glow: "shadow-[0_0_40px_rgba(16,185,129,0.15)]",
      buttonActive: "bg-emerald-500 text-black hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
    }
  }[themeColor] || {
    textPrimary: "text-green-400",
    textHeading: "text-green-200",
    textSubtle: "text-green-700",
    textAccent: "text-green-300",
    divider: "bg-green-900/60",
    cardBorder: "border-green-900/40",
    glow: "shadow-[0_0_40px_rgba(34,197,94,0.15)]",
    buttonActive: "bg-green-500 text-black hover:bg-green-400 shadow-[0_0_15px_rgba(34,197,94,0.4)]"
  };

  return (
    <div className={`fixed inset-0 bg-black ${themeClasses.textPrimary} font-sans flex flex-col justify-between items-center p-6 md:p-12 z-[9999] overflow-hidden`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900/40 via-black to-black pointer-events-none" />

      {/* Header */}
      <div className="text-center w-full max-w-xl z-10 mt-4">
        <h2 className={`text-lg md:text-xl font-bold uppercase tracking-wider ${themeClasses.textHeading} animate-pulse`}>
          Preparing {gameName}
        </h2>
        <div className={`h-0.5 w-16 ${themeClasses.divider} mx-auto mt-2 rounded`} />
      </div>

      {/* Ad Showcase Container */}
      <div className={`w-full max-w-2xl bg-zinc-950/80 border ${themeClasses.cardBorder} rounded-lg p-6 md:p-10 z-10 ${themeClasses.glow} relative flex flex-col items-center justify-center min-h-[300px]`}>
        <h5 style={{ textAlign: "center", display: "block" }} className="text-zinc-400 text-xs uppercase tracking-widest font-mono mb-4">
          Advertisement
        </h5>

        <div style={{ textAlign: "center", display: "block" }} className="w-full min-h-[160px] flex flex-col items-center justify-center border border-zinc-900 rounded bg-black/60 p-4">
          <ins 
            data-revive-zoneid={zoneId} 
            data-revive-id={reviveId}
            className="block text-zinc-600 text-[10px] font-mono leading-relaxed"
          >
            [Loading Advertisement Zone {zoneId}...]
          </ins>
          
          <p className={`text-[10px] ${themeClasses.textSubtle} font-mono mt-4 uppercase tracking-wider`}>
            Ads are served via ads.fairiesdreamsfantasy.com
          </p>
        </div>

        <div className="w-full mt-6 text-center">
          <div className="text-xs font-mono mb-2">
            {canSkip ? (
              <span className={`${themeClasses.textPrimary} font-bold uppercase tracking-wider`}>
                Skip availability active!
              </span>
            ) : (
              <span className="text-zinc-400">
                Please standby &bull; Skip unlocks in <strong className={`${themeClasses.textAccent} font-bold text-sm`}>{remainingSecondsUntilSkip}s</strong>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Skip Trigger Action */}
      <div className="w-full text-center z-10 mb-6 flex flex-col items-center gap-1">
        <button
          onClick={handleSkip}
          disabled={!canSkip}
          className={`cursor-pointer px-8 py-3.5 rounded font-mono font-bold uppercase tracking-widest text-sm transition-all duration-300 ${
            canSkip
              ? `${themeClasses.buttonActive} active:scale-95`
              : "bg-zinc-900 text-zinc-600 border border-zinc-850 cursor-not-allowed opacity-50"
          }`}
          style={{ minHeight: "44px" }}
        >
          {canSkip ? "Skip Ad" : `Skip in ${remainingSecondsUntilSkip} s`}
        </button>
      </div>
    </div>
  );
};
