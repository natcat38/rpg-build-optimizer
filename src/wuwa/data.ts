/**
 * What published guides say, typed in by a person or read from the page.
 * Never fill a gap from memory: no source, not in here. `data.test.ts` checks
 * the shape; `docs/research/wuwa-guide-check.md` is the check against the pages.
 */
import type {
  Build,
  CritBonus,
  Character,
  GuideBuild,
  MainStats,
  Source,
  Stat,
  Team,
  Weapon,
} from './types';

const PRYDWEN = 'https://www.prydwen.gg/wuthering-waves/';

const prydwen = (
  slug: string,
  gameVersion: string,
  checkedOn = '2026-12-31',
): Source => ({
  name: 'Prydwen',
  url: `${PRYDWEN}characters/${slug}`,
  checkedOn,
  updatedOn: '2026-12-22',
  gameVersion,
});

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

const damageStats = (element: Stat): MainStats => ({
  cost4: CRIT,
  cost3a: [element],
  cost3b: [element, 'ATK%'],
  cost1: ['ATK%'],
});

/** Characters past the first team have one guide: Mobalytics bars software from
 *  reading it, and no other independent guide was found. */
const one = (
  characterKey: string,
  gameVersion: string,
  guide: Omit<GuideBuild, 'source'>,
): Pick<Build, 'characterKey' | 'guides'> => ({
  characterKey,
  guides: [
    { source: prydwen(characterKey, gameVersion, '2027-01-01'), ...guide },
  ],
});

/** Prydwen's damage scores, best first, so they double as the weapon list. */
const HIYUKI_WEAPONS = {
  Frostburn: 100,
  'Blazing Brilliance': 83,
  'Emerald of Genesis': 82.3,
  'Emerald Sentence': 81.2,
  'Red Spring': 81.1,
  'Everbright Polestar': 79.8,
  'Feather Edge': 78.1,
  'Fables of Wisdom': 68.8,
};
/** First column: Glacio Chafe. */
const LUCILLA_WEAPONS = {
  'Freeze Frame': 100,
  'Whispers of Sirens': 95.5,
  Stringmaster: 95.4,
  'Lethean Elegy': 93.9,
  'Rime-Draped Sprouts': 92.7,
  'Forged Dwarf Star': 91.9,
  'Luminous Hymn': 91.9,
  'Radiant Dawn': 90.1,
  'Cosmic Ripples': 89.8,
  Augment: 88.6,
  'Waltz in Masquerade': 86.4,
};
const QINGXIAO_WEAPONS = {
  'Glint of Clouds': 100,
  'Red Spring': 81.1,
  'Azure Oath': 79.7,
  'Everbright Polestar': 79.7,
  'Emerald Sentence': 79.4,
  Frostburn: 79.1,
  'Emerald of Genesis': 78.5,
  'Blazing Brilliance': 75.6,
  'Feather Edge': 70.3,
  Lumingloss: 65.8,
  'Commando of Conviction': 64.6,
};
/** Second column: Tune Strain. */
const DENIA_WEAPONS = {
  'Forged Dwarf Star': 100,
  Stringmaster: 85.68,
  'Lethean Elegy': 79.85,
  'Luminous Hymn': 78.31,
  'Whispers of Sirens': 75.9,
  'Rime-Draped Sprouts': 75.9,
  'Cosmic Ripples': 73.12,
  Augment: 71.12,
  'Radiant Dawn': 67.59,
  'Fusion Accretion': 66.64,
  'Jinzhou Keeper': 63.31,
  'Waltz in Masquerade': 60.36,
};
const XUANLING_WEAPONS = {
  'Azure Oath': 100,
  'Emerald Sentence': 87.9,
  'Everbright Polestar': 80.7,
  'Red Spring': 80.5,
  Frostburn: 80.1,
  'Blazing Brilliance': 79.7,
  'Emerald of Genesis': 79,
  Lumingloss: 73.7,
  'Fables of Wisdom': 68.6,
};
const CHISA_WEAPONS = {
  Kumokiri: 100,
  'Wildfire Mark': 88.4,
  'Ages of Harvest': 82.1,
  'Verdant Summit': 81.5,
  'Radiance Cleaver': 80,
  'Thunderflare Dominion': 78.8,
  'Lustrous Razor': 75.4,
  Autumntrace: 69.8,
  'Meditations on Mercy': 69,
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
        source: prydwen('hsin', '3.8'),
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
        source: prydwen('suoming', '3.8'),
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
        source: prydwen('the-shorekeeper', '3.7'),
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
  hiyuki: {
    id: 'hiyuki',
    ...one('hiyuki', '3.8', {
      weapons: Object.keys(HIYUKI_WEAPONS),
      topSkills: ['liberation', 'basic', 'forte'],
      sets: ['Wishes of Quiet Snowfall'],
      mainStats: damageStats('Glacio DMG'),
      subStats: ['Energy Regen', ...CRIT, 'ATK%', 'Resonance Liberation DMG'],
    }),
    numbers: {
      energy: 120,
      weaponScores: HIYUKI_WEAPONS,
      // Needs Resonance Liberation damage, which Hiyuki deals and Lucilla doesn't.
      setCrit: { 'Wishes of Quiet Snowfall': [25, 0] },
      // Fine Snow: one teammate applying Glacio Chafe is enough.
      ownCrit: [0, 40],
    },
  },
  'lucilla-chafe': {
    id: 'lucilla-chafe',
    label: 'Glacio Chafe build',
    ...one('lucilla', '3.8', {
      weapons: Object.keys(LUCILLA_WEAPONS),
      topSkills: ['liberation', 'skill', 'forte'],
      sets: ['Wishes of Quiet Snowfall', 'Moonlit Clouds'],
      mainStats: damageStats('Glacio DMG'),
      subStats: [...CRIT, 'ATK%', 'Basic Attack DMG', 'ATK'],
    }),
    numbers: { energy: 100, weaponScores: LUCILLA_WEAPONS },
  },
  suisui: {
    id: 'suisui',
    ...one('suisui', '3.8', {
      weapons: [
        "Firstlight's Herald",
        'Stellar Symphony',
        'Variation',
        'Call of the Abyss',
      ],
      topSkills: ['intro', 'forte', 'skill'],
      sets: ['Song of Feathered Trace', 'Rejuvenating Glow'],
      mainStats: {
        cost4: ['CRIT DMG'],
        cost3a: ['Energy Regen'],
        cost3b: ['Energy Regen', 'HP%'],
        cost1: ['HP%'],
      },
      subStats: ['Energy Regen', 'CRIT DMG', 'HP%', 'CRIT Rate'],
    }),
    numbers: { energy: 260 },
  },
  qingxiao: {
    id: 'qingxiao',
    ...one('qingxiao', '3.6', {
      weapons: Object.keys(QINGXIAO_WEAPONS),
      topSkills: ['forte', 'liberation', 'basic'],
      sets: ["Heart of Evil's Purge"],
      mainStats: damageStats('Aero DMG'),
      subStats: ['Energy Regen', ...CRIT, 'ATK%', 'ATK'],
    }),
    numbers: {
      energy: 115,
      weaponScores: QINGXIAO_WEAPONS,
      setCrit: { "Heart of Evil's Purge": [0, 20] },
    },
  },
  'denia-strain': {
    id: 'denia-strain',
    label: 'Tune Strain build',
    setNote:
      "Denia's other set, Chromatic Foam, boosts the next character's Fusion damage, and Qingxiao deals Aero.",
    ...one('denia', '3.6', {
      weapons: Object.keys(DENIA_WEAPONS),
      topSkills: ['liberation', 'forte', 'skill'],
      sets: ['Reel of Spliced Memories'],
      mainStats: damageStats('Fusion DMG'),
      subStats: ['Energy Regen', ...CRIT, 'Resonance Liberation DMG', 'ATK%'],
    }),
    numbers: { energy: 122, weaponScores: DENIA_WEAPONS },
  },
  mornye: {
    id: 'mornye',
    ...one('mornye', '3.6', {
      weapons: ['Starfield Calibrator', 'Discord', 'Broadblade#41'],
      // First for both of Mornye's roles; the third differs between them.
      topSkills: ['liberation', 'forte'],
      sets: ['Halo of Starry Radiance', 'Rejuvenating Glow'],
      mainStats: {
        cost4: ['DEF%', 'Healing Bonus'],
        cost3a: ['Energy Regen'],
        cost3b: ['Energy Regen', 'Fusion DMG'],
        cost1: ['DEF%'],
      },
      subStats: [
        'Energy Regen',
        'Resonance Liberation DMG',
        'CRIT DMG',
        'DEF%',
      ],
    }),
    numbers: { energy: 240 },
  },
  'yangyang-xuanling': {
    id: 'yangyang-xuanling',
    ...one('yangyang-xuanling', '3.6', {
      weapons: Object.keys(XUANLING_WEAPONS),
      topSkills: ['forte', 'liberation', 'basic'],
      sets: ['Song of Feathered Trace'],
      mainStats: damageStats('Havoc DMG'),
      subStats: ['Energy Regen', ...CRIT, 'ATK%', 'Heavy Attack DMG'],
    }),
    numbers: {
      energy: 119,
      weaponScores: XUANLING_WEAPONS,
      setCrit: { 'Song of Feathered Trace': [20, 0] },
      // 160 from Bated Breath or Streaming Storm, 150 from six Feathered Oath.
      // ponytail: main attacks only, so CRIT Rate comes out a little high.
      ownCrit: [0, 310],
    },
  },
  'chisa-second-slot': {
    id: 'chisa-second-slot',
    label: 'second slot build',
    setNote:
      "Chisa's usual set, Rejuvenating Glow, is for the last slot. Here Suisui has that slot, and Moonlit Clouds gives the next character 22.5% ATK instead.",
    ...one('chisa', '3.6', {
      weapons: Object.keys(CHISA_WEAPONS),
      topSkills: ['forte', 'liberation', 'basic'],
      sets: ['Moonlit Clouds'],
      mainStats: damageStats('Havoc DMG'),
      subStats: ['Energy Regen', ...CRIT, 'ATK%', 'Resonance Liberation DMG'],
    }),
    numbers: { energy: 125, weaponScores: CHISA_WEAPONS },
  },
};

const T0 = {
  rating: "Prydwen's top group (T0)",
  mode: 'Tower of Adversity',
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

/** Prydwen lists other options for some slots. They come with more characters. */
export const TEAMS: Team[] = [
  {
    id: 'hsin-unison',
    name: 'Hsin Unison team',
    ...T0,
    slots: [
      [{ characterKey: 'hsin', buildId: 'hsin-unison' }],
      [{ characterKey: 'suoming', buildId: 'suoming-unison' }],
      [{ characterKey: 'the-shorekeeper', buildId: 'the-shorekeeper' }],
    ],
  },
  {
    id: 'hiyuki',
    name: 'Hiyuki team',
    ...T0,
    slots: [
      [{ characterKey: 'hiyuki', buildId: 'hiyuki' }],
      [{ characterKey: 'lucilla', buildId: 'lucilla-chafe' }],
      [{ characterKey: 'suisui', buildId: 'suisui' }],
    ],
  },
  {
    id: 'yangyang-xuanling',
    name: 'Yangyang: Xuanling team',
    ...T0,
    slots: [
      [{ characterKey: 'yangyang-xuanling', buildId: 'yangyang-xuanling' }],
      [{ characterKey: 'chisa', buildId: 'chisa-second-slot' }],
      [{ characterKey: 'suisui', buildId: 'suisui' }],
    ],
  },
  {
    id: 'qingxiao',
    name: 'Qingxiao team',
    ...T0,
    slots: [
      [{ characterKey: 'qingxiao', buildId: 'qingxiao' }],
      [{ characterKey: 'denia', buildId: 'denia-strain' }],
      [{ characterKey: 'mornye', buildId: 'mornye' }],
    ],
  },
];
