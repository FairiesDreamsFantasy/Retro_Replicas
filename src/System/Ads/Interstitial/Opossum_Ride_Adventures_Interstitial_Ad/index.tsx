/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BaseInterstitialAd } from "../BaseInterstitialAd";
import { InterstitialAdProps } from "../types";

export const OpossumRideAdventuresInterstitialAd: React.FC<InterstitialAdProps> = (props) => {
  return (
    <BaseInterstitialAd
      gameName="Opossum Ride Adventure"
      themeColor="lime"
      skipCountdownSeconds={15}
      maxDurationSeconds={120}
      zoneId="13"
      {...props}
    />
  );
};

export default OpossumRideAdventuresInterstitialAd;
