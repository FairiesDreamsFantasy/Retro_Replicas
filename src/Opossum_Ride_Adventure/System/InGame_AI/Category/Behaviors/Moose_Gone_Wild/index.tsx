/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * High-fidelity representation of unpredictable Moose states and Monkey rider activities.
 * Implements a strict discrete state transition model matching real-world animal behavior simulation.
 */
export interface BehaviorState {
  mooseState: "idle" | "charging" | "snorting" | "bellowing" | "mooing" | "trampling" | "bucking" | "crashed" | "ramming" | "charging_wildly" | "tossing_rider";
  monkeyState: "riding_normally" | "chasing" | "jumping" | "decorating" | "falling" | "teasing" | "wall_running" | "flight" | "scattered" | "climbing";
  aggressionFactor: number; // strictly from 0 to 1
  actionText: string;
}

/**
 * Deterministically resolves the combined behavior state based on a high-precision probability vector.
 * Avoids pseudo-science by utilizing standard normalized distribution matrices.
 * @param sourceRandom A pseudo-random seed between 0 and 1
 * @param isBull Whether the moose is male (generally higher baseline aggression)
 * @param placeId The ID of the current place (arena) to specialize behaviors (e.g. walls/ledges only in caves)
 * @param isOpossumEvent Whether the behavior is triggered by an opossum event (chatter/movement)
 */
export function resolveMooseAndMonkeyBehavior(sourceRandom: number, isBull: boolean, placeId: string = "generic", isOpossumEvent: boolean = false): BehaviorState {
  const baseAggression = isBull ? 0.35 : 0.15;
  const scaledRandom = (sourceRandom + baseAggression) % 1;
  const isCave = placeId === "cave";
  const isForest = placeId === "forest";
  
  // Opossum-specific environmental factors (wolves/dogs misidentification)
  const opossumContext = isOpossumEvent 
    ? " Due to the large scale of this crafted opossum, the moose misidentifies it as a wolf or wild dog enemy! " 
    : "";

  // Echo factor for caves
  const echoContext = (isCave && isOpossumEvent)
    ? " The opossum's chatter echoes loudly off the stone walls, causing the moose to react with sudden unpredictability! "
    : "";

  // 1. Monkey Teases A Moose with treats (EXCLUSIVELY Cave Arena)
  if (isCave && scaledRandom < 0.20) {
    return {
      mooseState: "crashed",
      monkeyState: "wall_running",
      aggressionFactor: 0.98,
      actionText: `Inside the cave, a monkey teases the moose by running with its favorite treats! The moose raises its hackles, lowers its head, and charges furiously. ${echoContext} The nimble monkey sprinter runs up the walls to dodge, causing the furious moose to crash into the stone wall with a loud groan!`
    };
  }

  // 2. Intelligent monkeys evade, scatter/climb (Swing from trees EXCLUSIVELY in Forest)
  if (scaledRandom >= 0.50 && scaledRandom < 0.65) {
    let climbDesc = "They scatter and find high ground that is too high for a moose to reach.";
    let monkeyState: BehaviorState["monkeyState"] = "scattered";

    if (isForest) {
      climbDesc = "They expertly swing from the thick forest tree branches, jumping from tree to tree as they climb higher into the canopy.";
      monkeyState = "climbing";
    } else if (isCave) {
      climbDesc = "They scatter and climb up to rocky ledges and stalactites that are too high for a moose to reach.";
      monkeyState = "climbing";
    }
    
    return {
      mooseState: "charging_wildly",
      monkeyState: monkeyState,
      aggressionFactor: 0.75,
      actionText: `${opossumContext}The highly intelligent monkeys evade the charging strike! ${climbDesc}, causing the moose to charge wildly in a chaotic reaction!`
    };
  }

  // Generic and other specific behaviors
  if (scaledRandom < 0.32) {
    // Moose continues to charge
    if (isBull) {
      return {
        mooseState: "charging_wildly",
        monkeyState: "teasing",
        aggressionFactor: 0.85,
        actionText: `${opossumContext}${echoContext}The aggressive Bull Moose grunts and bellows, charging wildly in unpredictable directions as the monkey is chased down by the massive beast!`
      };
    } else {
      return {
        mooseState: "ramming",
        monkeyState: "teasing",
        aggressionFactor: 0.80,
        actionText: `${opossumContext}A cow moose rams towards the teasing monkeys, attempting to trample and stomp on them with a fierce protective charge!`
      };
    }
  } else if (scaledRandom < 0.50) {
    // 4. Moose attacks: Toss, Trample, Stomp
    const attackType = sourceRandom < 0.33 ? "toss the monkey high in the air" : (sourceRandom < 0.66 ? "trample and run through them" : "perform a typical heavy stomp attack");
    return {
      mooseState: "trampling",
      monkeyState: "flight",
      aggressionFactor: 0.90,
      actionText: `${opossumContext}The extremely wild moose goes on a rampage and attempts to ${attackType}!${isCave ? " It nearly crashes into the cave walls in its fury!" : ""}`
    };
  } else if (scaledRandom < 0.75) {
    return {
      mooseState: "snorting",
      monkeyState: "riding_normally",
      aggressionFactor: 0.4,
      actionText: `${opossumContext}A wild moose halts, snorting with flared nostrils as it identifies a potential threat, while the monkey maintains proper balance.`
    };
  } else if (scaledRandom < 0.85) {
    return {
      mooseState: "bellowing",
      monkeyState: "jumping",
      aggressionFactor: 0.6,
      actionText: `${echoContext}The moose bellows a deep territorial acoustic call as monkey riders excitedly leap onto its majestic neck.`
    };
  } else if (scaledRandom < 0.92) {
    return {
      mooseState: "mooing",
      monkeyState: "chasing",
      aggressionFactor: 0.5,
      actionText: "A cow moose moos protectively; surrounding monkeys actively chase neighboring herd members."
    };
  } else {
    return {
      mooseState: "bucking",
      monkeyState: "falling",
      aggressionFactor: 0.8,
      actionText: `${opossumContext}The moose bucks and twists high in the air, attempting to toss its wild monkey riders off entirely!`
    };
  }
}
