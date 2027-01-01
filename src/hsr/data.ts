/**
 * What two published guides say, typed in from the pages. Never fill a gap from
 * memory: no source, not in here. `data.test.ts` checks the shape;
 * `docs/research/hsr-guide-check.md` is the check against the pages.
 *
 * Relic and ornament sets: a guide's first choice, plus any it rates within 5%
 * of that, or lists without a rating as fine for this team. Sets it calls a
 * fallback, or only for another team, are left out.
 */
import type {
  Build,
  Character,
  GuideBuild,
  LightCone,
  Source,
  Team,
} from './types';

const PRYDWEN = 'https://www.prydwen.gg/star-rail/';
const ICY_VEINS = 'https://www.icy-veins.com/honkai-star-rail/';
const CHECKED = '2027-01-01';

const prydwen = (slug: string, updatedOn = '2026-05-31'): Source => ({
  name: 'Prydwen',
  url: `${PRYDWEN}characters/${slug}`,
  checkedOn: CHECKED,
  updatedOn,
});

const icyVeins = (slug: string, updatedOn: string): Source => ({
  name: 'Icy Veins',
  url: `${ICY_VEINS}${slug}-guide-best-builds`,
  checkedOn: CHECKED,
  updatedOn,
});

/** Skill caps and bonus abilities. */
export const SKILL_SOURCE: Source = {
  name: 'HSR Build',
  url: 'https://hsr-build.com/characters/castorice',
  checkedOn: CHECKED,
  updatedOn: CHECKED,
};

export const CHARACTERS: Record<string, Character> = {
  castorice: { name: 'Castorice', path: 'Remembrance' },
  evernight: { name: 'Evernight', path: 'Remembrance' },
  cyrene: { name: 'Cyrene', path: 'Remembrance' },
  hyacine: { name: 'Hyacine', path: 'Remembrance' },
  'silver-wolf-lv-999': { name: 'Silver Wolf LV.999', path: 'Elation' },
  aha: { name: 'Aha', path: 'Elation' },
  'yao-guang': { name: 'Yao Guang', path: 'Elation' },
  pearl: { name: 'Pearl', path: 'Elation' },
  'himeko-nova': { name: 'Himeko Nova', path: 'Erudition' },
  sparkle: { name: 'Sparkle', path: 'Harmony' },
  sunday: { name: 'Sunday', path: 'Harmony' },
  'dan-heng-permansor-terrae': {
    name: 'Dan Heng (Permansor Terrae)',
    path: 'Preservation',
  },
};

const SHOP = 'the Forgotten Hall shop';
const HERTA = "Herta's Store";
const PASS = { from: 'the battle pass', paid: true } as const;

/** Shop stock: icy-veins.com/honkai-star-rail/priceless-jewels and the source
 *  lines in the Icy Veins guides. */
export const LIGHT_CONES: Record<string, LightCone> = {
  'Make Farewells More Beautiful': { path: 'Remembrance' },
  "To Evernight's Stars": { path: 'Remembrance' },
  'The Flower Remembers': { path: 'Remembrance', ...PASS },
  'Sweat Now, Cry Less': { path: 'Remembrance', ...PASS },
  "The Story's Next Page": { path: 'Remembrance' },
  'Victory In a Blink': { path: 'Remembrance', from: SHOP },
  'Long May Rainbows Adorn the Sky': { path: 'Remembrance' },
  'This Love, Forever': { path: 'Remembrance' },
  'Time Woven Into Gold': { path: 'Remembrance' },
  "Memory's Curtain Never Falls": { path: 'Remembrance', from: HERTA },
  'Time Waits for No One': { path: 'other' },
  'Post-Op Conversation': { path: 'other' },
  'Flames Afar': { path: 'other', from: SHOP },

  'Welcome to the Cosmic City': { path: 'Elation' },
  "Today's Good Luck": { path: 'Elation', ...PASS },
  "Mushy Shroomy's Adventures": { path: 'Elation', from: SHOP },
  'Upon the First Echo of "Aha"': { path: 'Elation' },
  'Elation Brimming With Blessings': { path: 'Elation' },
  "See You at the World's End!": { path: 'Elation' },
  'When She Decided to See': { path: 'Elation' },
  Sneering: { path: 'Elation' },
  'Colors for Tomorrow': { path: 'Elation' },
  'Until the Flowers Bloom Again': { path: 'Elation' },

  'A Star That Lights the Night': { path: 'Erudition' },
  'Into the Unreachable Veil': { path: 'Erudition' },
  'Night on the Milky Way': { path: 'Erudition' },
  'Before Dawn': { path: 'Erudition' },
  "Geniuses' Repose": { path: 'Erudition' },
  'Today Is Another Peaceful Day': { path: 'Erudition', ...PASS },
  'The Day The Cosmos Fell': { path: 'Erudition', from: SHOP },
  'The Seriousness of Breakfast': { path: 'Erudition', from: SHOP },

  'Shine Bright Like Her': { path: 'Harmony' },
  'Dance! Dance! Dance!': { path: 'Harmony' },
  'A Grounded Ascent': { path: 'Harmony' },
  'Earthly Escapade': { path: 'Harmony' },
  "But the Battle Isn't Over": { path: 'Harmony' },
  'Planetary Rendezvous': { path: 'Harmony' },
  'Past and Future': { path: 'Harmony', from: SHOP },

  'Though Worlds Apart': { path: 'Preservation' },
  'Journey, Forever Peaceful': { path: 'Preservation', ...PASS },
  'Thus Burns the Dawn': { path: 'other' },
  'Day One of My New Life': { path: 'Preservation' },
  'Trend of the Universal Market': { path: 'Preservation' },
  'Moment of Victory': { path: 'Preservation' },
  'We Are Wildfire': { path: 'Preservation', from: SHOP },
  'Texture of Memories': { path: 'Preservation', from: HERTA },
};

export const RELIC_SETS = [
  'Poet of Mourning Collapse',
  'World-Remaking Deliverer',
  'Warrior Goddess of Sun and Thunder',
  'Ever-Glorious Magical Girl',
  'Dreamlit Actor',
  'Diviner of Distant Reach',
  'As Navigator Isee Sees It',
  "Sacerdos' Relived Ordeal",
  'Self-Enshrouded Recluse',
];

export const ORNAMENT_SETS = [
  "Bone Collection's Serene Demesne",
  'Arcadia of Woven Dreams',
  'The Wondrous BananAmusement Park',
  'Sprightly Vonwacq',
  'Amphoreus, The Eternal Land',
  'Giant Tree of Rapt Brooding',
  'Punklorde Stage Zero',
  "God's Moment of Joy",
  'Broken Keel',
  'Lushaka, the Sunken Seas',
  'City of Converging Stars',
  'Fallen Star Anchorage',
  'Rutilant Arena',
  'Sigonia, the Unclaimed Desolation',
  'Penacony, Land of the Dreams',
  'Fleet of the Ageless',
];

const build = (
  id: string,
  guides: [GuideBuild, GuideBuild],
  more: Pick<Build, 'note' | 'speedWhy'> = {},
): Build => ({ id, characterKey: id, guides, ...more });

const LIST: Build[] = [
  /* ---------- Castorice team ---------- */
  build(
    'castorice',
    [
      {
        source: prydwen('castorice'),
        lightCones: [
          'Make Farewells More Beautiful',
          'The Flower Remembers',
          'Sweat Now, Cry Less',
          'Time Waits for No One',
          "The Story's Next Page",
          'Post-Op Conversation',
          'Victory In a Blink',
        ],
        topSkills: ['memoSkill', 'memoTalent', 'ultimate', 'talent'],
        relicSets: ['Poet of Mourning Collapse'],
        ornamentSets: [
          "Bone Collection's Serene Demesne",
          'Arcadia of Woven Dreams',
        ],
        mainStats: {
          body: ['CRIT DMG', 'HP%'],
          feet: ['HP%'],
          sphere: ['HP%', 'Quantum DMG'],
          rope: ['HP%'],
        },
        speed: { under: 95 },
        subStats: ['CRIT DMG', 'CRIT Rate', 'HP%'],
      },
      {
        source: icyVeins('castorice', '2026-04-14'),
        lightCones: [
          'Make Farewells More Beautiful',
          "To Evernight's Stars",
          'The Flower Remembers',
          'Sweat Now, Cry Less',
          "The Story's Next Page",
          'Victory In a Blink',
          'Flames Afar',
        ],
        topSkills: ['memoSkill', 'memoTalent', 'ultimate'],
        relicSets: ['Poet of Mourning Collapse'],
        ornamentSets: [
          "Bone Collection's Serene Demesne",
          'Arcadia of Woven Dreams',
        ],
        mainStats: {
          body: ['CRIT DMG', 'CRIT Rate'],
          feet: ['HP%'],
          sphere: ['HP%', 'Quantum DMG'],
          rope: ['HP%'],
        },
        // Its table says "95 or less", but it quotes the set's text: under 95.
        speed: { under: 95 },
        subStats: ['CRIT DMG', 'CRIT Rate', 'HP%'],
      },
    ],
    {
      speedWhy:
        'Her relic set gives its biggest CRIT Rate bonus when her Speed is under 95 as the fight starts. Most characters want more Speed. She is the exception.',
    },
  ),
  build('evernight', [
    {
      source: prydwen('march-7th-evernight'),
      lightCones: [
        "To Evernight's Stars",
        'Make Farewells More Beautiful',
        'Sweat Now, Cry Less',
        'The Flower Remembers',
        "The Story's Next Page",
        'Time Waits for No One',
        "Memory's Curtain Never Falls",
      ],
      topSkills: ['ultimate', 'memoSkill', 'skill'],
      relicSets: ['World-Remaking Deliverer'],
      ornamentSets: [
        "Bone Collection's Serene Demesne",
        'Arcadia of Woven Dreams',
      ],
      mainStats: {
        body: ['CRIT DMG'],
        feet: ['HP%', 'Speed'],
        sphere: ['Ice DMG', 'HP%'],
        rope: ['HP%', 'Energy Regen'],
      },
      speed: { min: 99 },
      subStats: ['CRIT Rate', 'CRIT DMG', 'HP%', 'Speed'],
    },
    {
      source: icyVeins('evernight', '2025-09-22'),
      lightCones: [
        "To Evernight's Stars",
        'Make Farewells More Beautiful',
        'Long May Rainbows Adorn the Sky',
        'Sweat Now, Cry Less',
        'The Flower Remembers',
        "Memory's Curtain Never Falls",
      ],
      topSkills: ['memoSkill', 'ultimate', 'skill'],
      relicSets: ['World-Remaking Deliverer'],
      ornamentSets: [
        "Bone Collection's Serene Demesne",
        'The Wondrous BananAmusement Park',
        'Arcadia of Woven Dreams',
      ],
      mainStats: {
        body: ['CRIT DMG'],
        feet: ['HP%', 'Speed'],
        sphere: ['Ice DMG', 'HP%'],
        rope: ['HP%', 'Energy Regen'],
      },
      speed: { min: 110, text: '110+, or 137+ with Speed on her feet relic' },
      subStats: ['CRIT Rate', 'Speed', 'CRIT DMG', 'HP%'],
    },
  ]),
  build(
    'cyrene',
    [
      {
        source: prydwen('cyrene'),
        lightCones: [
          'This Love, Forever',
          'Long May Rainbows Adorn the Sky',
          "Memory's Curtain Never Falls",
        ],
        topSkills: ['memoSkill', 'skill', 'talent', 'ultimate'],
        relicSets: ['World-Remaking Deliverer'],
        ornamentSets: ['Sprightly Vonwacq', 'Amphoreus, The Eternal Land'],
        mainStats: {
          body: ['HP%', 'CRIT DMG'],
          feet: ['Speed'],
          sphere: ['HP%', 'Ice DMG'],
          rope: ['HP%'],
        },
        speed: { min: 180 },
        subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'HP%'],
      },
      {
        source: icyVeins('cyrene', '2025-11-04'),
        lightCones: [
          'This Love, Forever',
          'Long May Rainbows Adorn the Sky',
          'Time Woven Into Gold',
          "To Evernight's Stars",
          "Memory's Curtain Never Falls",
          'Sweat Now, Cry Less',
          'The Flower Remembers',
          'Make Farewells More Beautiful',
        ],
        topSkills: ['memoSkill', 'skill', 'ultimate'],
        relicSets: ['World-Remaking Deliverer'],
        ornamentSets: ['Amphoreus, The Eternal Land', 'Sprightly Vonwacq'],
        mainStats: {
          body: ['HP%', 'CRIT DMG'],
          feet: ['Speed'],
          sphere: ['Ice DMG', 'HP%'],
          rope: ['HP%'],
        },
        speed: { min: 180 },
        subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'HP%'],
      },
    ],
    {
      // Prydwen puts this mix first and the full set second.
      note: {
        part: 'relics',
        text: 'Two pieces each from two Speed sets also counts. Both guides accept that.',
      },
    },
  ),
  build('hyacine', [
    {
      source: prydwen('hyacine'),
      lightCones: [
        'Long May Rainbows Adorn the Sky',
        "Memory's Curtain Never Falls",
        "The Story's Next Page",
      ],
      topSkills: ['ultimate', 'memoTalent', 'skill'],
      relicSets: ['Warrior Goddess of Sun and Thunder'],
      // Amphoreus is only for teams without Castorice.
      ornamentSets: ['Giant Tree of Rapt Brooding'],
      mainStats: {
        body: ['Outgoing Healing', 'HP%'],
        feet: ['Speed'],
        sphere: ['HP%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 200, inBattle: true },
      subStats: ['Speed', 'HP%', 'CRIT DMG', 'Effect RES'],
    },
    {
      source: icyVeins('hyacine', '2025-11-03'),
      lightCones: [
        'Long May Rainbows Adorn the Sky',
        "The Story's Next Page",
        "To Evernight's Stars",
        'This Love, Forever',
        "Memory's Curtain Never Falls",
        'Make Farewells More Beautiful',
      ],
      topSkills: ['memoTalent', 'skill', 'ultimate'],
      relicSets: ['Warrior Goddess of Sun and Thunder'],
      ornamentSets: ['Giant Tree of Rapt Brooding'],
      mainStats: {
        body: ['Outgoing Healing', 'HP%'],
        feet: ['Speed', 'HP%'],
        sphere: ['HP%'],
        rope: ['Energy Regen'],
      },
      // "180 minimum, ideally 200+ in combat": the ideal is the target.
      speed: {
        min: 200,
        inBattle: true,
        text: 'at least 180, ideally 200 or more',
      },
      subStats: ['Speed', 'HP%', 'CRIT DMG'],
    },
  ]),

  /* ---------- Silver Wolf LV.999 team ---------- */
  build(
    'silver-wolf-lv-999',
    [
      {
        source: prydwen('silver-wolf-lv-999', '2026-11-26'),
        lightCones: [
          'Welcome to the Cosmic City',
          "Today's Good Luck",
          "Mushy Shroomy's Adventures",
        ],
        topSkills: ['basic', 'elation', 'talent', 'ultimate'],
        relicSets: ['Ever-Glorious Magical Girl'],
        ornamentSets: ['Punklorde Stage Zero'],
        mainStats: {
          body: ['CRIT Rate'],
          feet: ['Speed'],
          sphere: 'any',
          rope: 'any',
        },
        speed: { min: 160, text: '160 to 200 or more' },
        subStats: ['Speed', 'CRIT Rate', 'CRIT DMG'],
      },
      {
        source: icyVeins('silver-wolf-lv-999', '2026-12-03'),
        lightCones: [
          'Welcome to the Cosmic City',
          "Mushy Shroomy's Adventures",
          "Today's Good Luck",
        ],
        topSkills: ['basic', 'elation', 'talent'],
        relicSets: ['Ever-Glorious Magical Girl'],
        ornamentSets: ['Punklorde Stage Zero'],
        mainStats: {
          body: ['CRIT Rate'],
          feet: ['Speed'],
          sphere: ['HP%', 'DEF%'],
          rope: ['HP%', 'DEF%'],
        },
        speed: { min: 160 },
        subStats: ['Speed', 'CRIT Rate', 'CRIT DMG'],
      },
    ],
    {
      note: {
        part: 'ornaments',
        text: 'Prydwen says any main stat works here. Icy Veins picks HP% or DEF%.',
      },
    },
  ),
  build('aha', [
    {
      source: prydwen('aha', '2026-12-23'),
      lightCones: [
        'Upon the First Echo of "Aha"',
        "Mushy Shroomy's Adventures",
      ],
      topSkills: ['talent', 'skill', 'elation'],
      // Diviner is left out: Yao Guang wears it, and it does not stack.
      relicSets: ['Dreamlit Actor'],
      ornamentSets: ["God's Moment of Joy", 'Broken Keel'],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['HP%', 'DEF%'],
      },
      speed: { min: 150 },
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG'],
    },
    {
      source: icyVeins('aeon-aha', '2026-10-05'),
      lightCones: [
        'Upon the First Echo of "Aha"',
        "Mushy Shroomy's Adventures",
        'Elation Brimming With Blessings',
        "See You at the World's End!",
      ],
      topSkills: ['skill', 'talent', 'elation'],
      relicSets: ['Dreamlit Actor'],
      ornamentSets: ["God's Moment of Joy", 'Sprightly Vonwacq'],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['HP%', 'DEF%'],
      },
      speed: { min: 160 },
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG'],
    },
  ]),
  build('yao-guang', [
    {
      source: prydwen('yao-guang', '2026-06-15'),
      lightCones: ['When She Decided to See', "Mushy Shroomy's Adventures"],
      topSkills: ['skill', 'ultimate', 'talent'],
      relicSets: ['Diviner of Distant Reach'],
      ornamentSets: [
        'Lushaka, the Sunken Seas',
        'Sprightly Vonwacq',
        "God's Moment of Joy",
        'Broken Keel',
      ],
      mainStats: {
        body: ['CRIT DMG', 'CRIT Rate'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 160, text: '160 to 200' },
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG'],
    },
    {
      source: icyVeins('yao-guang', '2026-02-12'),
      lightCones: [
        'When She Decided to See',
        "Mushy Shroomy's Adventures",
        "Today's Good Luck",
        'Sneering',
      ],
      topSkills: ['ultimate', 'elation', 'skill'],
      relicSets: ['Diviner of Distant Reach'],
      ornamentSets: ['Lushaka, the Sunken Seas'],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: {
        min: 160,
        text: '160+, or 180+ with her signature light cone',
      },
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG'],
    },
  ]),
  build('pearl', [
    {
      source: prydwen('pearl', '2026-11-26'),
      lightCones: [
        'Colors for Tomorrow',
        'When She Decided to See',
        'Until the Flowers Bloom Again',
        "Mushy Shroomy's Adventures",
      ],
      topSkills: ['elation', 'ultimate', 'basic'],
      relicSets: ['Dreamlit Actor'],
      ornamentSets: [
        'Broken Keel',
        'Sprightly Vonwacq',
        "God's Moment of Joy",
        'City of Converging Stars',
      ],
      mainStats: {
        body: ['Outgoing Healing', 'DEF%'],
        feet: ['Speed'],
        sphere: ['DEF%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 160, text: '160 to 180' },
      subStats: ['Speed', 'DEF%'],
    },
    {
      source: icyVeins('pearl', '2026-09-27'),
      lightCones: [
        'Colors for Tomorrow',
        'Until the Flowers Bloom Again',
        "Mushy Shroomy's Adventures",
      ],
      topSkills: ['ultimate', 'talent', 'elation'],
      relicSets: ['Dreamlit Actor'],
      // Lushaka is left out: it says it only suits a team with Sparxie.
      ornamentSets: ['Sprightly Vonwacq', 'Broken Keel'],
      mainStats: {
        body: ['Outgoing Healing', 'DEF%'],
        feet: ['Speed'],
        sphere: ['DEF%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 160 },
      subStats: ['Speed', 'DEF%', 'Effect RES'],
    },
  ]),

  /* ---------- Himeko Nova team ---------- */
  build('himeko-nova', [
    {
      source: prydwen('himeko-nova', '2026-07-24'),
      lightCones: [
        'A Star That Lights the Night',
        'Into the Unreachable Veil',
        'Night on the Milky Way',
        'Today Is Another Peaceful Day',
        'The Day The Cosmos Fell',
        'The Seriousness of Breakfast',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],
      relicSets: ['As Navigator Isee Sees It'],
      ornamentSets: [
        'Fallen Star Anchorage',
        'The Wondrous BananAmusement Park',
        'Rutilant Arena',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['ATK%', 'Speed'],
        sphere: ['ATK%', 'Fire DMG'],
        rope: ['ATK%'],
      },
      speed: { text: 'no extra Speed is best' },
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%', 'Speed'],
    },
    {
      source: icyVeins('himeko-nova', '2026-06-02'),
      lightCones: [
        'A Star That Lights the Night',
        'Night on the Milky Way',
        'Into the Unreachable Veil',
        'Before Dawn',
        'Today Is Another Peaceful Day',
        "Geniuses' Repose",
        'The Day The Cosmos Fell',
        'The Seriousness of Breakfast',
      ],
      // It also ties "Assist Skill" for first, which is not one of the skills
      // you level.
      topSkills: ['talent', 'ultimate'],
      relicSets: ['As Navigator Isee Sees It'],
      // Sigonia is left out: only for Pure Fiction.
      ornamentSets: [
        'Fallen Star Anchorage',
        'The Wondrous BananAmusement Park',
        'Rutilant Arena',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Fire DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: { min: 111 },
      subStats: ['CRIT Rate', 'CRIT DMG', 'Speed', 'ATK%'],
    },
  ]),
  build('sparkle', [
    {
      source: prydwen('sparkle'),
      lightCones: [
        'Shine Bright Like Her',
        'Dance! Dance! Dance!',
        'A Grounded Ascent',
        'Earthly Escapade',
        "But the Battle Isn't Over",
      ],
      topSkills: ['skill', 'ultimate', 'talent'],
      relicSets: ["Sacerdos' Relived Ordeal"],
      // Penacony is left out: only when the team shares her element.
      ornamentSets: ['Lushaka, the Sunken Seas', 'Broken Keel'],
      mainStats: {
        body: ['CRIT DMG'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: {
        min: 167,
        text: '167 to 200, depending on her relics and light cone',
      },
      subStats: ['Speed', 'CRIT DMG', 'HP%', 'DEF%', 'Effect RES'],
    },
    {
      source: icyVeins('sparkle', '2025-07-19'),
      lightCones: [
        'A Grounded Ascent',
        'Earthly Escapade',
        'Dance! Dance! Dance!',
        "But the Battle Isn't Over",
        'Planetary Rendezvous',
        'Past and Future',
      ],
      topSkills: ['skill', 'ultimate', 'talent'],
      relicSets: ["Sacerdos' Relived Ordeal"],
      ornamentSets: ['Lushaka, the Sunken Seas', 'Broken Keel'],
      mainStats: {
        body: ['CRIT DMG'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 150 },
      subStats: ['Speed', 'CRIT DMG'],
    },
  ]),
  build('sunday', [
    {
      source: prydwen('sunday'),
      lightCones: [
        'A Grounded Ascent',
        "But the Battle Isn't Over",
        'Past and Future',
        'Dance! Dance! Dance!',
      ],
      topSkills: ['skill', 'ultimate', 'talent'],
      relicSets: ["Sacerdos' Relived Ordeal"],
      // Penacony is left out: only when the team shares his element.
      ornamentSets: [
        'Lushaka, the Sunken Seas',
        'Broken Keel',
        'Fleet of the Ageless',
      ],
      mainStats: {
        body: ['CRIT DMG'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: { text: '1 less than your main damage dealer' },
      subStats: ['Speed', 'CRIT DMG', 'Effect RES', 'DEF%', 'HP%'],
    },
    {
      source: icyVeins('sunday', '2025-07-07'),
      lightCones: [
        'A Grounded Ascent',
        "But the Battle Isn't Over",
        'Dance! Dance! Dance!',
        'Past and Future',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],
      relicSets: ["Sacerdos' Relived Ordeal"],
      ornamentSets: ['Lushaka, the Sunken Seas', 'Broken Keel'],
      mainStats: {
        body: ['CRIT DMG'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: { text: '1 less than your main damage dealer' },
      subStats: ['Speed', 'CRIT DMG'],
    },
  ]),
  build('dan-heng-permansor-terrae', [
    {
      source: prydwen('dan-heng-permansor-terrae'),
      lightCones: [
        'Though Worlds Apart',
        'Journey, Forever Peaceful',
        'Thus Burns the Dawn',
        'Day One of My New Life',
        'Trend of the Universal Market',
      ],
      topSkills: ['skill', 'ultimate', 'talent'],
      relicSets: ['Self-Enshrouded Recluse'],
      ornamentSets: [
        'Lushaka, the Sunken Seas',
        'City of Converging Stars',
        'Penacony, Land of the Dreams',
        'Broken Keel',
        'Fleet of the Ageless',
      ],
      mainStats: {
        body: ['ATK%'],
        feet: ['Speed', 'ATK%'],
        sphere: ['ATK%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 134 },
      subStats: ['Speed', 'ATK%', 'Effect RES'],
    },
    {
      source: icyVeins('dan-heng-permansor-terrae', '2025-10-01'),
      lightCones: [
        'Though Worlds Apart',
        'Journey, Forever Peaceful',
        'Day One of My New Life',
        'Moment of Victory',
        'We Are Wildfire',
        'Texture of Memories',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],
      relicSets: ['Self-Enshrouded Recluse'],
      ornamentSets: [
        'Lushaka, the Sunken Seas',
        'Penacony, Land of the Dreams',
      ],
      mainStats: {
        body: ['ATK%'],
        feet: ['Speed', 'ATK%'],
        sphere: ['ATK%', 'Physical DMG'],
        rope: ['ATK%', 'Energy Regen'],
      },
      speed: { min: 134 },
      subStats: ['ATK%', 'Speed'],
    },
  ]),
];

export const BUILDS: Record<string, Build> = Object.fromEntries(
  LIST.map((b) => [b.id, b]),
);

/** The most used team in each fight, in Prydwen's default order: teams without
 *  extra copies of limited characters. */
const moc = (team: Pick<Team, 'id' | 'name' | 'rating' | 'members'>): Team => ({
  ...team,
  mode: 'Memory of Chaos',
  season: 'Echo of Darkness',
  sample: 15026,
  // allthings.how/honkai-star-rail-4-8-memory-of-chaos
  reviewBy: '2027-01-25',
  source: {
    name: 'Prydwen player data',
    url: `${PRYDWEN}memory-of-chaos`,
    checkedOn: CHECKED,
    updatedOn: '2026-12-30',
  },
});

export const TEAMS: Team[] = [
  moc({
    id: 'castorice',
    name: 'Castorice team',
    rating: 'Most used in fight 2',
    members: ['castorice', 'evernight', 'cyrene', 'hyacine'],
  }),
  moc({
    id: 'silver-wolf',
    name: 'Silver Wolf LV.999 team',
    rating: 'Most used in fight 3',
    members: ['silver-wolf-lv-999', 'aha', 'yao-guang', 'pearl'],
  }),
  moc({
    id: 'himeko-nova',
    name: 'Himeko Nova team',
    rating: 'Most used in fight 1',
    members: ['himeko-nova', 'sparkle', 'sunday', 'dan-heng-permansor-terrae'],
  }),
];
