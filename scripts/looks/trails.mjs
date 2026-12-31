/**
 * The sets that leave something, by set, and what. Sizes and distances are measured against the size of the die.
 *
 * - `kind`     "powder" is soft and grainy, "ember" burns out, "slime" is wet, "ring" spreads out, and "icon" is one of `icons`
 * - `colours`  each mark is somewhere between the two
 * - `size`     how wide each mark is, and `every`, how far apart they are
 * - `life`     how many seconds each lasts
 * - `strong`   how solid it is, up to 1
 * - `spread`   how far to the side it can land
 * - `walk`     that they're footprints: left, then right, facing the way it's going
 * - `grow`     how much bigger it gets
 * - `glow`     how much of its light spills out
 * - `dull`     that slime has no spots of wet shine on it
 * - `kinds`    what's different for each of the set's kinds, by number, such as { 1: { colours: [...] } }, or null for none
 * - `also`     something else now and then, with how often
 * - `off`      that it only leaves one if a player turns it on
 */
export const TRAILS = {
  vecna: { kind: "powder", colours: ["8c1040", "ff5080"], size: 1.5, every: 0.36, life: 5, strong: 0.7, spread: 0.25, grow: 0.8, glow: 0.3 },
  babayaga: { kind: "icon", icons: ["bird-print"], colours: ["f0dcb4", "e0a860"], size: 0.8, every: 0.95, life: 6, strong: 0.9, walk: 0.34 },
  lordsoth: { kind: "ember", colours: ["ff5a10", "ffc850"], size: 0.95, every: 0.3, life: 5.5, strong: 0.95, spread: 0.2, glow: 0.7 },
  zariel: { kind: "ember", colours: ["ff3808", "ffb030"], size: 1.1, every: 0.3, life: 5.5, strong: 0.95, spread: 0.15, glow: 0.6 }
};
