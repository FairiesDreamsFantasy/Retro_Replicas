/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BaseInterstitialAd } from "../BaseInterstitialAd";
import { InterstitialAdProps } from "../types";

export const PoodleRideAdventuresInterstitialAds: React.FC<InterstitialAdProps> = (props) => {
  return (
    <BaseInterstitialAd
      gameName="Poodle Ride Adventure"
      themeColor="pink"
      skipCountdownSeconds={15}
      maxDurationSeconds={120}
      zoneId="13"
      {...props}
    />
  );
};

export default PoodleRideAdventuresInterstitialAds;
