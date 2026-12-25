/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { drawMoose3D, drawMoosePolygons, drawMooseBabylonianShortcuts } from "./Animations/MooseDraw";
import { playMooseVocalSound } from "./Sounds/Moose_Vocal";
import { RebeccaMooseCharacter } from "./Rebecca";
import { OmarosaMooseCharacter } from "./Omarosa";
import { EthanMooseCharacter } from "./Ethan";
import { DarrellMooseCharacter } from "./Darrell";
import { PaytonMooseCharacter } from "./Payton";
import { SusannaMooseCharacter } from "./Susanna-Belili";
import { AngelicaMooseCharacter } from "./Angelica";

export const MooseCharacterModel = {
  draw3D: drawMoose3D,
  drawExtreme3D: drawMooseBabylonianShortcuts,
  drawPolygons: drawMoosePolygons,
  playSound: playMooseVocalSound,
  Rebecca: RebeccaMooseCharacter,
  Omarosa: OmarosaMooseCharacter,
  Ethan: EthanMooseCharacter,
  Darrell: DarrellMooseCharacter,
  Payton: PaytonMooseCharacter,
  Susanna: SusannaMooseCharacter,
  Angelica: AngelicaMooseCharacter
};

