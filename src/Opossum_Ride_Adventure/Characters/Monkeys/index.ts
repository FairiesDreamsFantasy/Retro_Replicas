/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { drawMonkey3D } from "./Animations/MonkeyDraw";
import { ColtMonkeyCharacter } from "./Colt";
import { JaredMonkeyCharacter } from "./Jared";

export const MonkeyCharacterModel = {
  draw3D: drawMonkey3D,
  Colt: ColtMonkeyCharacter,
  Jared: JaredMonkeyCharacter
};
