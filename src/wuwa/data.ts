/**
 * What two published guides say, typed in by a person or read from the page.
 * Never fill a gap from memory: no source, not in here. `data.test.ts` checks
 * the shape; `docs/research/wuwa-guide-check.md` is the check against the pages.
 */
import type {
  Build,
  Character,
  MainStats,
  Source,
  Stat,
  Team,
  Weapon,
} from './types';

const PRYDWEN = 'https://www.prydwen.gg/wuthering-waves/';

const prydwen = (slug: string, gameVersion: string): Source => ({
  name: 'Prydwen',
  url: `${PRYDWEN}characters/${slug}`,
  checkedOn: '2026-12-31',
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
};

export const SETS = [
  'Heart of Sworn Vigil',
  'Moonlit Clouds',
  'Rejuvenating Glow',
];

const CRIT: Stat[] = ['CRIT Rate', 'CRIT DMG'];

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
};

export const TEAMS: Team[] = [
  {
    id: 'hsin-unison',
    name: 'Hsin Unison team',
    rating: "Prydwen's top group (T0)",
    mode: 'Tower of Adversity',
    gameVersion: '4.0',
    // Our own review date, six weeks after the list was updated.
    reviewBy: '2027-02-02',
    source: {
      name: 'Prydwen team tier list',
      url: `${PRYDWEN}team-tier-list`,
      checkedOn: '2026-12-31',
      updatedOn: '2026-12-22',
      gameVersion: '4.0',
    },
    // Prydwen also lists Lily and Verina in the third slot.
    slots: [
      [{ characterKey: 'hsin', buildId: 'hsin-unison' }],
      [{ characterKey: 'suoming', buildId: 'suoming-unison' }],
      [{ characterKey: 'the-shorekeeper', buildId: 'the-shorekeeper' }],
    ],
  },
];
