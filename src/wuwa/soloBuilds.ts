/**
 * Builds with one guide, Prydwen. Mobalytics bars software from reading it, and
 * no other independent guide was found. Same rule as `data.ts`: no source, not
 * in here.
 */
import type {
  Build,
  CritBonus,
  MainStats,
  SkillKey,
  Source,
  Stat,
} from './types';

export const PRYDWEN = 'https://www.prydwen.gg/wuthering-waves/';

export const prydwen = (
  slug: string,
  gameVersion: string,
  checkedOn: string,
): Source => ({
  name: 'Prydwen',
  url: `${PRYDWEN}characters/${slug}`,
  checkedOn,
  updatedOn: '2026-12-22',
  gameVersion,
});

const CRIT: Stat[] = ['CRIT Rate', 'CRIT DMG'];

const damageStats = (element: Stat): MainStats => ({
  cost4: CRIT,
  cost3a: [element],
  cost3b: [element, 'ATK%'],
  cost1: ['ATK%'],
});

interface Solo {
  /** The character, which is also Prydwen's page. */
  of: string;
  version: string;
  label?: string;
  setNote?: string;
  /** Prydwen's damage scores, best first, so they double as the weapon list. */
  scores?: Record<string, number>;
  /** Only for a support with no scores, or when the guide's order is not its
   *  score order. */
  weapons?: string[];
  skills: SkillKey[];
  sets: string[];
  /** An element, for the usual damage dealer's main stats. */
  mains: Stat | MainStats;
  subs: Stat[];
  energy: number;
  setCrit?: Record<string, CritBonus>;
  ownCrit?: CritBonus;
  first?: string;
}

const solo = (id: string, s: Solo): Build => ({
  id,
  characterKey: s.of,
  label: s.label,
  setNote: s.setNote,
  guides: [
    {
      source: prydwen(s.of, s.version, '2027-01-01'),
      weapons: s.weapons ?? Object.keys(s.scores ?? {}),
      topSkills: s.skills,
      sets: s.sets,
      mainStats: typeof s.mains === 'string' ? damageStats(s.mains) : s.mains,
      subStats: s.subs,
    },
  ],
  numbers: {
    energy: s.energy,
    weaponScores: s.scores,
    setCrit: s.setCrit,
    ownCrit: s.ownCrit,
    first: s.first,
  },
});

const USUAL: Stat[] = ['Energy Regen', ...CRIT, 'ATK%'];

/* What two builds of the same character share. */
const DENIA = {
  of: 'denia',
  version: '3.6',
  skills: ['liberation', 'forte', 'skill'],
  mains: 'Fusion DMG',
  subs: ['Energy Regen', ...CRIT, 'Resonance Liberation DMG', 'ATK%'],
  energy: 122,
} satisfies Partial<Solo>;
const CHISA = {
  of: 'chisa',
  version: '3.6',
  scores: {
    Kumokiri: 100,
    'Wildfire Mark': 88.4,
    'Ages of Harvest': 82.1,
    'Verdant Summit': 81.5,
    'Radiance Cleaver': 80,
    'Thunderflare Dominion': 78.8,
    'Lustrous Razor': 75.4,
    Autumntrace: 69.8,
    'Meditations on Mercy': 69,
  },
  skills: ['forte', 'liberation', 'basic'],
  mains: 'Havoc DMG',
  subs: [...USUAL, 'Resonance Liberation DMG'],
  energy: 125,
} satisfies Partial<Solo>;
const ANNA = {
  of: 'anna',
  version: '4.0',
  skills: ['forte', 'liberation', 'basic'],
  mains: 'Fusion DMG',
  subs: [...USUAL, 'ATK', 'Basic Attack DMG'],
  setNote:
    'Prydwen picks Thorns of Ambition for Tune Concord teams and Pact of Neonlight Leap for Tune Rupture teams.',
} satisfies Partial<Solo>;
const LUCILLA = {
  of: 'lucilla',
  version: '3.8',
  skills: ['liberation', 'skill', 'forte'],
  mains: 'Glacio DMG',
  energy: 100,
} satisfies Partial<Solo>;
// Second column: Echo, scored in a Sigrika team.
const LUCILLA_ECHO = {
  'Freeze Frame': 100,
  'Lethean Elegy': 99,
  Stringmaster: 87.6,
  'Whispers of Sirens': 81.6,
  'Rime-Draped Sprouts': 80.5,
  'Forged Dwarf Star': 79.5,
  'Luminous Hymn': 79.5,
  'Cosmic Ripples': 73.5,
  Augment: 73.3,
  'Radiant Dawn': 68.6,
  'Waltz in Masquerade': 62.1,
};
const QIUYUAN = {
  of: 'qiuyuan',
  version: '3.7',
  scores: {
    'Emerald Sentence': 100,
    'Red Spring': 83.4,
    'Blazing Brilliance': 82.6,
    'Feather Edge': 80.8,
    'Emerald of Genesis': 79.5,
    "Bloodpact's Pledge": 72.8,
    'Commando of Conviction': 72.1,
  },
  skills: ['forte', 'liberation', 'intro'],
  mains: 'Aero DMG',
  subs: [...USUAL, 'Heavy Attack DMG', 'ATK'],
  energy: 130,
} satisfies Partial<Solo>;

const LIST: Build[] = [
  solo('hiyuki', {
    of: 'hiyuki',
    version: '3.8',
    scores: {
      Frostburn: 100,
      'Blazing Brilliance': 83,
      'Emerald of Genesis': 82.3,
      'Emerald Sentence': 81.2,
      'Red Spring': 81.1,
      'Everbright Polestar': 79.8,
      'Feather Edge': 78.1,
      'Fables of Wisdom': 68.8,
    },
    skills: ['liberation', 'basic', 'forte'],
    sets: ['Wishes of Quiet Snowfall'],
    mains: 'Glacio DMG',
    subs: [...USUAL, 'Resonance Liberation DMG'],
    energy: 120,
    // Needs Resonance Liberation damage, which Hiyuki deals and Lucilla doesn't.
    setCrit: { 'Wishes of Quiet Snowfall': [25, 0] },
    // Fine Snow: one teammate applying Glacio Chafe is enough.
    ownCrit: [0, 40],
  }),
  solo('lucilla-chafe', {
    ...LUCILLA,
    label: 'Glacio Chafe build',
    // First column: Glacio Chafe.
    scores: {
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
    },
    sets: ['Wishes of Quiet Snowfall', 'Moonlit Clouds'],
    subs: [...CRIT, 'ATK%', 'Basic Attack DMG', 'ATK'],
  }),
  solo('lucilla-echo', {
    ...LUCILLA,
    label: 'Echo build',
    setNote:
      'It needs only three pieces. Fill the other two with Reel of Spliced Memories or Moonlit Clouds.',
    scores: LUCILLA_ECHO,
    sets: ['Dream of the Lost'],
    subs: [...CRIT, 'ATK%', 'ATK'],
    setCrit: { 'Dream of the Lost': [20, 0] },
  }),
  solo('lucilla-echo-support', {
    ...LUCILLA,
    label: 'Echo support build',
    scores: LUCILLA_ECHO,
    sets: ['Moonlit Clouds'],
    subs: [...CRIT, 'ATK%', 'ATK'],
  }),
  solo('suisui', {
    of: 'suisui',
    version: '3.8',
    weapons: [
      "Firstlight's Herald",
      'Stellar Symphony',
      'Variation',
      'Call of the Abyss',
    ],
    skills: ['intro', 'forte', 'skill'],
    sets: ['Song of Feathered Trace', 'Rejuvenating Glow'],
    mains: {
      cost4: ['CRIT DMG'],
      cost3a: ['Energy Regen'],
      cost3b: ['Energy Regen', 'HP%'],
      cost1: ['HP%'],
    },
    subs: ['Energy Regen', 'CRIT DMG', 'HP%', 'CRIT Rate'],
    energy: 260,
  }),
  solo('qingxiao', {
    of: 'qingxiao',
    version: '3.6',
    scores: {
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
    },
    skills: ['forte', 'liberation', 'basic'],
    sets: ["Heart of Evil's Purge"],
    mains: 'Aero DMG',
    subs: [...USUAL, 'ATK'],
    energy: 115,
    setCrit: { "Heart of Evil's Purge": [0, 20] },
  }),
  solo('denia-strain', {
    ...DENIA,
    label: 'Tune Strain build',
    setNote:
      "Denia's other set, Chromatic Foam, boosts the next character's Fusion damage, which this team's main damage dealer doesn't deal.",
    // Second column: Tune Strain.
    scores: {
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
    },
    sets: ['Reel of Spliced Memories'],
  }),
  solo('denia-burst', {
    ...DENIA,
    label: 'Fusion Burst build',
    // First column: Fusion Burst.
    scores: {
      'Forged Dwarf Star': 100,
      Stringmaster: 91.02,
      'Lethean Elegy': 89.32,
      'Luminous Hymn': 86.02,
      'Whispers of Sirens': 84.62,
      'Rime-Draped Sprouts': 84.28,
      'Cosmic Ripples': 82.58,
      Augment: 80.88,
      'Radiant Dawn': 78.27,
      'Waltz in Masquerade': 77.56,
      'Fusion Accretion': 76.15,
      'Jinzhou Keeper': 75.18,
    },
    sets: ['Chromatic Foam'],
  }),
  solo('mornye', {
    of: 'mornye',
    version: '3.6',
    weapons: ['Starfield Calibrator', 'Discord', 'Broadblade#41'],
    // First for both of Mornye's roles; the third differs between them.
    skills: ['liberation', 'forte'],
    sets: ['Halo of Starry Radiance', 'Rejuvenating Glow'],
    mains: {
      cost4: ['DEF%', 'Healing Bonus'],
      cost3a: ['Energy Regen'],
      cost3b: ['Energy Regen', 'Fusion DMG'],
      cost1: ['DEF%'],
    },
    subs: ['Energy Regen', 'Resonance Liberation DMG', 'CRIT DMG', 'DEF%'],
    energy: 240,
  }),
  solo('yangyang-xuanling', {
    of: 'yangyang-xuanling',
    version: '3.6',
    scores: {
      'Azure Oath': 100,
      'Emerald Sentence': 87.9,
      'Everbright Polestar': 80.7,
      'Red Spring': 80.5,
      Frostburn: 80.1,
      'Blazing Brilliance': 79.7,
      'Emerald of Genesis': 79,
      Lumingloss: 73.7,
      'Fables of Wisdom': 68.6,
    },
    skills: ['forte', 'liberation', 'basic'],
    sets: ['Song of Feathered Trace'],
    mains: 'Havoc DMG',
    subs: [...USUAL, 'Heavy Attack DMG'],
    energy: 119,
    setCrit: { 'Song of Feathered Trace': [20, 0] },
    // 160 from Bated Breath or Streaming Storm, 150 from six Feathered Oath.
    // ponytail: main attacks only, so CRIT Rate comes out a little high.
    ownCrit: [0, 310],
  }),
  solo('chisa-second-slot', {
    ...CHISA,
    label: 'second slot build',
    setNote:
      "Chisa's usual set, Rejuvenating Glow, is for the last slot. In the second slot, Moonlit Clouds gives the next character 22.5% ATK instead.",
    sets: ['Moonlit Clouds'],
  }),
  solo('chisa-third-slot', {
    ...CHISA,
    label: 'last slot build',
    sets: ['Rejuvenating Glow'],
  }),
  solo('jingran', {
    of: 'jingran',
    version: '3.6',
    scores: {
      'Thousandfold Deliverance': 100,
      'Thunderflare Dominion': 85.5,
      'Verdant Summit': 82.3,
      'Wildfire Mark': 79,
      'Radiance Cleaver': 73.9,
      'Aureate Zenith': 73,
      'Ages of Harvest': 71.2,
      Kumokiri: 69.2,
      Autumntrace: 68.5,
      'Lustrous Razor': 67.7,
      'Helios Cleaver': 62.6,
      'Waning Redshift': 62.4,
      'Meditations on Mercy': 59.9,
    },
    skills: ['forte', 'liberation', 'skill'],
    sets: ['Lamp of Nether Road'],
    mains: {
      cost4: ['CRIT DMG', 'HP%'],
      second4: ['CRIT DMG', 'HP%'],
      cost1: ['HP%'],
    },
    subs: ['Energy Regen', 'HP%', ...CRIT, 'Heavy Attack DMG'],
    energy: 120,
    setCrit: { 'Lamp of Nether Road': [20, 0] },
    first: 'Get Jingran to 50,000 HP first. Below that, HP beats crit.',
  }),
  solo('iuno-hybrid', {
    of: 'iuno',
    version: '3.6',
    label: 'support build',
    // Second column: Hybrid.
    scores: {
      "Moongazer's Sigil": 100,
      "Verity's Handle": 84.6,
      'Blazing Justice': 79.8,
      Tragicomedy: 77.4,
      'Pulsation Bracer': 77.4,
      'Abyss Surges': 71.8,
      'Aether Strike': 69.1,
      'Legend of Drunken Hero': 65.9,
    },
    skills: ['forte', 'liberation', 'intro'],
    // Prydwen calls them near equal for the team.
    sets: ['Moonlit Clouds', 'Crown of Valor'],
    mains: 'Aero DMG',
    subs: ['Energy Regen', ...CRIT, 'Resonance Liberation DMG', 'ATK%'],
    energy: 130,
    setCrit: { 'Crown of Valor': [0, 20] },
  }),
  solo('aemeath', {
    of: 'aemeath',
    version: '3.8',
    // First column: Tune Rupture. Fusion Burst has the same order at the top
    // and differs by 3 points at most.
    scores: {
      'Everbright Polestar': 100,
      'Emerald of Genesis': 85.2,
      'Red Spring': 83.2,
      'Emerald Sentence': 82.9,
      'Blazing Brilliance': 82.4,
      'Feather Edge': 77.9,
      'Somnoire Anchor': 75,
      'Endless Collapse': 74.6,
      'Commando of Conviction': 74.2,
    },
    skills: ['liberation', 'forte', 'skill'],
    sets: ['Trailblazing Star'],
    mains: 'Fusion DMG',
    subs: [...USUAL, 'Resonance Liberation DMG', 'ATK'],
    energy: 125,
    setCrit: { 'Trailblazing Star': [20, 0] },
    // Between the Stars: 60 at full stacks in both modes.
    ownCrit: [0, 60],
  }),
  solo('anna-rupture', {
    ...ANNA,
    label: 'Tune Rupture build',
    energy: 128,
    // Second column: Tune Rupture.
    scores: {
      "Nightmare's Desire": 100,
      Stringmaster: 93,
      'Lethean Elegy': 92.9,
      'Whispers of Sirens': 90.8,
      'Rime-Draped Sprouts': 90.1,
      'Forged Dwarf Star': 88.5,
      'Blooming Jadehaven': 87.9,
      'Freeze Frame': 87.8,
      'Cosmic Ripples': 86.4,
      Augment: 84.9,
      'Radiant Dawn': 84.6,
      'Fusion Accretion': 81.2,
      'Jinzhou Keeper': 79,
    },
    sets: ['Pact of Neonlight Leap'],
  }),
  solo('anna-concord', {
    ...ANNA,
    label: 'Tune Concord build',
    energy: 106,
    // First column: Tune Concord.
    scores: {
      "Nightmare's Desire": 100,
      Stringmaster: 94.1,
      'Lethean Elegy': 92.5,
      'Whispers of Sirens': 91.9,
      'Rime-Draped Sprouts': 91.3,
      'Forged Dwarf Star': 89.5,
      'Blooming Jadehaven': 89.5,
      'Freeze Frame': 89.3,
      'Cosmic Ripples': 87.3,
      Augment: 87.1,
      'Radiant Dawn': 86.3,
      'Fusion Accretion': 82.3,
      'Jinzhou Keeper': 81.4,
    },
    sets: ['Thorns of Ambition'],
  }),
  solo('lynae', {
    of: 'lynae',
    version: '3.7',
    scores: {
      'Spectrum Blaster': 100,
      'Phasic Homogenizer': 93.4,
      'Woodland Aria': 89.6,
      'Lux & Umbra': 88.9,
      'Static Mist': 88.4,
      'The Last Dance': 88.4,
      'Solar Flame': 82.5,
      'Pistols#26': 80.1,
    },
    skills: ['forte', 'liberation', 'basic'],
    sets: ['Pact of Neonlight Leap'],
    mains: 'Spectro DMG',
    subs: [...USUAL, 'ATK', 'Basic Attack DMG'],
    energy: 130,
  }),
  solo('rover-electro', {
    of: 'rover-electro',
    version: '3.8',
    label: 'support build',
    // First column: Hybrid.
    scores: {
      'Blazing Brilliance': 100,
      'Red Spring': 93,
      'Azure Oath': 92.2,
      'Everbright Polestar': 92.2,
      'Emerald Sentence': 92.1,
      Frostburn: 91.5,
      'Emerald of Genesis': 91.4,
      'Feather Edge': 81.4,
      'Fables of Wisdom': 78,
    },
    skills: ['forte', 'liberation', 'basic'],
    sets: ['Flash of Electric Reflection'],
    mains: 'Electro DMG',
    subs: [...USUAL, 'Resonance Skill DMG', 'ATK'],
    energy: 120,
  }),
  solo('hsin-flare', {
    of: 'hsin',
    version: '3.8',
    label: 'Flare build',
    // Second column: Electro Flare.
    scores: {
      'Blooming Jadehaven': 100,
      'Lethean Elegy': 88.89,
      Stringmaster: 82.78,
      'Whispers of Sirens': 80.98,
      'Freeze Frame': 79.96,
      'Luminous Hymn': 78.02,
      'Forged Dwarf Star': 78.02,
      Augment: 72.26,
      'Cosmic Ripples': 72.2,
      'Radiant Dawn': 70.41,
      'Fusion Accretion': 65.83,
      'Jinzhou Keeper': 64.37,
    },
    skills: ['forte', 'liberation', 'basic'],
    sets: ['Heart of Sworn Vigil'],
    mains: 'Electro DMG',
    subs: [...USUAL, 'Resonance Skill DMG', 'ATK'],
    energy: 110,
    setCrit: { 'Heart of Sworn Vigil': [15, 0] },
  }),
  solo('luuk-herssen', {
    of: 'luuk-herssen',
    version: '3.6',
    scores: {
      "Daybreaker's Spine": 100,
      'Pulsation Bracer': 87.5,
      'Blazing Justice': 84.6,
      "Moongazer's Sigil": 82.4,
      "Verity's Handle": 81.8,
      Tragicomedy: 81.5,
      'Abyss Surges': 75.7,
      'Celestial Spiral': 68.8,
      'Aether Strike': 66.9,
      Stonard: 65.5,
      'Hollow Mirage': 64.7,
      'Legend of Drunken Hero': 63.3,
    },
    skills: ['skill', 'liberation', 'basic'],
    sets: ['Rite of Gilded Revelation'],
    mains: 'Spectro DMG',
    subs: [...USUAL, 'Basic Attack DMG', 'ATK'],
    energy: 125,
  }),
  solo('sigrika', {
    of: 'sigrika',
    version: '3.7',
    scores: {
      'Solsworn Ciphers': 100,
      'Blazing Justice': 85.2,
      'Pulsation Bracer': 82,
      "Verity's Handle": 82,
      "Moongazer's Sigil": 80.9,
      'Abyss Surges': 78.5,
      'Aether Strike': 76.6,
      'Legend of Drunken Hero': 70.6,
    },
    skills: ['forte', 'liberation', 'basic'],
    sets: ['Sound of True Name'],
    mains: {
      cost4: CRIT,
      cost3a: ['ATK%'],
      cost3b: ['ATK%', 'Energy Regen'],
      cost1: ['ATK%'],
    },
    subs: ['Energy Regen', ...CRIT, 'ATK%', 'ATK'],
    // 119 casts everything; past 125, up to 150, it still adds damage.
    energy: 150,
    setCrit: { 'Sound of True Name': [20, 0] },
  }),
  solo('qiuyuan-support', {
    ...QIUYUAN,
    label: 'support build',
    sets: ['Moonlit Clouds'],
  }),
  solo('qiuyuan-echo', {
    ...QIUYUAN,
    label: 'Echo build',
    setNote:
      'Law of Harmony needs only three pieces, and raises Echo Skill damage for the whole team. Fill the other two with Moonlit Clouds.',
    sets: ['Law of Harmony'],
  }),
  solo('ciaccona', {
    of: 'ciaccona',
    version: '3.7',
    scores: {
      'Woodland Aria': 100,
      'Phasic Homogenizer': 87.3,
      'Spectrum Blaster': 84.2,
      'Lux & Umbra': 84.1,
      'The Last Dance': 80.2,
      'Static Mist': 79.3,
      'Romance in Farewell': 72.7,
    },
    skills: ['liberation', 'basic', 'forte'],
    // For a team with an Aero main damage dealer.
    sets: ['Gusts of Welkin'],
    mains: 'Aero DMG',
    subs: [...USUAL, 'ATK'],
    energy: 115,
  }),
  solo('suoming-dps', {
    of: 'suoming',
    version: '3.8',
    label: 'main damage build',
    // Second column: DPS.
    scores: {
      'Unspoken Rue': 100,
      'Red Spring': 95.5,
      'Emerald Sentence': 83.8,
      Frostburn: 83.6,
      'Azure Oath': 83.2,
      'Everbright Polestar': 83.2,
      'Blazing Brilliance': 83.1,
      'Emerald of Genesis': 82.3,
      'Glint of Clouds': 82,
      Lumingloss: 76,
      'Feather Edge': 72,
      'Commando of Conviction': 66.8,
    },
    skills: ['basic', 'forte', 'liberation'],
    sets: ['Heart of Sworn Vigil'],
    mains: 'Electro DMG',
    subs: [...CRIT, 'ATK%', 'Basic Attack DMG', 'ATK'],
    energy: 100,
    setCrit: { 'Heart of Sworn Vigil': [15, 0] },
    // Seal Master, which a Unison team ends early.
    ownCrit: [0, 100],
  }),
  solo('phrolova', {
    of: 'phrolova',
    version: '3.7',
    setNote:
      'It needs only three pieces. Fill the other two with Midnight Veil or Havoc Eclipse.',
    scores: {
      'Lethean Elegy': 100,
      Stringmaster: 78.8,
      'Whispers of Sirens': 77.2,
      'Rime-Draped Sprouts': 74.9,
      'Luminous Hymn': 73.3,
      'Cosmic Ripples': 70.6,
      'Radiant Dawn': 65.5,
      Augment: 64.7,
      'Fusion Accretion': 63.5,
      'Jinzhou Keeper': 62.2,
    },
    skills: ['liberation', 'basic', 'forte'],
    sets: ['Dream of the Lost'],
    mains: 'Havoc DMG',
    subs: [...CRIT, 'ATK%', 'Resonance Skill DMG', 'ATK'],
    energy: 100,
    setCrit: { 'Dream of the Lost': [20, 0] },
    // Octet, at five stacks.
    ownCrit: [0, 25],
  }),
  solo('mortefi', {
    of: 'mortefi',
    version: '3.7',
    setNote:
      'Empyrean Anthem only beats Moonlit Clouds with a 5-star weapon and 9 or 10 crit substats.',
    // No scores: they rate Mortefi's own damage, and the guide puts Static Mist
    // first for what it gives the team.
    weapons: [
      'Static Mist',
      'Spectrum Blaster',
      'The Last Dance',
      'Woodland Aria',
      'Lux & Umbra',
      'Spectral Trigger',
      'Skull Thrasher',
      'Solar Flame',
      'Relativistic Jet',
      'Pistols#26',
    ],
    skills: ['liberation', 'forte', 'basic'],
    sets: ['Moonlit Clouds', 'Empyrean Anthem'],
    mains: 'Fusion DMG',
    subs: [...USUAL, 'ATK'],
    energy: 130,
  }),
  solo('lupa', {
    of: 'lupa',
    version: '3.7',
    scores: {
      'Wildfire Mark': 100,
      'Ages of Harvest': 87.8,
      Kumokiri: 87.3,
      'Verdant Summit': 85.4,
      'Radiance Cleaver': 84.1,
      'Thunderflare Dominion': 83.6,
      'Lustrous Razor': 78.1,
      'Waning Redshift': 75.4,
      'Aureate Zenith': 74,
      Autumntrace: 72.3,
      'Helios Cleaver': 68.9,
      'Meditations on Mercy': 66.6,
    },
    skills: ['liberation', 'intro', 'forte'],
    sets: ['Flaming Clawprint'],
    mains: 'Fusion DMG',
    subs: [...USUAL, 'ATK', 'Resonance Liberation DMG'],
    energy: 130,
  }),
  solo('sanhua', {
    of: 'sanhua',
    version: '3.7',
    // No scores, like Mortefi: Emerald Sentence is first for the team.
    weapons: [
      'Emerald Sentence',
      'Blazing Brilliance',
      'Azure Oath',
      'Everbright Polestar',
      'Unspoken Rue',
      'Frostburn',
      'Red Spring',
      'Glint of Clouds',
      'Emerald of Genesis',
      'Feather Edge',
      'Commando of Conviction',
    ],
    skills: ['forte', 'liberation', 'skill'],
    sets: ['Moonlit Clouds'],
    mains: 'Glacio DMG',
    subs: USUAL,
    energy: 100,
  }),
  solo('buling', {
    of: 'buling',
    version: '3.8',
    weapons: [
      'Stringmaster',
      'Lethean Elegy',
      'Rime-Draped Sprouts',
      'Luminous Hymn',
      'Cosmic Ripples',
      'Waltz in Masquerade',
    ],
    skills: ['forte', 'basic', 'skill'],
    sets: ['Rejuvenating Glow'],
    mains: {
      cost4: CRIT,
      cost3a: ['Electro DMG'],
      cost3b: ['Electro DMG', 'Energy Regen'],
      cost1: ['ATK%'],
    },
    subs: [...USUAL, 'ATK'],
    // 125 to 135 is enough with two Resonance Chain nodes.
    energy: 180,
  }),
  solo('verina', {
    of: 'verina',
    version: '3.6',
    weapons: ['Variation', 'Rectifier#25', 'Call of the Abyss'],
    skills: ['forte', 'liberation', 'skill'],
    sets: ['Rejuvenating Glow'],
    mains: {
      cost4: ['CRIT Rate', 'ATK%'],
      cost3a: ['Energy Regen'],
      cost3b: ['Energy Regen', 'Spectro DMG'],
      cost1: ['ATK%'],
    },
    subs: [...USUAL, 'ATK'],
    energy: 230,
  }),
  solo('lily', {
    of: 'lily',
    version: '3.8',
    weapons: ['Lullaby', 'Cadenza'],
    skills: ['forte', 'intro', 'basic'],
    sets: ['Rejuvenating Glow'],
    mains: {
      cost4: ['HP%'],
      cost3a: ['Energy Regen'],
      cost3b: ['Energy Regen', 'Spectro DMG'],
      cost1: ['HP%'],
    },
    subs: [
      'Energy Regen',
      'CRIT DMG',
      'CRIT Rate',
      'HP%',
      'Heavy Attack DMG',
      'HP',
    ],
    // The number for this set. The main echo adds the last 10 in a fight.
    energy: 250,
  }),
  solo('cantarella', {
    of: 'cantarella',
    version: '3.7',
    scores: {
      'Whispers of Sirens': 100,
      'Rime-Draped Sprouts': 87,
      Stringmaster: 85,
      'Lethean Elegy': 84.5,
      'Luminous Hymn': 82.6,
      'Cosmic Ripples': 82.5,
      'Radiant Dawn': 77.9,
      Augment: 77.8,
      'Fusion Accretion': 71.8,
      'Jinzhou Keeper': 68.4,
    },
    skills: ['forte', 'skill', 'liberation'],
    // The set for Havoc teams, and the Energy Regen given for it.
    sets: ['Midnight Veil'],
    mains: {
      cost4: CRIT,
      cost3a: ['Havoc DMG'],
      cost3b: ['Havoc DMG', 'Energy Regen'],
      cost1: ['ATK%'],
    },
    subs: [...USUAL, 'ATK', 'Basic Attack DMG'],
    energy: 120,
  }),
  solo('roccia', {
    of: 'roccia',
    version: '3.6',
    setNote:
      'Midnight Veil only beats Moonlit Clouds with a 5-star weapon and 9 or 10 crit substats.',
    scores: {
      Tragicomedy: 100,
      'Solsworn Ciphers': 90,
      'Blazing Justice': 88.2,
      "Verity's Handle": 88.1,
      'Pulsation Bracer': 86.6,
      "Moongazer's Sigil": 84.7,
      'Abyss Surges': 81.2,
      'Aether Strike': 72.9,
      'Celestial Spiral': 72.6,
      Stonard: 69.5,
      'Hollow Mirage': 69.2,
      'Legend of Drunken Hero': 66.6,
    },
    skills: ['forte', 'liberation', 'basic'],
    sets: ['Midnight Veil', 'Moonlit Clouds'],
    mains: 'Havoc DMG',
    subs: [...USUAL, 'Heavy Attack DMG', 'ATK'],
    // The number given beside Phrolova.
    energy: 120,
    first:
      'Get Roccia to 70% CRIT Rate first. That gives the whole team the most ATK.',
  }),
  solo('rebecca', {
    of: 'rebecca',
    version: '3.6',
    weapons: [
      'Skull Thrasher',
      'Spectrum Blaster',
      'Static Mist',
      'Phasic Homogenizer',
      'Woodland Aria',
      'The Last Dance',
      'Spectral Trigger',
      'Lux & Umbra',
      'Solar Flame',
      'Pistols#26',
    ],
    // Static Mist has no score here: the guide puts it third for the team, but
    // its 83.3 is only Rebecca's own damage.
    scores: {
      'Skull Thrasher': 100,
      'Spectrum Blaster': 93,
      'Phasic Homogenizer': 90.7,
      'Woodland Aria': 86.3,
      'The Last Dance': 85.8,
      'Spectral Trigger': 85.4,
      'Lux & Umbra': 85.4,
      'Solar Flame': 77.7,
      'Pistols#26': 75.8,
    },
    skills: ['forte', 'liberation', 'basic'],
    sets: ['Moonlit Clouds'],
    mains: 'Electro DMG',
    subs: [...USUAL, 'Basic Attack DMG', 'ATK'],
    // Huntress mode's 30% CRIT DMG is left out: Rebecca soon switches to Guts.
    energy: 118,
  }),
];

export const SOLO_BUILDS: Record<string, Build> = Object.fromEntries(
  LIST.map((b) => [b.id, b]),
);
