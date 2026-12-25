/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const LEVEL_0_DESCRIPTION = {
  name: "Floor Foyer",
  place: "Manor Foyer",
  dimensions: "2000 feet wide by 2000 feet deep with an integrated 100 feet deep expanded porch on the north",
  ceilingHeight: "30 feet high inside, open-air on the north porch",
  surfaceType: "Orange and purple ceramic tile floor inside; open wooden decking on the porch",
  reverbProfile: "Hallway",
  lighting: "Gentle glow",
  walls: "Inside: horizontal green horizon, indigo sky with yellow stars. At the north wall, double brass sliding doors with glass windows at 990 to 1010 feet markers lead out to the expanded porch.",
  navigationRules: "The south wall has a zero marker (Y=0), the West wall has a 0 feet marker (X=0). Inside foyer goes from Y=0 to Y=2000. At Y=2000, passing between X=990 and X=1010 slides open the grand double brass doors to enter the porch (Y=2000 to Y=2100). The north part of the porch is always open; crossing Y=2100 exits to Level 1."
};
