/**
 * What published guides say, typed in by a person or read from the page.
 * Never fill a gap from memory: no source, not in here. `data.test.ts` checks
 * the shape; `docs/research/wuwa-guide-check.md` is the check against the pages.
 */
import type {
  Build,
  CritBonus,
  Character,
  MainStats,
  Source,
  Stat,
  Team,
  Weapon,
} from './types';
import { PRYDWEN, prydwen, SOLO_BUILDS } from './soloBuilds';

const mobalytics = (slug: string, updatedOn: string): Source => ({
  name: 'Mobalytics',
  url: `https://mobalytics.gg/wuthering-waves/characters/${slug}-build-guide`,
  checkedOn: '2026-12-31',
  updatedOn,
});

export const CHARACTERS: Record<string, Character> = {
  hsin: { name: 'Hsin', element: 'Electro', weaponType: 'rectifier' },
  suoming: { name: 'Suoming', element: 'Electro', weaponType: 'sword' },
  'the-shorekeeper': {
    name: 'The Shorekeeper',
    element: 'Spectro',
    weaponType: 'rectifier',
  },
  hiyuki: { name: 'Hiyuki', element: 'Glacio', weaponType: 'sword' },
  lucilla: { name: 'Lucilla', element: 'Glacio', weaponType: 'rectifier' },
  suisui: { name: 'Suisui', element: 'Glacio', weaponType: 'rectifier' },
  qingxiao: { name: 'Qingxiao', element: 'Aero', weaponType: 'sword' },
  denia: { name: 'Denia', element: 'Fusion', weaponType: 'rectifier' },
  mornye: { name: 'Mornye', element: 'Fusion', weaponType: 'broadblade' },
  'yangyang-xuanling': {
    name: 'Yangyang: Xuanling',
    element: 'Havoc',
    weaponType: 'sword',
  },
  chisa: { name: 'Chisa', element: 'Havoc', weaponType: 'broadblade' },
  jingran: { name: 'Jingran', element: 'Fusion', weaponType: 'broadblade' },
  iuno: { name: 'Iuno', element: 'Aero', weaponType: 'gauntlets' },
  aemeath: { name: 'Aemeath', element: 'Fusion', weaponType: 'sword' },
  anna: { name: 'Anna', element: 'Fusion', weaponType: 'rectifier' },
  lynae: { name: 'Lynae', element: 'Spectro', weaponType: 'pistols' },
  'rover-electro': {
    name: 'Rover (Electro)',
    element: 'Electro',
    weaponType: 'sword',
  },
  'luuk-herssen': {
    name: 'Luuk Herssen',
    element: 'Spectro',
    weaponType: 'gauntlets',
  },
  sigrika: { name: 'Sigrika', element: 'Aero', weaponType: 'gauntlets' },
  qiuyuan: { name: 'Qiuyuan', element: 'Aero', weaponType: 'sword' },
  ciaccona: { name: 'Ciaccona', element: 'Aero', weaponType: 'pistols' },
  phrolova: { name: 'Phrolova', element: 'Havoc', weaponType: 'rectifier' },
  mortefi: { name: 'Mortefi', element: 'Fusion', weaponType: 'pistols' },
  lupa: { name: 'Lupa', element: 'Fusion', weaponType: 'broadblade' },
  sanhua: { name: 'Sanhua', element: 'Glacio', weaponType: 'sword' },
  buling: { name: 'Buling', element: 'Electro', weaponType: 'rectifier' },
  verina: { name: 'Verina', element: 'Spectro', weaponType: 'rectifier' },
  lily: { name: 'Lily', element: 'Spectro', weaponType: 'pistols' },
  cantarella: {
    name: 'Cantarella',
    element: 'Havoc',
    weaponType: 'rectifier',
  },
  roccia: { name: 'Roccia', element: 'Havoc', weaponType: 'gauntlets' },
  rebecca: { name: 'Rebecca', element: 'Electro', weaponType: 'pistols' },
};

export const WEAPONS: Record<string, Weapon> = {
  'Blooming Jadehaven': { type: 'rectifier' },
  'Lethean Elegy': { type: 'rectifier' },
  Stringmaster: { type: 'rectifier' },
  'Whispers of Sirens': { type: 'rectifier' },
  'Freeze Frame': { type: 'rectifier' },
  'Luminous Hymn': { type: 'rectifier' },
  'Forged Dwarf Star': { type: 'rectifier' },
  'Rime-Draped Sprouts': { type: 'rectifier' },
  'Cosmic Ripples': { type: 'rectifier' },
  Augment: { type: 'rectifier', battlePass: true },
  'Fusion Accretion': { type: 'rectifier' },
  'Radiant Dawn': { type: 'rectifier', battlePass: true },
  'Jinzhou Keeper': { type: 'rectifier' },
  'Stellar Symphony': { type: 'rectifier' },
  Variation: { type: 'rectifier' },
  'Rectifier#25': { type: 'rectifier' },
  'Call of the Abyss': { type: 'rectifier' },
  "Firstlight's Herald": { type: 'rectifier' },
  'Waltz in Masquerade': { type: 'rectifier' },
  'Unspoken Rue': { type: 'sword' },
  'Red Spring': { type: 'sword' },
  'Emerald Sentence': { type: 'sword' },
  'Azure Oath': { type: 'sword' },
  'Everbright Polestar': { type: 'sword' },
  Frostburn: { type: 'sword' },
  'Blazing Brilliance': { type: 'sword' },
  'Glint of Clouds': { type: 'sword' },
  'Emerald of Genesis': { type: 'sword' },
  'Feather Edge': { type: 'sword', battlePass: true },
  Lumingloss: { type: 'sword', battlePass: true },
  'Commando of Conviction': { type: 'sword' },
  'Fables of Wisdom': { type: 'sword' },
  "Nightmare's Desire": { type: 'rectifier' },
  'Somnoire Anchor': { type: 'sword' },
  'Endless Collapse': { type: 'sword' },
  "Bloodpact's Pledge": { type: 'sword' },
  'Thousandfold Deliverance': { type: 'broadblade' },
  'Aureate Zenith': { type: 'broadblade', battlePass: true },
  'Helios Cleaver': { type: 'broadblade' },
  'Waning Redshift': { type: 'broadblade' },
  "Moongazer's Sigil": { type: 'gauntlets' },
  "Verity's Handle": { type: 'gauntlets' },
  'Blazing Justice': { type: 'gauntlets' },
  Tragicomedy: { type: 'gauntlets' },
  'Pulsation Bracer': { type: 'gauntlets' },
  'Abyss Surges': { type: 'gauntlets' },
  'Aether Strike': { type: 'gauntlets', battlePass: true },
  'Legend of Drunken Hero': { type: 'gauntlets' },
  "Daybreaker's Spine": { type: 'gauntlets' },
  'Celestial Spiral': { type: 'gauntlets' },
  Stonard: { type: 'gauntlets', battlePass: true },
  'Hollow Mirage': { type: 'gauntlets' },
  'Solsworn Ciphers': { type: 'gauntlets' },
  'Spectrum Blaster': { type: 'pistols' },
  'Phasic Homogenizer': { type: 'pistols' },
  'Woodland Aria': { type: 'pistols' },
  'Lux & Umbra': { type: 'pistols' },
  'Static Mist': { type: 'pistols' },
  'The Last Dance': { type: 'pistols' },
  'Solar Flame': { type: 'pistols', battlePass: true },
  'Skull Thrasher': { type: 'pistols' },
  'Spectral Trigger': { type: 'pistols' },
  'Relativistic Jet': { type: 'pistols' },
  Lullaby: { type: 'pistols' },
  Cadenza: { type: 'pistols' },
  'Pistols#26': { type: 'pistols' },
  'Romance in Farewell': { type: 'pistols' },
  'Starfield Calibrator': { type: 'broadblade' },
  Discord: { type: 'broadblade' },
  'Broadblade#41': { type: 'broadblade' },
  Kumokiri: { type: 'broadblade' },
  'Wildfire Mark': { type: 'broadblade' },
  'Ages of Harvest': { type: 'broadblade' },
  'Verdant Summit': { type: 'broadblade' },
  'Radiance Cleaver': { type: 'broadblade' },
  'Thunderflare Dominion': { type: 'broadblade' },
  'Lustrous Razor': { type: 'broadblade' },
  Autumntrace: { type: 'broadblade', battlePass: true },
  'Meditations on Mercy': { type: 'broadblade' },
};

export const SETS = [
  'Heart of Sworn Vigil',
  'Moonlit Clouds',
  'Rejuvenating Glow',
  'Wishes of Quiet Snowfall',
  'Song of Feathered Trace',
  "Heart of Evil's Purge",
  'Reel of Spliced Memories',
  'Halo of Starry Radiance',
  'Chromatic Foam',
  'Lamp of Nether Road',
  'Crown of Valor',
  'Trailblazing Star',
  'Pact of Neonlight Leap',
  'Thorns of Ambition',
  'Flash of Electric Reflection',
  'Rite of Gilded Revelation',
  'Sound of True Name',
  'Law of Harmony',
  'Gusts of Welkin',
  'Dream of the Lost',
  'Empyrean Anthem',
  'Flaming Clawprint',
  'Midnight Veil',
];

/** Loose limits for a typed stat: they catch typos, not unusual builds. */
export const STAT_LIMITS = {
  critRate: [0, 150],
  critDmg: [100, 600],
  energyRegen: [50, 400],
} satisfies Record<string, [number, number]>;

const CRIT: Stat[] = ['CRIT Rate', 'CRIT DMG'];

/**
 * Energy Regen and weapon scores are Prydwen's, read on 2027-01-01 from the
 * same character pages. The scores are its own damage calculation for the
 * Unison team, at the weapon rank a player usually has (5-star 1, 4-star 5).
 */
const HSIN_WEAPONS = {
  'Blooming Jadehaven': 100,
  'Lethean Elegy': 83.74,
  Stringmaster: 79.03,
  'Whispers of Sirens': 77.83,
  'Freeze Frame': 76.34,
  'Luminous Hymn': 73.73,
  'Forged Dwarf Star': 73.73,
  'Cosmic Ripples': 69.57,
  Augment: 69.2,
  'Fusion Accretion': 62.71,
  'Radiant Dawn': 62,
  'Jinzhou Keeper': 60.45,
};
const SUOMING_WEAPONS = {
  'Unspoken Rue': 100,
  'Red Spring': 88.1,
  'Emerald Sentence': 81.7,
  'Azure Oath': 81.4,
  'Everbright Polestar': 81.4,
  Frostburn: 81.2,
  'Blazing Brilliance': 81,
  'Glint of Clouds': 80.6,
  'Emerald of Genesis': 78.2,
  'Feather Edge': 72.3,
  Lumingloss: 69.4,
  'Commando of Conviction': 68,
};

/** Set text on the official guide site. */
const SWORN_VIGIL: Record<string, CritBonus> = {
  'Heart of Sworn Vigil': [15, 0],
};

/** Both guides give Hsin and Suoming the same main stats. */
const ELECTRO_DAMAGE: MainStats = {
  cost4: CRIT,
  cost3a: ['Electro DMG'],
  cost3b: ['Electro DMG', 'ATK%'],
  cost1: ['ATK%'],
};

export const BUILDS: Record<string, Build> = {
  'hsin-unison': {
    id: 'hsin-unison',
    characterKey: 'hsin',
    label: 'Unison build',
    numbers: {
      energy: 115,
      weaponScores: HSIN_WEAPONS,
      setCrit: SWORN_VIGIL,
    },
    guides: [
      {
        source: prydwen('hsin', '3.8', '2026-12-31'),
        weapons: [
          'Blooming Jadehaven',
          'Lethean Elegy',
          'Stringmaster',
          'Whispers of Sirens',
          'Freeze Frame',
          'Luminous Hymn',
          'Forged Dwarf Star',
          'Cosmic Ripples',
          'Augment',
          'Fusion Accretion',
          'Radiant Dawn',
          'Jinzhou Keeper',
        ],
        topSkills: ['forte', 'liberation', 'intro'],
        sets: ['Heart of Sworn Vigil'],
        mainStats: ELECTRO_DAMAGE,
        subStats: ['Energy Regen', ...CRIT, 'ATK%', 'Resonance Skill DMG'],
      },
      {
        source: mobalytics('hsin', '2026-12-22'),
        weapons: [
          'Blooming Jadehaven',
          'Lethean Elegy',
          'Stringmaster',
          'Freeze Frame',
          'Whispers of Sirens',
          'Rime-Draped Sprouts',
          'Cosmic Ripples',
          'Augment',
          'Radiant Dawn',
          'Fusion Accretion',
          'Jinzhou Keeper',
        ],
        topSkills: ['forte', 'liberation', 'intro'],
        sets: ['Heart of Sworn Vigil'],
        mainStats: ELECTRO_DAMAGE,
        subStats: ['CRIT DMG', 'CRIT Rate', 'ATK%', 'Resonance Skill DMG'],
      },
    ],
  },
  'suoming-unison': {
    id: 'suoming-unison',
    characterKey: 'suoming',
    label: 'Unison build',
    numbers: {
      energy: 115,
      weaponScores: SUOMING_WEAPONS,
      setCrit: SWORN_VIGIL,
    },
    guides: [
      {
        source: prydwen('suoming', '3.8', '2026-12-31'),
        weapons: [
          'Unspoken Rue',
          'Red Spring',
          'Emerald Sentence',
          'Azure Oath',
          'Everbright Polestar',
          'Frostburn',
          'Blazing Brilliance',
          'Glint of Clouds',
          'Emerald of Genesis',
          'Feather Edge',
          'Lumingloss',
          'Commando of Conviction',
        ],
        topSkills: ['forte', 'liberation', 'intro'],
        // Moonlit Clouds: both guides call it the better one at low investment.
        sets: ['Heart of Sworn Vigil', 'Moonlit Clouds'],
        mainStats: ELECTRO_DAMAGE,
        subStats: ['Energy Regen', ...CRIT, 'ATK%', 'Basic Attack DMG'],
      },
      {
        source: mobalytics('suoming', '2026-12-22'),
        weapons: [
          'Unspoken Rue',
          'Red Spring',
          'Azure Oath',
          'Frostburn',
          'Everbright Polestar',
          'Emerald Sentence',
          'Emerald of Genesis',
          'Feather Edge',
          'Lumingloss',
        ],
        topSkills: ['forte', 'intro', 'basic'],
        sets: ['Heart of Sworn Vigil', 'Moonlit Clouds'],
        mainStats: ELECTRO_DAMAGE,
        subStats: [...CRIT, 'ATK%', 'Basic Attack DMG'],
      },
    ],
  },
  'the-shorekeeper': {
    id: 'the-shorekeeper',
    characterKey: 'the-shorekeeper',
    // Mobalytics: 250 gives the full team buff.
    numbers: { energy: 250 },
    guides: [
      {
        source: prydwen('the-shorekeeper', '3.7', '2026-12-31'),
        weapons: [
          'Stellar Symphony',
          'Variation',
          'Rectifier#25',
          'Call of the Abyss',
        ],
        topSkills: ['intro', 'skill', 'basic'],
        sets: ['Rejuvenating Glow'],
        mainStats: {
          cost4: ['CRIT DMG', 'HP%'],
          cost3a: ['Energy Regen'],
          cost3b: ['Energy Regen', 'Spectro DMG'],
          cost1: ['HP%'],
        },
        subStats: [
          'Energy Regen',
          'CRIT DMG',
          'Resonance Liberation DMG',
          'HP%',
        ],
      },
      {
        source: mobalytics('shorekeeper', '2026-12-18'),
        weapons: ['Stellar Symphony', 'Variation', 'Call of the Abyss'],
        topSkills: ['intro'],
        // It also lists Halo of Starry Radiance, but only for Jingran teams.
        sets: ['Rejuvenating Glow'],
        mainStats: {
          cost4: ['CRIT DMG', 'HP%', 'Healing Bonus'],
          cost3a: ['Energy Regen'],
          cost3b: ['Energy Regen', 'Spectro DMG'],
          cost1: ['HP%'],
        },
        subStats: [
          'Energy Regen',
          'CRIT DMG',
          'Resonance Liberation DMG',
          'HP%',
        ],
      },
    ],
  },
  ...SOLO_BUILDS,
};

const LISTED = {
  gameVersion: '4.0',
  // Our own review date, six weeks after the list was updated.
  reviewBy: '2027-02-02',
  source: {
    name: 'Prydwen team tier list',
    url: `${PRYDWEN}team-tier-list`,
    checkedOn: '2027-01-01',
    updatedOn: '2026-12-22',
    gameVersion: '4.0',
  },
};

/** Build ids for each slot, in Prydwen's order. */
const slots = (...ids: string[][]): Team['slots'] =>
  ids.map((slot) =>
    slot.map((buildId) => ({
      characterKey: BUILDS[buildId].characterKey,
      buildId,
    })),
  );

/**
 * Every team in Prydwen's top two groups (T0 and T0.5), for either mode. Left
 * out: Phrolova beside Yangyang: Xuanling, and Sigrika beside Phrolova. Nobody
 * has checked which build they need there.
 */
export const TEAMS: Team[] = [
  {
    id: 'hsin-unison',
    name: 'Hsin Unison team',
    tower: 'T0',
    wastes: 'T0',
    slots: slots(
      ['hsin-unison'],
      ['suoming-unison'],
      ['lily', 'the-shorekeeper', 'verina'],
    ),
    ...LISTED,
  },
  {
    id: 'hiyuki',
    name: 'Hiyuki team',
    tower: 'T0',
    wastes: 'T0',
    slots: slots(
      ['hiyuki'],
      ['lucilla-chafe', 'lynae'],
      ['suisui', 'chisa-third-slot', 'mornye'],
    ),
    ...LISTED,
  },
  {
    id: 'qingxiao',
    name: 'Qingxiao team',
    tower: 'T0',
    wastes: 'T0.5',
    slots: slots(['qingxiao'], ['denia-strain', 'lynae'], ['mornye']),
    ...LISTED,
  },
  {
    id: 'sigrika',
    name: 'Sigrika team',
    tower: 'T0.5',
    wastes: 'T0',
    slots: slots(
      ['sigrika'],
      ['qiuyuan-support', 'lucilla-echo-support'],
      ['ciaccona', 'the-shorekeeper', 'lily'],
    ),
    ...LISTED,
  },
  {
    id: 'yangyang-xuanling',
    name: 'Yangyang: Xuanling team',
    tower: 'T0',
    slots: slots(
      ['yangyang-xuanling'],
      ['chisa-second-slot', 'rebecca', 'lynae'],
      ['suisui', 'chisa-third-slot'],
    ),
    ...LISTED,
  },
  {
    id: 'jingran',
    name: 'Jingran team',
    tower: 'T0',
    slots: slots(
      ['jingran'],
      ['iuno-hybrid', 'mortefi'],
      ['the-shorekeeper', 'lupa'],
    ),
    ...LISTED,
  },
  {
    id: 'phrolova',
    name: 'Phrolova Echo team',
    wastes: 'T0',
    slots: slots(
      ['phrolova'],
      ['lucilla-echo', 'cantarella', 'lynae'],
      ['qiuyuan-echo', 'roccia', 'the-shorekeeper'],
    ),
    ...LISTED,
  },
  {
    id: 'aemeath-burst',
    name: 'Aemeath Fusion Burst team',
    tower: 'T0.5',
    wastes: 'T0.5',
    slots: slots(
      ['aemeath'],
      ['denia-burst'],
      ['chisa-third-slot', 'suisui', 'lupa'],
    ),
    ...LISTED,
  },
  {
    id: 'hsin-flare',
    name: 'Hsin Flare team',
    tower: 'T0.5',
    wastes: 'T0.5',
    slots: slots(
      ['hsin-flare'],
      ['rover-electro'],
      ['suisui', 'chisa-third-slot', 'buling'],
    ),
    ...LISTED,
  },
  {
    id: 'aemeath-rupture',
    name: 'Aemeath Tune Rupture team',
    tower: 'T0.5',
    slots: slots(['aemeath'], ['anna-rupture', 'lynae'], ['mornye', 'lupa']),
    ...LISTED,
  },
  {
    id: 'luuk-herssen',
    name: 'Luuk Herssen team',
    tower: 'T0.5',
    slots: slots(
      ['luuk-herssen'],
      ['denia-strain', 'lynae', 'sanhua'],
      ['mornye', 'the-shorekeeper', 'verina'],
    ),
    ...LISTED,
  },
  {
    id: 'suoming',
    name: 'Suoming team',
    tower: 'T0.5',
    slots: slots(
      ['suoming-dps'],
      ['anna-concord', 'lynae', 'sanhua'],
      ['mornye', 'the-shorekeeper', 'verina'],
    ),
    ...LISTED,
  },
];
