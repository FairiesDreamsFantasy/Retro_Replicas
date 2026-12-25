/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { GameState, OpossumCharacter } from "./types";
import { LandingPage } from "./Landing_Page";
import { OpossumSelection } from "./Components";
import { OpossumRideAdventuresInterstitialAd } from "../System/Ads/Interstitial";
import { PlayArea } from "./Play_Area";
import { OPOSSUM_CHARACTERS } from "./Characters/Opossums";
import { FAIRY_RIDER as DEFAULT_RIDER } from "./Characters/Riders/Fairy-Rider";

export default function OpossumRideAdventure() {
  const [gameState, setGameState] = useState<GameState>(GameState.LANDING);
  const [selectedOpossum, setSelectedOpossum] = useState<OpossumCharacter>(OPOSSUM_CHARACTERS[0]);

  const handleStartGame = () => {
    setGameState(GameState.SELECTION);
  };

  const handleSelectOpossum = (opossum: OpossumCharacter) => {
    setSelectedOpossum(opossum);
    setGameState(GameState.INTERSTITIAL);
  };

  const handleAdComplete = () => {
    setGameState(GameState.PLAYING);
  };

  const handleBackToLanding = () => {
    setGameState(GameState.LANDING);
  };

  return (
    <div className="bg-black min-h-screen text-green-400 select-none overflow-x-hidden">
      {gameState === GameState.LANDING && (
        <LandingPage onStartGame={handleStartGame} />
      )}

      {gameState === GameState.SELECTION && (
        <OpossumSelection
          onSelectOpossum={handleSelectOpossum}
          onBack={handleBackToLanding}
        />
      )}

      {gameState === GameState.INTERSTITIAL && (
        <OpossumRideAdventuresInterstitialAd 
          onClose={handleAdComplete} 
        />
      )}

      {gameState === GameState.PLAYING && (
        <PlayArea
          selectedOpossum={selectedOpossum}
          defaultRider={DEFAULT_RIDER}
          onExitGame={handleBackToLanding}
        />
      )}
    </div>
  );
}
