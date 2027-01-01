/**
 * Which estimates agree with an outside simulation. Only these show a
 * percentage: the rest show the order alone, and so does any new build.
 *
 * `simulation.test.ts` holds the simulation's numbers and the limits, and fails
 * if this list and those numbers part ways.
 */

/** Builds whose crit substat values agree. The usual reason for a miss is
 *  damage that ignores crit, such as Tune Rupture or Fusion Burst. */
export const CRIT_CHECKED = new Set([
  'chisa-second-slot',
  'chisa-third-slot',
  'ciaccona',
  'denia-strain',
  'hsin-flare',
  'hsin-unison',
  'iuno-hybrid',
  'jingran',
  'lucilla-chafe',
  'lucilla-echo',
  'luuk-herssen',
  'phrolova',
  'qingxiao',
  'qiuyuan-support',
  'rover-electro',
  'sigrika',
  'suoming-dps',
  'suoming-unison',
]);

/** Weapons whose gaps all agree, per build. A 4-star is never here: the two
 *  sources assume different ranks for it. */
export const WEAPONS_CHECKED: Record<string, string[]> = {
  aemeath: ['Everbright Polestar', 'Emerald of Genesis'],
  'anna-concord': [
    "Nightmare's Desire",
    'Cosmic Ripples',
    'Whispers of Sirens',
    'Stringmaster',
  ],
  'anna-rupture': [
    "Nightmare's Desire",
    'Cosmic Ripples',
    'Whispers of Sirens',
    'Stringmaster',
  ],
  'denia-burst': ['Forged Dwarf Star', 'Cosmic Ripples', 'Stringmaster'],
  'denia-strain': ['Forged Dwarf Star', 'Cosmic Ripples', 'Stringmaster'],
  hiyuki: ['Frostburn', 'Emerald of Genesis'],
  jingran: [
    'Thousandfold Deliverance',
    'Radiance Cleaver',
    'Thunderflare Dominion',
    'Lustrous Razor',
    'Verdant Summit',
  ],
  'luuk-herssen': ["Daybreaker's Spine", 'Pulsation Bracer', 'Abyss Surges'],
  lynae: ['Spectrum Blaster', 'Phasic Homogenizer', 'Static Mist'],
  phrolova: ['Lethean Elegy', 'Cosmic Ripples', 'Stringmaster'],
  qingxiao: ['Glint of Clouds', 'Emerald of Genesis', 'Red Spring'],
  sigrika: ['Solsworn Ciphers', 'Pulsation Bracer', 'Abyss Surges'],
  'suoming-dps': ['Unspoken Rue', 'Emerald of Genesis', 'Red Spring'],
  'suoming-unison': ['Unspoken Rue', 'Emerald of Genesis', 'Red Spring'],
};
