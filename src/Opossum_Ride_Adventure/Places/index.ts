/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PlaceDefinition {
  id: string;
  name: string;
  description: string;
  surfaceType: string; // "soil and gravel"
  footstepSound: string; // Describes footstep feedback context
  colorBase: string; // Base color for rendering themes
  ambientNoise: string; // Descriptive ambient theme
  tickFree?: boolean; // Optional property to mark a place as containing zero ticks
}

export const INITIAL_PLACES: Record<string, PlaceDefinition> = {
  garden: {
    id: "garden",
    name: "The Grand Sanctuary Garden",
    description: "An elegant, green, open-air garden pathway filled with rich soil, gravel trails, beautiful roses, and sprawling shrubs.",
    surfaceType: "soil and gravel",
    footstepSound: "crunchy light gravel trot",
    colorBase: "#0c2b0c", // Dark botanical green
    ambientNoise: "rustling leaves with gentle bird chirping"
  },
  floor_foyer: {
    id: "floor_foyer",
    name: "Floor Foyer",
    description: "An grand manor entrance foyer with high 30-foot ceilings and a Hallway reverb profile.",
    surfaceType: "orange and purple ceramic tile floor",
    footstepSound: "hollow tile clop",
    colorBase: "#4c1d95", // Indigo/purple base
    ambientNoise: "ambient quiet manor echo"
  },
  cave: {
    id: "cave",
    name: "The Echoing Mossy Grotto",
    description: "A dark, deep cavern with damp stone walls and rich, atmospheric acoustic caves.",
    surfaceType: "wet limestone cavern floor",
    footstepSound: "hollow stone clatter",
    colorBase: "#1e293b", // Slate gray hue
    ambientNoise: "ambient deep cave wind"
  },
  plain: {
    id: "plain",
    name: "The Whispering Switchgrass Fields",
    description: "A wide open-air prairie where footprints fade rapidly into the rich grassy soil.",
    surfaceType: "loose switchgrass loam",
    footstepSound: "dry switchgrass brush",
    colorBase: "#3f6212", // Lime branch green
    ambientNoise: "sweeping grassland breeze"
  },
  mountains: {
    id: "mountains",
    name: "The Rugged Granite Scree Peak",
    description: "High mountain trails surrounded by towering crags and sheer rock cliffs.",
    surfaceType: "cracked shale and granite scree",
    footstepSound: "sharp rock slide clicks",
    colorBase: "#334155", // Cold ridge gray
    ambientNoise: "howling high altitude wind"
  },
  stone_corridor: {
    id: "stone_corridor",
    name: "The Castle Dungeon Corridor",
    description: "A narrow stone corridor of standard masonry with a highly reflective, long acoustic feel.",
    surfaceType: "masonry stone slabs",
    footstepSound: "echoing dungeon trot",
    colorBase: "#0f172a", // Dark dungeon blue
    ambientNoise: "distant dripping water taps"
  },
  forest: {
    id: "forest",
    name: "The Whispering Birch Forest",
    description: "A dense, serene birch forest pathway surrounded by towering trees and organic soil.",
    surfaceType: "dewy mulch and leaves",
    footstepSound: "soft pine needle crunch",
    colorBase: "#14532d", // Rich deep forest green
    ambientNoise: "swarming autumn cricket chorus"
  },
  city: {
    id: "city",
    name: "The Neon Asphalt Alleyway",
    description: "A narrow metropolitan brick corridor with dense vertical concrete canyon walls.",
    surfaceType: "solid cracked asphalt blocks",
    footstepSound: "asphalt slab taps",
    colorBase: "#020617", // Cyber dark space
    ambientNoise: "distant municipal traffic hum"
  },
  quarry: {
    id: "quarry",
    name: "The Gilded Grit Pit Quarry",
    description: "An immense excavated granite pit with coarse sand pathways and steep gravelly slopes.",
    surfaceType: "coarse quartz grit",
    footstepSound: "coarse quartz crunch",
    colorBase: "#78350f", // Sandy brown
    ambientNoise: "clattering excavating rumblings"
  },
  stone_room: {
    id: "stone_room",
    name: "The Grand Tapestry Vault",
    description: "An indoor stone chamber designed for royal relics, echoing with standard small room brightness.",
    surfaceType: "polished slate tiles",
    footstepSound: "brite metal clinks",
    colorBase: "#581c87", // Regal purple interior
    ambientNoise: "ambient silent chamber breeze"
  },
  generic: {
    id: "generic",
    name: "The Cozy Manor Lounge",
    description: "A warm, carpeted room inside the estate representing typical indoor domestic acoustic profiles.",
    surfaceType: "carpeted oak hardwood paneling",
    footstepSound: "wood floor clop",
    colorBase: "#7c2d12", // Warm orange-brown lounge
    ambientNoise: "ambient crackling fireplace warmth"
  }
};
