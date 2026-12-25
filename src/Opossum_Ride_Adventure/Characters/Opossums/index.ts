/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OpossumCharacter, OpossumId } from "../../types";
import { MelissaOpossum } from "./Melissa_Opossum";
import { AshleyOpossum } from "./Ashley_Opossum";
import { AmaraQinOpossum } from "./Amara_Qin";
import { SaffronRoseOpossum } from "./Saffron_Rose";
import { JalissaChinOpossum } from "./Jalissa_Chin";
import { ArdenRosieOpossum } from "./Arden-Rosie_Kone-Reynolds";
import { JahmellaRoseOpossum } from "./Jahmella_Rose";
import { DagmarKoneReynoldsOpossum } from "./Dagmar_Kone-Reynolds";
import { description as melissaDesc } from "./Melissa_Opossum/Description";
import { description as ashleyDesc } from "./Ashley_Opossum/Description";
import { description as amaraDesc } from "./Amara_Qin/Description";
import { description as saffronDesc } from "./Saffron_Rose/Description";
import { description as jalissaDesc } from "./Jalissa_Chin/Description";
import { description as ardenDesc } from "./Arden-Rosie_Kone-Reynolds/Description";
import { description as jahmellaDesc } from "./Jahmella_Rose/Description";
import { description as dagmarDesc } from "./Dagmar_Kone-Reynolds/Description";

export { MelissaOpossum, AshleyOpossum, AmaraQinOpossum, SaffronRoseOpossum, JalissaChinOpossum, ArdenRosieOpossum, JahmellaRoseOpossum, DagmarKoneReynoldsOpossum };

export const OPOSSUM_CHARACTERS: OpossumCharacter[] = [
  {
    id: OpossumId.MELISSA,
    name: "Melissa",
    width: 36,
    length: 86, // 7 ft 2 in
    headWidth: 36,
    headHeight: 35,
    shoulderHeight: "5 feet and 3 inches",
    color: "Light Gray", // Hex rendered: #D3D3D3
    eyeColor: "Blue",
    noseColor: "Pink",
    tailColor: "Pink",
    innerEarColor: "Pink",
    gender: "Female",
    headOrientation: "perched on top of her neck",
    description: melissaDesc
  },
  {
    id: OpossumId.ASHLEY,
    name: "Ashley",
    color: "Yellow", // Hex rendered: #FFD700 / Yellow
    width: 38,
    length: 88, // 7 ft 4 in
    headWidth: 36,
    headHeight: 36,
    shoulderHeight: "5 feet and 3 inches",
    noseColor: "Pink",
    eyeColor: "Light Green",
    tailColor: "Pink",
    innerEarColor: "Red-Orange",
    gender: "Female",
    headOrientation: "forward leaning posture",
    description: ashleyDesc
  },
  {
    id: OpossumId.AMARA_QIN,
    name: "Amara Qin",
    color: "White",
    width: 36,
    length: 82, // 6 ft 10 in
    headWidth: 36,
    headHeight: 38,
    shoulderHeight: "5 feet and 3 inches",
    noseColor: "Pink",
    eyeColor: "Blue",
    tailColor: "Pink",
    innerEarColor: "Pink",
    gender: "Female",
    headOrientation: "perched on top of her neck",
    description: amaraDesc
  },
  {
    id: OpossumId.SAFFRON_ROSE,
    name: "Saffron Rose",
    color: "Red-Orange",
    width: 48,
    length: 95, // 7 ft 11 in
    headWidth: 47.5,
    headHeight: 46,
    shoulderHeight: "5 feet and 11 inches",
    noseColor: "Red-Orange",
    eyeColor: "Green",
    tailColor: "Gold with pink wrap-around spiral pattern",
    innerEarColor: "Dark-Pink",
    gender: "Female",
    headOrientation: "perched on top of her neck",
    description: saffronDesc
  },
  {
    id: OpossumId.JALISSA_CHIN,
    name: "Jalissa Chin",
    color: "Yellow-Orange",
    width: 37.5,
    length: 84, // 7 ft
    headWidth: 36,
    headHeight: 38,
    shoulderHeight: "5 feet and 1 inch",
    noseColor: "Dark-Pink",
    eyeColor: "Dark-Blue",
    tailColor: "Dark-Pink",
    innerEarColor: "Pinkish-Orange",
    gender: "Female",
    headOrientation: "perched on top of her neck",
    description: jalissaDesc
  },
  {
    id: OpossumId.ARDEN_ROSIE,
    name: "Arden-Rosie Kone-Reynolds",
    color: "Cream with diamond patterns",
    width: 38,
    length: 78, // 6 ft 6 in
    headWidth: 36.5,
    headHeight: 40,
    shoulderHeight: "5 feet and 1.5 inches",
    noseColor: "Dark-Pink",
    eyeColor: "Light-Blue",
    tailColor: "Dark-Pink",
    innerEarColor: "Dark-Pink",
    gender: "Female",
    headOrientation: "perched on top of her neck",
    description: ardenDesc
  },
  {
    id: OpossumId.JAHMELLA_ROSE,
    name: "Jahmella Rose",
    color: "Orange with white circles",
    width: 40,
    length: 99.5, // 8 ft 3.5 in
    headWidth: 37,
    headHeight: 45,
    shoulderHeight: "6 feet",
    noseColor: "Red-Orange",
    eyeColor: "Light-Green",
    tailColor: "Dark-Pink",
    innerEarColor: "Red-Orange",
    gender: "Female",
    headOrientation: "perched on top of her neck",
    description: jahmellaDesc
  },
  {
    id: OpossumId.DAGMAR_KONE_REYNOLDS,
    name: "Dagmar Kone-Reynolds",
    color: "White with multi-colored diamond pattern",
    width: 40,
    length: 85, // 7 ft 1 in
    headWidth: 39,
    headHeight: 44,
    shoulderHeight: "5 feet and 8.5 inches",
    noseColor: "Pink",
    eyeColor: "Light-Green",
    tailColor: "Pink",
    innerEarColor: "Pink",
    gender: "Female",
    headOrientation: "perched on top of her neck",
    description: dagmarDesc
  }
];
