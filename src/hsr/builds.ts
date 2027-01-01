/**
 * What two published guides say about each character, typed in from the pages.
 * Never fill a gap from memory: no source, not in here. `data.test.ts` checks
 * the shape; `docs/research/hsr-guide-check.md` is the check against the pages.
 *
 * Relic and ornament sets: a guide's first choice, plus any it rates within 5%
 * of that, or lists without a rating as fine for this team. Sets it calls a
 * fallback, or only for another team, are left out. An empty `speed` means the
 * guide gives no number.
 */
import type { Build, GuideBuild, Source } from './types';

const PRYDWEN = 'https://www.prydwen.gg/star-rail/';
const ICY_VEINS = 'https://www.icy-veins.com/honkai-star-rail/';
export const CHECKED = '2027-01-01';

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

/** HSR Build rewords Prydwen's guide, so it stands in for Prydwen here. */
const hsrBuild = (slug: string, updatedOn = '2026-12-19'): Source => ({
  name: 'HSR Build',
  url: `https://hsr-build.com/characters/${slug}/build`,
  checkedOn: CHECKED,
  updatedOn,
});

/** Icy Veins has no guide for this character yet. */
const eneba = (slug: string, updatedOn: string): Source => ({
  name: 'Eneba',
  url: `https://www.eneba.com/hub/honkai-star-rail/${slug}/`,
  checkedOn: CHECKED,
  updatedOn,
});

/** Read a day after the others. */
const hsrBuildNew = (slug: string): Source => ({
  ...hsrBuild(slug, '2027-01-01'),
  checkedOn: '2027-01-02',
});
const hsrBuildJan2 = (slug: string, updatedOn?: string): Source => ({
  ...hsrBuild(slug, updatedOn),
  checkedOn: '2027-01-02',
});
const enebaNew = (slug: string, updatedOn: string): Source => ({
  ...eneba(slug, updatedOn),
  checkedOn: '2027-01-02',
});
const icyVeinsNew = (slug: string, updatedOn: string): Source => ({
  ...icyVeins(slug, updatedOn),
  checkedOn: '2027-01-02',
});

const build = (
  id: string,
  guides: [GuideBuild, GuideBuild],
  more: Pick<Build, 'note' | 'speedWhy'> = {},
): Build => ({ id, characterKey: id, guides, ...more });

export const LIST: Build[] = [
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

  /* ---------- Elation teams ---------- */
  build('evanescia', [
    {
      source: hsrBuild('evanescia'),
      lightCones: [
        'Until the Flowers Bloom Again',
        "Today's Good Luck",
        'Dazzled by a Flowery World',
        "Mushy Shroomy's Adventures",
        'Tomorrow, Together',
      ],
      topSkills: ['talent', 'elation', 'skill', 'ultimate'],
      relicSets: ['Ever-Glorious Magical Girl'],
      ornamentSets: ['Punklorde Stage Zero'],
      mainStats: {
        body: ['CRIT DMG'],
        feet: 'any',
        sphere: 'any',
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['CRIT Rate', 'CRIT DMG'],
    },
    {
      source: icyVeins('evanescia', '2026-11-25'),

      // See You at the World's End! is left out: it needs Aha on the team.
      lightCones: [
        'Until the Flowers Bloom Again',
        "Today's Good Luck",
        'Dazzled by a Flowery World',
        "Mushy Shroomy's Adventures",
        'Tomorrow, Together',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],

      // Wavestrider is left out: it calls it worse. Sigonia is for Pure Fiction.
      relicSets: ['Ever-Glorious Magical Girl'],
      ornamentSets: ['Punklorde Stage Zero'],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['Speed', 'ATK%'],
        sphere: ['ATK%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 150 },
      subStats: ['CRIT Rate', 'CRIT DMG', 'Speed', 'ATK%'],
    },
  ]),
  build('sparxie', [
    {
      source: hsrBuild('sparxie'),
      lightCones: [
        'Dazzled by a Flowery World',
        "Today's Good Luck",
        "Mushy Shroomy's Adventures",
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: ['Ever-Glorious Magical Girl', 'Scholar Lost in Erudition'],
      ornamentSets: [
        'Tengoku@Livestream',
        'The Wondrous BananAmusement Park',
        'Izumo Gensei and Takama Divine Realm',
      ],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['ATK%'],
        sphere: ['ATK%'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['ATK%', 'CRIT Rate', 'CRIT DMG'],
    },
    {
      source: icyVeins('sparxie', '2026-12-03'),
      lightCones: [
        'Dazzled by a Flowery World',
        "Mushy Shroomy's Adventures",
        "Today's Good Luck",
      ],
      topSkills: ['elation', 'talent', 'skill', 'basic', 'ultimate'],
      relicSets: ['Ever-Glorious Magical Girl'],
      ornamentSets: [
        'Tengoku@Livestream',
        'Izumo Gensei and Takama Divine Realm',
      ],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['ATK%', 'Speed'],
        sphere: ['ATK%'],
        rope: ['ATK%', 'Energy Regen'],
      },
      speed: { text: 'either no extra Speed, or 134 or more' },
      subStats: ['CRIT Rate', 'CRIT DMG', 'Speed', 'ATK%'],
    },
  ]),
  build(
    'trailblazer-elation',
    [
      {
        source: hsrBuild('trailblazer-elation'),
        lightCones: [
          'When She Decided to See',
          'Elation Brimming With Blessings',
          "Mushy Shroomy's Adventures",
          'Tomorrow, Together',
        ],
        topSkills: ['ultimate', 'elation', 'talent'],
        relicSets: [
          'Diviner of Distant Reach',
          'Eagle of Twilight Line',
          'Messenger Traversing Hackerspace',
        ],
        ornamentSets: [
          'Sprightly Vonwacq',
          'City of Converging Stars',
          'Broken Keel',
          'Lushaka, the Sunken Seas',
        ],
        mainStats: {
          body: ['CRIT Rate', 'HP%', 'DEF%'],
          feet: ['Speed'],
          sphere: ['HP%', 'DEF%', 'ATK%'],
          rope: ['Energy Regen'],
        },
        speed: {},
        subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'HP%'],
      },
      {
        source: icyVeins('elation-trailblazer', '2026-04-21'),
        lightCones: [
          'Elation Brimming With Blessings',
          "Mushy Shroomy's Adventures",
          'When She Decided to See',
        ],
        topSkills: ['ultimate', 'skill', 'talent'],
        relicSets: [
          'Eagle of Twilight Line',
          'Diviner of Distant Reach',
          'Ever-Glorious Magical Girl',
        ],
        ornamentSets: ['Sprightly Vonwacq', 'Lushaka, the Sunken Seas'],
        mainStats: {
          body: ['CRIT Rate', 'CRIT DMG', 'ATK%', 'HP%', 'DEF%'],
          feet: ['Speed'],
          sphere: ['ATK%', 'HP%', 'DEF%'],
          rope: ['Energy Regen'],
        },
        speed: { min: 160 },
        subStats: ['CRIT Rate', 'CRIT DMG', 'Speed', 'ATK%'],
      },
    ],
    {
      note: {
        part: 'relics',
        text: 'If Yao Guang already wears Diviner of Distant Reach, pick the other set. Its team bonus does not stack.',
      },
    },
  ),

  /* ---------- Firefly teams ---------- */
  build('firefly', [
    {
      source: hsrBuild('firefly'),
      lightCones: [
        'Whereabouts Should Dreams Rest',
        'Thus Burns the Dawn',
        'On the Fall of an Aeon',
        'Indelible Promise',
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: [
        'Iron Cavalry Against the Scourge',
        'Thief of Shooting Meteor',
      ],
      ornamentSets: [
        'Forge of the Kalpagni Lantern',
        'Talia: Kingdom of Banditry',
      ],
      mainStats: {
        body: ['ATK%'],
        feet: ['Speed'],
        sphere: ['ATK%'],
        rope: ['Break Effect'],
      },
      speed: {
        min: 210,
        inBattle: true,
        text: '210 during a fight, with every bonus',
      },
      subStats: ['Speed', 'Break Effect', 'ATK%'],
    },
    {
      source: icyVeins('firefly', '2026-04-19'),
      lightCones: [
        'Whereabouts Should Dreams Rest',
        'Indelible Promise',
        'On the Fall of an Aeon',
      ],
      topSkills: ['ultimate', 'skill', 'talent'],

      // Thief is left out: it does not recommend it.
      relicSets: ['Iron Cavalry Against the Scourge'],
      ornamentSets: ['Forge of the Kalpagni Lantern'],
      mainStats: {
        body: ['ATK%'],
        feet: ['Speed'],
        sphere: ['ATK%'],
        rope: ['Break Effect'],
      },
      speed: {
        min: 154,
        text: '154 or more on the character page, which should reach 210 during her Ultimate',
      },
      subStats: ['Speed', 'Break Effect', 'ATK%'],
    },
  ]),
  build('fugue', [
    {
      source: hsrBuild('fugue'),
      lightCones: [
        'Long Road Leads Home',
        'Lies Dance on the Breeze',
        'Resolution Shines As Pearls of Sweat',
        'Solitary Healing',
        'Before the Tutorial Mission Starts',
      ],
      topSkills: ['talent', 'skill', 'ultimate', 'basic'],
      relicSets: [
        'Iron Cavalry Against the Scourge',
        'Thief of Shooting Meteor',
        'Eagle of Twilight Line',
      ],
      ornamentSets: [
        'Forge of the Kalpagni Lantern',
        'Talia: Kingdom of Banditry',
        'Sprightly Vonwacq',
        'Lushaka, the Sunken Seas',
      ],
      mainStats: {
        body: ['Effect Hit Rate'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Break Effect', 'Energy Regen'],
      },
      speed: {},
      subStats: ['Effect Hit Rate', 'Break Effect', 'Speed', 'HP%', 'DEF%'],
    },
    {
      source: icyVeins('fugue', '2025-11-15'),
      lightCones: [
        'Long Road Leads Home',
        'Never Forget Her Flame',
        'Lies Dance on the Breeze',
        'Holiday Thermae Escapade',
        'Resolution Shines As Pearls of Sweat',
        'Solitary Healing',
        'Fermata',
      ],
      topSkills: ['talent', 'skill', 'basic'],

      // Thief is left out: it does not recommend it.
      relicSets: ['Iron Cavalry Against the Scourge'],
      ornamentSets: [
        'Forge of the Kalpagni Lantern',
        'Talia: Kingdom of Banditry',
      ],
      mainStats: {
        body: ['Effect Hit Rate', 'HP%', 'DEF%'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen', 'Break Effect'],
      },
      speed: { min: 160 },
      subStats: ['Speed', 'Break Effect', 'Effect Hit Rate'],
    },
  ]),
  build('the-dahlia', [
    {
      source: hsrBuild('the-dahlia'),
      lightCones: [
        'Never Forget Her Flame',
        'Long Road Leads Home',
        'Lies Dance on the Breeze',
        'Resolution Shines As Pearls of Sweat',
        'Holiday Thermae Escapade',
        'Before the Tutorial Mission Starts',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],
      relicSets: [
        'Iron Cavalry Against the Scourge',
        'Thief of Shooting Meteor',
        "Sacerdos' Relived Ordeal",
        'Eagle of Twilight Line',
      ],
      ornamentSets: [
        'Forge of the Kalpagni Lantern',
        'Talia: Kingdom of Banditry',
        'Lushaka, the Sunken Seas',
      ],
      mainStats: {
        body: ['HP%', 'Effect Hit Rate'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen', 'Break Effect'],
      },
      speed: {},
      subStats: ['Speed', 'Break Effect', 'HP%', 'DEF%', 'Effect RES'],
    },
    {
      source: icyVeins('the-dahlia', '2025-12-01'),
      lightCones: [
        'Never Forget Her Flame',
        'Long Road Leads Home',
        'Lies Dance on the Breeze',
        'Holiday Thermae Escapade',
        'Resolution Shines As Pearls of Sweat',
        'Solitary Healing',
        'Fermata',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],

      // Thief is left out: it calls it worse.
      relicSets: ['Iron Cavalry Against the Scourge'],
      ornamentSets: ['Forge of the Kalpagni Lantern'],
      mainStats: {
        body: ['HP%', 'DEF%'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Break Effect'],
      },
      speed: { min: 140 },
      subStats: ['Speed', 'Break Effect'],
    },
  ]),
  build('lingsha', [
    {
      source: hsrBuild('lingsha'),
      lightCones: [
        'Scent Alone Stays True',
        'Quid Pro Quo',
        'Post-Op Conversation',
        'What Is Real?',
        "Unto Tomorrow's Morrow",
      ],
      topSkills: ['ultimate', 'talent', 'skill'],
      relicSets: [
        'Iron Cavalry Against the Scourge',
        'Warrior Goddess of Sun and Thunder',
        'Thief of Shooting Meteor',
        'Passerby of Wandering Cloud',
      ],
      ornamentSets: [
        'Forge of the Kalpagni Lantern',
        'Talia: Kingdom of Banditry',
        'Sprightly Vonwacq',
        'Fleet of the Ageless',
        'Broken Keel',
        'Penacony, Land of the Dreams',
        'Lushaka, the Sunken Seas',
        'Giant Tree of Rapt Brooding',
      ],
      mainStats: {
        body: ['Outgoing Healing'],
        feet: ['Speed'],
        sphere: ['ATK%'],
        rope: ['Energy Regen', 'Break Effect'],
      },
      speed: {},
      subStats: ['Speed', 'Break Effect', 'ATK%'],
    },
    {
      source: icyVeins('lingsha', '2026-12-02'),
      lightCones: [
        'Echoes of the Coffin',
        'Scent Alone Stays True',
        'Night of Fright',
        'Post-Op Conversation',
        "Unto Tomorrow's Morrow",
        "Dream's Montage",
      ],
      topSkills: ['ultimate', 'talent', 'skill'],
      relicSets: [
        'Warrior Goddess of Sun and Thunder',
        'Iron Cavalry Against the Scourge',
      ],

      // Lushaka is left out: it is for teammates who use ATK.
      ornamentSets: [
        'Forge of the Kalpagni Lantern',
        'Talia: Kingdom of Banditry',
        'Subspace ASC Center',
      ],
      mainStats: {
        body: ['Outgoing Healing'],
        feet: ['Speed'],
        sphere: ['ATK%'],
        rope: ['Energy Regen', 'Break Effect'],
      },
      speed: { min: 150 },
      subStats: ['Speed', 'Break Effect', 'ATK%', 'Effect RES'],
    },
  ]),
  build('ruan-mei', [
    {
      source: hsrBuild('ruan-mei'),
      lightCones: [
        'Past Self in Mirror',
        'In Pursuit of the Wind',
        'Memories of the Past',
        'Meshing Cogs',
        'Dance! Dance! Dance!',
      ],
      topSkills: ['ultimate', 'talent', 'skill'],
      relicSets: [
        'Watchmaker, Master of Dream Machinations',
        'Messenger Traversing Hackerspace',
        'Thief of Shooting Meteor',
      ],

      // Penacony is left out: only when the team shares her element.
      ornamentSets: [
        'Sprightly Vonwacq',
        'Broken Keel',
        'Fleet of the Ageless',
        'Lushaka, the Sunken Seas',
        'Talia: Kingdom of Banditry',
      ],
      mainStats: {
        body: ['HP%', 'DEF%'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen', 'Break Effect'],
      },
      speed: { min: 134 },
      subStats: ['Break Effect', 'Speed', 'HP%', 'DEF%', 'Effect RES'],
    },
    {
      source: icyVeins('ruan-mei', '2026-06-23'),
      lightCones: [
        'Past Self in Mirror',
        'Memories of the Past',
        'In Pursuit of the Wind',
        'Meshing Cogs',
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: [
        'Iron Cavalry Against the Scourge',
        'Thief of Shooting Meteor',
      ],

      // Lushaka and Penacony are left out: both are for other teams.
      ornamentSets: ['Sprightly Vonwacq', 'Talia: Kingdom of Banditry'],
      mainStats: {
        body: ['HP%', 'DEF%'],
        feet: ['Speed', 'HP%', 'DEF%'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen', 'Break Effect'],
      },
      speed: { min: 134, text: '134, or 160 or more' },
      subStats: ['Speed', 'Break Effect', 'HP%', 'DEF%'],
    },
  ]),
  build('trailblazer-harmony', [
    {
      source: hsrBuild('trailblazer-harmony'),
      lightCones: [
        'Past Self in Mirror',
        'Dance! Dance! Dance!',
        'In Pursuit of the Wind',
        'Memories of the Past',
        'Meshing Cogs',
      ],
      topSkills: ['ultimate', 'talent', 'skill'],
      relicSets: [
        'Watchmaker, Master of Dream Machinations',
        'Thief of Shooting Meteor',
        'Eagle of Twilight Line',
      ],
      ornamentSets: [
        'Talia: Kingdom of Banditry',
        'Broken Keel',
        'Fleet of the Ageless',
        'Penacony, Land of the Dreams',
        'Lushaka, the Sunken Seas',
        'Forge of the Kalpagni Lantern',
        'Sprightly Vonwacq',
      ],
      mainStats: {
        body: ['HP%', 'DEF%'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Break Effect', 'Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'Break Effect', 'HP%', 'DEF%'],
    },
    {
      source: eneba('best-trailblazer-harmony-build-hsr', '2026-09-16'),
      lightCones: [
        'Past Self in Mirror',
        'Dance! Dance! Dance!',
        'In Pursuit of the Wind',
        'Memories of the Past',
        'Meshing Cogs',
      ],
      topSkills: ['ultimate', 'talent', 'skill'],
      relicSets: [
        'Watchmaker, Master of Dream Machinations',
        'Thief of Shooting Meteor',
        'Eagle of Twilight Line',
      ],
      ornamentSets: [
        'Talia: Kingdom of Banditry',
        'Forge of the Kalpagni Lantern',
      ],
      mainStats: {
        body: ['HP%', 'DEF%'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Break Effect', 'Energy Regen'],
      },
      speed: {
        min: 134,
        text: '134 or more, or 145 with Talia: Kingdom of Banditry',
      },
      subStats: ['Speed', 'Break Effect', 'HP%', 'DEF%'],
    },
  ]),

  /* ---------- Archer teams ---------- */
  build('archer', [
    {
      source: hsrBuild('archer', '2026-12-23'),
      lightCones: [
        'The Finale of a Lie',
        'The Hell Where Ideals Burn',
        'Baptism of Pure Thought',
        'Cruising in the Stellar Sea',
        'See You at the End',
        'Only Silence Remains',
      ],
      topSkills: ['skill', 'talent', 'ultimate'],
      relicSets: [
        'As Navigator Isee Sees It',
        'Genius of Brilliant Stars',
        'Poet of Mourning Collapse',
        'Wavestrider Captain',
        'Scholar Lost in Erudition',
      ],
      ornamentSets: ['Tengoku@Livestream', 'Rutilant Arena', 'Inert Salsotto'],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['ATK%'],
        sphere: ['ATK%', 'Quantum DMG'],
        rope: ['ATK%'],
      },
      speed: {},
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
    {
      source: icyVeins('archer', '2025-07-18'),
      lightCones: [
        'The Hell Where Ideals Burn',
        'Cruising in the Stellar Sea',
        'Swordplay',
        'See You at the End',
        'In the Night',
        'Final Victor',
      ],
      topSkills: ['skill', 'ultimate', 'talent'],
      relicSets: [
        'Genius of Brilliant Stars',
        'Poet of Mourning Collapse',
        'Scholar Lost in Erudition',
        'Wavestrider Captain',
      ],
      ornamentSets: [
        'Rutilant Arena',
        'Inert Salsotto',
        'Firmament Frontline: Glamoth',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['ATK%'],
        sphere: ['Quantum DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: { text: 'no extra Speed needed' },
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
  ]),
  build('rin-tohsaka', [
    {
      source: hsrBuild('rin-tohsaka'),
      lightCones: [
        'Flickering Stars',
        'Life Should Be Cast to Flames',
        'Into the Unreachable Veil',
        'Eternal Calculus',
        'Today Is Another Peaceful Day',
        'Make the World Clamor',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],
      relicSets: [
        'Genius of Brilliant Stars',
        'The Ashblazing Grand Duke',
        'Scholar Lost in Erudition',
        'Divine-Querying Master Smith',
      ],
      ornamentSets: [
        'Penacony, Land of the Dreams',
        'City of Converging Stars',
        'Lushaka, the Sunken Seas',
        'Tengoku@Livestream',
      ],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Quantum DMG'],
        rope: ['Energy Regen', 'ATK%'],
      },
      speed: {},
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
    {
      source: icyVeins('rin-tohsaka', '2026-06-10'),

      // Its lists for playing her beside Archer, not as the main damage dealer.
      lightCones: [
        'Flickering Stars',
        'Into the Unreachable Veil',
        'Today Is Another Peaceful Day',
        'Eternal Calculus',
        'The Day The Cosmos Fell',
        'Make the World Clamor',
      ],
      topSkills: ['talent', 'skill', 'ultimate'],
      relicSets: ['Genius of Brilliant Stars', 'Passerby of Wandering Cloud'],

      // It calls City of Converging Stars "City of Myriad Forms".
      ornamentSets: [
        'Penacony, Land of the Dreams',
        'Lushaka, the Sunken Seas',
        'City of Converging Stars',
        'Tengoku@Livestream',
        'Rutilant Arena',
      ],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['Speed'],
        sphere: ['Quantum DMG', 'ATK%'],
        rope: ['ATK%', 'Energy Regen'],
      },
      speed: { min: 134 },
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
  ]),

  /* ---------- Acheron teams ---------- */
  build('acheron', [
    {
      source: hsrBuild('acheron'),
      lightCones: [
        'Along the Passing Shore',
        'Incessant Rain',
        'Good Night and Sleep Well',
        'Boundless Choreo',
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: [
        'Pioneer Diver of Dead Waters',
        'Scholar Lost in Erudition',
        'Band of Sizzling Thunder',
      ],
      ornamentSets: [
        'Izumo Gensei and Takama Divine Realm',
        'Inert Salsotto',
        'Space Sealing Station',
        'Firmament Frontline: Glamoth',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['ATK%', 'Speed'],
        sphere: ['ATK%', 'Lightning DMG'],
        rope: ['ATK%'],
      },
      speed: { text: '134 or more if you build her for Speed, otherwise none' },
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
    {
      source: icyVeins('acheron', '2026-11-04'),
      lightCones: [
        'Along the Passing Shore',
        'Incessant Rain',
        'Holiday Thermae Escapade',
        'Good Night and Sleep Well',
        'Boundless Choreo',
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: ['Eagle of Twilight Line', 'Pioneer Diver of Dead Waters'],
      ornamentSets: ['Izumo Gensei and Takama Divine Realm', 'Inert Salsotto'],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['ATK%'],
        sphere: ['ATK%', 'Lightning DMG'],
        rope: ['ATK%'],
      },
      speed: { text: 'no extra Speed needed' },
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%', 'Speed'],
    },
  ]),
  build('mortenax-blade', [
    {
      source: hsrBuild('mortenax-blade'),
      lightCones: [
        'Reforged in Hellfire',
        'Lies Dance on the Breeze',
        'Before the Tutorial Mission Starts',
        'Resolution Shines As Pearls of Sweat',
        'Holiday Thermae Escapade',
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: [
        'Divine-Querying Master Smith',
        'Eagle of Twilight Line',
        'Longevous Disciple',
      ],
      ornamentSets: [
        'Sprightly Vonwacq',
        "Bone Collection's Serene Demesne",
        'Lushaka, the Sunken Seas',
      ],
      mainStats: {
        body: ['CRIT Rate', 'Effect Hit Rate'],
        feet: ['Speed'],
        sphere: ['HP%', 'Fire DMG'],
        rope: ['Energy Regen', 'HP%'],
      },
      speed: {},
      subStats: ['CRIT Rate', 'CRIT DMG', 'Speed', 'HP%'],
    },
    {
      source: icyVeins('mortenax-blade', '2026-05-10'),
      lightCones: [
        'Reforged in Hellfire',
        'Lies Dance on the Breeze',
        'Resolution Shines As Pearls of Sweat',
        'Holiday Thermae Escapade',
        'Along the Passing Shore',
        'Before the Tutorial Mission Starts',
        'Good Night and Sleep Well',
      ],
      topSkills: ['ultimate', 'skill', 'talent'],

      // Pioneer Diver is left out: it rates it 6% lower.
      relicSets: ['Divine-Querying Master Smith', 'Longevous Disciple'],
      ornamentSets: [
        "Bone Collection's Serene Demesne",
        'Inert Salsotto',
        'Duran, Dynasty of Running Wolves',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['Speed', 'HP%'],
        sphere: ['HP%'],
        rope: ['HP%', 'Energy Regen'],
      },
      speed: { min: 134 },
      subStats: ['CRIT Rate', 'CRIT DMG', 'Speed', 'HP%'],
    },
  ]),
  build('tribbie', [
    {
      source: hsrBuild('tribbie'),
      lightCones: [
        'If Time Were a Flower',
        'Dance! Dance! Dance!',
        'Memories of the Past',
        'Meshing Cogs',
      ],
      topSkills: ['skill', 'ultimate', 'talent'],
      relicSets: [
        'Poet of Mourning Collapse',
        'Longevous Disciple',
        'Scholar Lost in Erudition',
        'Eagle of Twilight Line',
      ],

      // Penacony is left out: only when the team shares her element.
      ornamentSets: [
        "Bone Collection's Serene Demesne",
        'Inert Salsotto',
        'Lushaka, the Sunken Seas',
        'Fleet of the Ageless',
        'Sprightly Vonwacq',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['HP%', 'Speed'],
        sphere: ['HP%', 'Quantum DMG'],
        rope: ['Energy Regen', 'HP%'],
      },
      speed: { text: 'no extra Speed, unless you build her to be fast' },
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'HP%'],
    },
    {
      source: icyVeins('tribbie', '2026-05-15'),
      lightCones: [
        'If Time Were a Flower',
        'Dance! Dance! Dance!',
        'Memories of the Past',
        'Poised to Bloom',
        'Meshing Cogs',
      ],
      topSkills: ['skill', 'ultimate', 'talent'],

      // Eagle is for a fast Tribbie, which is why Speed has no single number.
      relicSets: ['Poet of Mourning Collapse', 'Eagle of Twilight Line'],
      ornamentSets: [
        "Bone Collection's Serene Demesne",
        'Lushaka, the Sunken Seas',
        'Sprightly Vonwacq',
      ],
      mainStats: {
        body: ['CRIT DMG'],
        feet: ['HP%'],
        sphere: ['HP%'],
        rope: ['Energy Regen', 'HP%'],
      },
      speed: { text: 'under 95 with Poet of Mourning Collapse' },
      subStats: ['CRIT Rate', 'CRIT DMG', 'HP%'],
    },
  ]),
  build('ashveil', [
    {
      source: hsrBuild('ashveil'),
      lightCones: [
        'The Finale of a Lie',
        'Baptism of Pure Thought',
        'The Hell Where Ideals Burn',
        'Worrisome, Blissful',
        'Cruising in the Stellar Sea',
        'See You at the End',
      ],
      topSkills: ['skill', 'talent', 'ultimate'],
      relicSets: ['The Ashblazing Grand Duke', 'Pioneer Diver of Dead Waters'],
      ornamentSets: [
        'City of Converging Stars',
        'Duran, Dynasty of Running Wolves',
        'The Wondrous BananAmusement Park',
        'Inert Salsotto',
      ],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['ATK%', 'Speed'],
        sphere: ['Lightning DMG', 'ATK%'],
        rope: ['ATK%', 'Energy Regen'],
      },
      speed: {},
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%', 'Speed'],
    },
    {
      source: icyVeins('ashveil', '2026-03-23'),
      lightCones: [
        'The Finale of a Lie',
        'Worrisome, Blissful',
        'Baptism of Pure Thought',
        'Cruising in the Stellar Sea',
        'Swordplay',
        'See You at the End',
        'Only Silence Remains',
      ],
      topSkills: ['skill', 'talent', 'ultimate'],
      relicSets: ['The Ashblazing Grand Duke', 'Pioneer Diver of Dead Waters'],

      // Its first entry is headed Duran but describes City of Converging Stars.
      // Izumo is left out: it needs another Hunt character.
      ornamentSets: [
        'City of Converging Stars',
        'Duran, Dynasty of Running Wolves',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Lightning DMG', 'ATK%'],
        rope: ['ATK%', 'Energy Regen'],
      },
      speed: { min: 135 },
      subStats: ['CRIT Rate', 'CRIT DMG', 'Speed', 'ATK%'],
    },
  ]),
  build('huohuo', [
    {
      source: hsrBuild('huohuo'),
      lightCones: [
        'Night of Fright',
        'Post-Op Conversation',
        'Shared Feeling',
        'Quid Pro Quo',
        "Unto Tomorrow's Morrow",
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: [
        'Warrior Goddess of Sun and Thunder',
        'Messenger Traversing Hackerspace',
        'Passerby of Wandering Cloud',
      ],
      ornamentSets: [
        'Lushaka, the Sunken Seas',
        'Broken Keel',
        'Fleet of the Ageless',
        'Sprightly Vonwacq',
        'Giant Tree of Rapt Brooding',
      ],
      mainStats: {
        body: ['Outgoing Healing', 'HP%'],
        feet: ['Speed'],
        sphere: ['HP%'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'HP%', 'Effect RES', 'DEF%'],
    },
    {
      source: icyVeins('huohuo', '2026-04-14'),
      lightCones: [
        'Night of Fright',
        'Post-Op Conversation',
        'Quid Pro Quo',
        'Shared Feeling',
        "Unto Tomorrow's Morrow",
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: [
        'Warrior Goddess of Sun and Thunder',
        'Passerby of Wandering Cloud',
        'Messenger Traversing Hackerspace',
      ],

      // Penacony is left out: only when the team shares her element.
      ornamentSets: [
        'Sprightly Vonwacq',
        'Lushaka, the Sunken Seas',
        'Broken Keel',
        'Fleet of the Ageless',
        'Giant Tree of Rapt Brooding',
      ],
      mainStats: {
        body: ['Outgoing Healing', 'HP%'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 160 },
      subStats: ['Speed', 'HP%', 'Effect RES', 'DEF%'],
    },
  ]),

  /* ---------- Hysilens teams ---------- */
  build('hysilens', [
    {
      source: hsrBuild('hysilens'),
      lightCones: [
        'Why Does the Ocean Sing',
        'Reforged Remembrance',
        'Those Many Springs',
        'Patience Is All You Need',
        'Eyes of the Prey',
        'Good Night and Sleep Well',
        "It's Showtime",
      ],
      topSkills: ['ultimate', 'talent', 'skill'],
      relicSets: [
        'Prisoner in Deep Confinement',
        'Champion of Streetwise Boxing',
        'Pioneer Diver of Dead Waters',
      ],
      ornamentSets: [
        'Revelry by the Sea',
        'Pan-Cosmic Commercial Enterprise',
        'Firmament Frontline: Glamoth',
        'Space Sealing Station',
      ],
      mainStats: {
        body: ['Effect Hit Rate', 'ATK%'],
        feet: ['ATK%', 'Speed'],
        sphere: ['Physical DMG', 'ATK%'],
        rope: ['ATK%', 'Energy Regen'],
      },
      speed: {},
      subStats: ['Effect Hit Rate', 'Speed', 'ATK%'],
    },
    {
      source: icyVeins('hysilens', '2025-08-13'),
      lightCones: [
        'Why Does the Ocean Sing',
        'Reforged Remembrance',
        'Those Many Springs',
        'Holiday Thermae Escapade',
        'Lies Dance on the Breeze',
        'Resolution Shines As Pearls of Sweat',
        'Good Night and Sleep Well',
        'Eyes of the Prey',
        'Fermata',
      ],
      topSkills: ['ultimate', 'talent', 'skill'],

      // Genius is left out: only against enemies weak to Quantum.
      relicSets: ['Prisoner in Deep Confinement'],
      ornamentSets: [
        'Revelry by the Sea',
        'Pan-Cosmic Commercial Enterprise',
        'Space Sealing Station',
      ],
      mainStats: {
        body: ['Effect Hit Rate', 'ATK%'],
        feet: ['ATK%'],
        sphere: ['Physical DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: { min: 120, text: '120 or more, ideally 134' },
      subStats: ['Effect Hit Rate', 'ATK%', 'Speed'],
    },
  ]),
  build('black-swan', [
    {
      source: hsrBuild('black-swan'),
      lightCones: [
        'Reforged Remembrance',
        'Those Many Springs',
        'Eyes of the Prey',
        "It's Showtime",
        'Why Does the Ocean Sing',
      ],
      topSkills: ['talent', 'ultimate', 'skill', 'basic'],
      relicSets: [
        'Prisoner in Deep Confinement',
        'Pioneer Diver of Dead Waters',
      ],
      ornamentSets: ['Revelry by the Sea', 'Pan-Cosmic Commercial Enterprise'],
      mainStats: {
        body: ['Effect Hit Rate'],
        feet: ['ATK%'],
        sphere: ['Wind DMG'],
        rope: ['ATK%'],
      },
      speed: {},
      subStats: ['Effect Hit Rate', 'Speed', 'ATK%'],
    },
    {
      source: icyVeins('black-swan', '2026-02-12'),
      lightCones: [
        'Reforged Remembrance',
        'Those Many Springs',
        'Holiday Thermae Escapade',
        'Why Does the Ocean Sing',
        'Lies Dance on the Breeze',
        'Resolution Shines As Pearls of Sweat',
        'Eyes of the Prey',
        'Patience Is All You Need',
        'Good Night and Sleep Well',
        'Fermata',
      ],
      topSkills: ['talent', 'skill', 'ultimate'],
      relicSets: ['Prisoner in Deep Confinement'],
      ornamentSets: ['Revelry by the Sea', 'Pan-Cosmic Commercial Enterprise'],
      mainStats: {
        body: ['Effect Hit Rate', 'ATK%'],
        feet: ['ATK%'],
        sphere: ['Wind DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: { text: 'no extra Speed needed' },
      subStats: ['Effect Hit Rate', 'ATK%', 'Speed'],
    },
  ]),
  build('kafka', [
    {
      source: hsrBuild('kafka'),
      lightCones: [
        'Before the Tutorial Mission Starts',
        'Patience Is All You Need',
        'Lies Dance on the Breeze',
        'Those Many Springs',
        'Resolution Shines As Pearls of Sweat',
        'Good Night and Sleep Well',
        'Eyes of the Prey',
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: [
        'Eagle of Twilight Line',
        "Sacerdos' Relived Ordeal",
        'Prisoner in Deep Confinement',
      ],
      ornamentSets: [
        'Lushaka, the Sunken Seas',
        'Revelry by the Sea',
        'Firmament Frontline: Glamoth',
        'Pan-Cosmic Commercial Enterprise',
      ],
      mainStats: {
        body: ['Effect Hit Rate', 'ATK%'],
        feet: ['Speed'],
        sphere: ['Lightning DMG', 'ATK%'],
        rope: ['Energy Regen', 'ATK%'],
      },
      speed: {},
      subStats: ['Effect Hit Rate', 'Speed', 'ATK%'],
    },
    {
      source: icyVeins('kafka', '2026-02-12'),
      lightCones: [
        'Before the Tutorial Mission Starts',
        'Lies Dance on the Breeze',
        'Patience Is All You Need',
        'Those Many Springs',
        'Holiday Thermae Escapade',
        'Resolution Shines As Pearls of Sweat',
        'Eyes of the Prey',
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: ['Eagle of Twilight Line'],

      // Penacony is left out: only when the team shares her element.
      ornamentSets: ['Lushaka, the Sunken Seas', 'Sprightly Vonwacq'],
      mainStats: {
        body: ['ATK%', 'Effect Hit Rate'],
        feet: ['Speed'],
        sphere: ['Lightning DMG', 'ATK%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 154 },
      subStats: ['Speed', 'Effect Hit Rate', 'ATK%'],
    },
  ]),

  /* ---------- Robin Summeretto, Saber and Gilgamesh, Welt ---------- */
  build('robin-summeretto', [
    {
      source: hsrBuild('robin-summeretto', '2026-12-30'),
      lightCones: [
        'Rise and Sing',
        'Long May Rainbows Adorn the Sky',
        "Memory's Curtain Never Falls",
        "The Story's Next Page",
        'Time Waits for No One',
        'Shadowburn',
      ],
      topSkills: ['ultimate', 'talent', 'memoTalent', 'memoSkill'],
      relicSets: [
        'World-Remaking Deliverer',
        'Messenger Traversing Hackerspace',
      ],
      ornamentSets: [
        'Amphoreus, The Eternal Land',
        'Lushaka, the Sunken Seas',
        'Sprightly Vonwacq',
        'Fleet of the Ageless',
      ],
      mainStats: {
        body: ['HP%', 'CRIT DMG'],
        feet: ['Speed', 'HP%'],
        sphere: ['HP%'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'HP%', 'CRIT Rate', 'CRIT DMG'],
    },
    {
      source: icyVeins('robin-summeretto', '2026-08-25'),
      lightCones: [
        'Rise and Sing',
        'Long May Rainbows Adorn the Sky',
        'This Love, Forever',
        'Make Farewells More Beautiful',
        "To Evernight's Stars",
        "The Story's Next Page",
        'The Flower Remembers',
        'Time Woven Into Gold',
        "Memory's Curtain Never Falls",
      ],
      topSkills: ['ultimate', 'talent', 'memoSkill'],
      relicSets: ['World-Remaking Deliverer'],
      ornamentSets: [
        'Amphoreus, The Eternal Land',
        'Lushaka, the Sunken Seas',
        'Sprightly Vonwacq',
      ],
      mainStats: {
        body: ['HP%', 'CRIT DMG'],
        feet: ['Speed'],
        sphere: ['HP%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 160 },
      subStats: ['Speed', 'HP%', 'CRIT DMG'],
    },
  ]),
  build('saber', [
    {
      source: hsrBuild('saber', '2026-12-30'),
      lightCones: [
        'A Thankless Coronation',
        'I Am As You Behold',
        'On the Fall of an Aeon',
        'Thus Burns the Dawn',
        'A Trail of Bygone Blood',
        'A Secret Vow',
      ],
      topSkills: ['ultimate', 'skill', 'basic', 'talent'],
      relicSets: ['Wavestrider Captain', 'Scholar Lost in Erudition'],
      ornamentSets: [
        'Cosmic Life Sciences Institute',
        'Izumo Gensei and Takama Divine Realm',
        'Inert Salsotto',
      ],
      mainStats: {
        body: ['CRIT DMG', 'CRIT Rate'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Wind DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: {},
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
    {
      source: icyVeins('saber', '2025-07-10'),
      lightCones: [
        'A Thankless Coronation',
        'Thus Burns the Dawn',
        'On the Fall of an Aeon',
        'A Trail of Bygone Blood',
        'Something Irreplaceable',
        'A Secret Vow',
      ],
      topSkills: ['ultimate', 'talent', 'skill'],
      relicSets: ['Wavestrider Captain', 'Scholar Lost in Erudition'],
      ornamentSets: [
        'Inert Salsotto',
        'Rutilant Arena',
        'Firmament Frontline: Glamoth',
        'Space Sealing Station',
      ],
      mainStats: {
        body: ['CRIT DMG', 'CRIT Rate'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Wind DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: { text: 'either no extra Speed, or 134 or more' },
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
  ]),
  build('gilgamesh', [
    {
      source: hsrBuild('gilgamesh', '2026-12-30'),
      lightCones: [
        'I Am As You Behold',
        'A Thankless Coronation',
        'Thus Burns the Dawn',
        'A Trail of Bygone Blood',
        'On the Fall of an Aeon',
        'A Secret Vow',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],
      relicSets: [
        'Genius of Brilliant Stars',
        'The Ashblazing Grand Duke',
        'Scholar Lost in Erudition',
        'Eagle of Twilight Line',
      ],
      ornamentSets: [
        'Cosmic Life Sciences Institute',
        'City of Converging Stars',
        'Izumo Gensei and Takama Divine Realm',
      ],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['ATK%'],
        sphere: ['Lightning DMG'],
        rope: ['ATK%'],
      },
      speed: {},
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%', 'Speed'],
    },
    {
      source: icyVeins('gilgamesh', '2026-06-18'),
      lightCones: [
        'I Am As You Behold',
        'A Thankless Coronation',
        'On the Fall of an Aeon',
        'A Trail of Bygone Blood',
        'A Secret Vow',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],
      relicSets: ['Genius of Brilliant Stars', 'Scholar Lost in Erudition'],

      // It calls City of Converging Stars "City of Myriad Forms".
      ornamentSets: [
        'Cosmic Life Sciences Institute',
        'City of Converging Stars',
        'Izumo Gensei and Takama Divine Realm',
        'Inert Salsotto',
      ],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Lightning DMG', 'ATK%'],
        rope: ['ATK%', 'Energy Regen'],
      },
      speed: {},
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%', 'Speed'],
    },
  ]),
  build('welt', [
    {
      source: hsrBuild('welt', '2026-12-30'),
      lightCones: [
        'Lies Dance on the Breeze',
        'Holiday Thermae Escapade',
        'Resolution Shines As Pearls of Sweat',
        'Before the Tutorial Mission Starts',
        'Incessant Rain',
        'Along the Passing Shore',
        'Those Many Springs',
        'In the Name of the World',
        'Good Night and Sleep Well',
      ],
      topSkills: ['skill', 'talent', 'ultimate'],
      relicSets: [
        'Eagle of Twilight Line',
        'Messenger Traversing Hackerspace',
        'Pioneer Diver of Dead Waters',
      ],

      // Izumo is left out: it needs another Nihility character.
      ornamentSets: [
        'Lushaka, the Sunken Seas',
        'Sprightly Vonwacq',
        'Pan-Cosmic Commercial Enterprise',
        'The Wondrous BananAmusement Park',
        'Rutilant Arena',
      ],
      mainStats: {
        body: ['CRIT Rate', 'Effect Hit Rate'],
        feet: ['Speed'],
        sphere: ['Imaginary DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: {},
      subStats: ['Speed', 'Effect Hit Rate', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
    {
      source: icyVeins('welt', '2026-04-16'),
      lightCones: [
        'Those Many Springs',
        'Along the Passing Shore',
        'Lies Dance on the Breeze',
        'Before the Tutorial Mission Starts',
        'Holiday Thermae Escapade',
        'Incessant Rain',
        'Good Night and Sleep Well',
        'Resolution Shines As Pearls of Sweat',
        'Boundless Choreo',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],

      // Wastelander is left out: it is for Welt as the main damage dealer.
      relicSets: ['Pioneer Diver of Dead Waters', 'Eagle of Twilight Line'],

      // Izumo is left out: it needs another Nihility character.
      ornamentSets: [
        'Firmament Frontline: Glamoth',
        'The Wondrous BananAmusement Park',
        'Pan-Cosmic Commercial Enterprise',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Imaginary DMG', 'ATK%'],
        rope: ['Energy Regen', 'ATK%'],
      },
      speed: { min: 134, text: '134 to 160' },
      subStats: ['Speed', 'Effect Hit Rate', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
  ]),
  /* ---------- Ellen team, new in 4.8 ---------- */
  build('ellen', [
    {
      source: hsrBuildNew('ellen'),
      lightCones: [
        'No Shifts on Rainy Days',
        'On the Fall of an Aeon',
        'Brighter Than the Sun',
        'Thus Burns the Dawn',
        'I Am As You Behold',
      ],
      topSkills: ['basic', 'skill', 'ultimate'],
      relicSets: [
        'The Edacious Heretic',
        'Genius of Brilliant Stars',
        'Eagle of Twilight Line',
      ],
      ornamentSets: ['Rutilant Arena', 'The Wondrous BananAmusement Park'],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['ATK%', 'Speed'],
        sphere: ['Ice DMG', 'ATK%'],
        rope: ['ATK%', 'Energy Regen'],
      },
      speed: { text: 'little Speed needed, because Astra Yao speeds her up' },
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%', 'Speed'],
    },
    {
      source: icyVeinsNew('ellen', '2026-12-23'),
      lightCones: [
        'No Shifts on Rainy Days',
        'Thus Burns the Dawn',
        'On the Fall of an Aeon',
        'I Am As You Behold',
        'A Secret Vow',
        'Brighter Than the Sun',
      ],
      topSkills: ['basic', 'talent', 'ultimate'],
      relicSets: ['The Edacious Heretic'],
      ornamentSets: [
        'Rutilant Arena',
        'City of Converging Stars',
        'Cosmic Life Sciences Institute',
      ],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['ATK%'],
        sphere: ['Ice DMG'],
        rope: ['Energy Regen', 'ATK%'],
      },
      speed: {},
      subStats: ['CRIT Rate', 'CRIT DMG', 'Speed', 'ATK%'],
    },
  ]),
  build('astra-yao', [
    {
      source: hsrBuildNew('astra-yao'),
      lightCones: [
        'Shine Bright Like Her',
        'Flowing Nightglow',
        'Dance! Dance! Dance!',
        'Meshing Cogs',
        'Epoch Etched in Golden Blood',
      ],
      topSkills: ['skill', 'ultimate', 'talent'],
      relicSets: [
        'The Edacious Heretic',
        'Genius of Brilliant Stars',
        'Eagle of Twilight Line',
      ],
      ornamentSets: ['Sprightly Vonwacq', 'Lushaka, the Sunken Seas'],
      mainStats: {
        body: ['ATK%'],
        feet: ['Speed'],
        sphere: ['ATK%'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'CRIT Rate', 'ATK%', 'CRIT DMG'],
    },
    {
      source: icyVeinsNew('astra-yao', '2026-12-22'),
      lightCones: [
        'Shine Bright Like Her',
        'Dance! Dance! Dance!',
        'Flowing Nightglow',
        'Meshing Cogs',
        'The Forever Victual',
        'Carve the Moon, Weave the Clouds',
        'If Time Were a Flower',
      ],
      topSkills: ['skill', 'ultimate', 'talent'],
      relicSets: ['The Edacious Heretic'],
      ornamentSets: [
        'Sprightly Vonwacq',
        'Lushaka, the Sunken Seas',
        'Rutilant Arena',
      ],
      mainStats: {
        body: ['ATK%'],
        feet: ['Speed'],
        sphere: ['ATK%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 160 },
      subStats: ['Speed', 'CRIT Rate', 'ATK%', 'CRIT DMG'],
    },
  ]),
  /* ---------- Named by the mode guides, added 2027-01-02 ---------- */
  build('dan-heng-imbibitor-lunae', [
    {
      source: hsrBuildJan2('dan-heng-imbibitor-lunae'),
      lightCones: [
        'Thus Burns the Dawn',
        'Brighter Than the Sun',
        'On the Fall of an Aeon',
        'Something Irreplaceable',
      ],
      topSkills: ['basic', 'skill', 'talent', 'ultimate'],
      relicSets: [
        'Poet of Mourning Collapse',
        'Wastelander of Banditry Desert',
        'Musketeer of Wild Wheat',
        'Scholar Lost in Erudition',
      ],
      ornamentSets: [
        'Rutilant Arena',
        'Tengoku@Livestream',
        'Firmament Frontline: Glamoth',
        'Space Sealing Station',
      ],
      mainStats: {
        body: ['CRIT DMG', 'CRIT Rate'],
        feet: ['ATK%', 'Speed'],
        sphere: ['Imaginary DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: {},
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
    {
      source: icyVeinsNew('dan-heng-il', '2026-11-08'),
      lightCones: [
        'Brighter Than the Sun',
        'I Am As You Behold',
        'Thus Burns the Dawn',
        'On the Fall of an Aeon',
      ],
      topSkills: ['basic', 'ultimate', 'talent'],
      // Fallen Star Anchorage is left out: it needs a certain teammate.
      relicSets: [
        'The Edacious Heretic',
        'Genius of Brilliant Stars',
        'Musketeer of Wild Wheat',
      ],
      ornamentSets: ['Rutilant Arena', 'Tengoku@Livestream'],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['ATK%', 'Speed'],
        sphere: ['Imaginary DMG', 'ATK%'],
        rope: ['ATK%', 'Energy Regen'],
      },
      speed: { min: 114 },
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%', 'Speed'],
    },
  ]),
  build('phainon', [
    {
      source: hsrBuildJan2('phainon'),
      lightCones: [
        'Thus Burns the Dawn',
        'On the Fall of an Aeon',
        'Something Irreplaceable',
        'A Trail of Bygone Blood',
      ],
      topSkills: ['skill', 'ultimate', 'talent', 'basic'],
      relicSets: [
        'As Navigator Isee Sees It',
        'Wavestrider Captain',
        'Scholar Lost in Erudition',
        'Champion of Streetwise Boxing',
        'Genius of Brilliant Stars',
        'Poet of Mourning Collapse',
      ],
      ornamentSets: ['Arcadia of Woven Dreams', 'Rutilant Arena'],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Physical DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: {},
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
    {
      source: icyVeinsNew('phainon', '2025-06-30'),
      lightCones: [
        'Thus Burns the Dawn',
        'On the Fall of an Aeon',
        'Something Irreplaceable',
        'A Trail of Bygone Blood',
        'Nowhere to Run',
        'Indelible Promise',
        'A Secret Vow',
        'Ninja Record: Sound Hunt',
        'Collapsing Sky',
      ],
      topSkills: ['skill', 'talent', 'basic'],
      relicSets: ['Wavestrider Captain', 'Scholar Lost in Erudition'],
      ornamentSets: ['Arcadia of Woven Dreams', 'Rutilant Arena'],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Physical DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: { text: 'no extra Speed, or 137' },
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
  ]),
  build('mydei', [
    {
      source: hsrBuildJan2('mydei', '2026-12-30'),
      lightCones: [
        'Flame of Blood, Blaze My Path',
        'The Unreachable Side',
        'A Secret Vow',
        'Ninja Record: Sound Hunt',
        'Flames Afar',
      ],
      topSkills: ['skill', 'ultimate', 'talent'],
      relicSets: ['Scholar Lost in Erudition', 'Longevous Disciple'],
      ornamentSets: ["Bone Collection's Serene Demesne", 'Rutilant Arena'],
      mainStats: {
        body: ['HP%', 'CRIT DMG'],
        feet: ['Speed', 'HP%'],
        sphere: ['HP%', 'Imaginary DMG'],
        rope: ['HP%'],
      },
      speed: {},
      subStats: ['HP%', 'CRIT Rate', 'CRIT DMG'],
    },
    {
      source: icyVeinsNew('mydei', '2026-08-12'),
      lightCones: [
        'Flame of Blood, Blaze My Path',
        'The Unreachable Side',
        'A Secret Vow',
        'Ninja Record: Sound Hunt',
        'Flames Afar',
      ],
      topSkills: ['skill', 'ultimate', 'talent'],
      relicSets: ['As Navigator Isee Sees It', 'Scholar Lost in Erudition'],
      ornamentSets: ["Bone Collection's Serene Demesne", 'Rutilant Arena'],
      mainStats: {
        body: ['HP%', 'CRIT DMG'],
        feet: ['HP%'],
        sphere: ['HP%', 'Imaginary DMG'],
        rope: ['HP%'],
      },
      speed: { min: 134 },
      subStats: ['CRIT Rate', 'CRIT DMG', 'HP%'],
    },
  ]),
  build('cerydra', [
    {
      source: hsrBuildJan2('cerydra'),
      lightCones: [
        'Epoch Etched in Golden Blood',
        'Flowing Nightglow',
        'The Forever Victual',
        'Earthly Escapade',
        'Planetary Rendezvous',
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: ["Sacerdos' Relived Ordeal", 'Eagle of Twilight Line'],
      ornamentSets: [
        'Lushaka, the Sunken Seas',
        'Penacony, Land of the Dreams',
        'Broken Keel',
        'Fleet of the Ageless',
      ],
      mainStats: {
        body: ['ATK%'],
        feet: ['Speed', 'ATK%'],
        sphere: ['ATK%'],
        rope: ['Energy Regen', 'ATK%'],
      },
      speed: {},
      subStats: ['Speed', 'ATK%'],
    },
    {
      source: icyVeinsNew('cerydra', '2025-09-01'),
      lightCones: [
        'Epoch Etched in Golden Blood',
        'Flowing Nightglow',
        'A Grounded Ascent',
        'Dance! Dance! Dance!',
        'The Forever Victual',
        "But the Battle Isn't Over",
        'Past and Future',
      ],
      topSkills: ['talent', 'skill', 'ultimate'],
      relicSets: ["Sacerdos' Relived Ordeal"],
      ornamentSets: [
        'Lushaka, the Sunken Seas',
        'Penacony, Land of the Dreams',
        'Broken Keel',
      ],
      mainStats: {
        body: ['ATK%'],
        feet: ['Speed'],
        sphere: ['ATK%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 160, inBattle: true },
      subStats: ['Speed', 'ATK%'],
    },
  ]),
  build('luocha', [
    {
      source: hsrBuildJan2('luocha'),
      lightCones: [
        'Echoes of the Coffin',
        'Perfect Timing',
        'Quid Pro Quo',
        "Unto Tomorrow's Morrow",
        'Shared Feeling',
      ],
      topSkills: ['talent', 'skill', 'ultimate', 'basic'],
      relicSets: [
        'Warrior Goddess of Sun and Thunder',
        'Messenger Traversing Hackerspace',
        'Musketeer of Wild Wheat',
        'Passerby of Wandering Cloud',
      ],
      ornamentSets: [
        'Broken Keel',
        'Fleet of the Ageless',
        'Penacony, Land of the Dreams',
        'Lushaka, the Sunken Seas',
        'Giant Tree of Rapt Brooding',
      ],
      mainStats: {
        body: ['Outgoing Healing'],
        feet: ['Speed'],
        sphere: ['ATK%'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'ATK%', 'HP%', 'DEF%', 'Effect RES'],
    },
    {
      source: icyVeinsNew('luocha', '2026-06-01'),
      lightCones: [
        'Echoes of the Coffin',
        'Perfect Timing',
        'Quid Pro Quo',
        'Shared Feeling',
        "Dream's Montage",
        'Multiplication',
      ],
      topSkills: ['talent', 'skill', 'ultimate'],
      relicSets: ['Warrior Goddess of Sun and Thunder'],
      ornamentSets: [
        'Fleet of the Ageless',
        'Lushaka, the Sunken Seas',
        'Broken Keel',
        'Giant Tree of Rapt Brooding',
        'Penacony, Land of the Dreams',
      ],
      mainStats: {
        body: ['Outgoing Healing'],
        feet: ['Speed'],
        sphere: ['ATK%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 134 },
      subStats: ['Speed', 'ATK%', 'HP%', 'DEF%', 'Effect RES'],
    },
  ]),
  build('aventurine-waveflair', [
    {
      source: hsrBuildJan2('aventurine-waveflair'),
      lightCones: [
        'Summer Rides the Surf',
        "Today's Good Luck",
        'Welcome to the Cosmic City',
        'Until the Flowers Bloom Again',
        'A Little Getaway',
        "Mushy Shroomy's Adventures",
      ],
      topSkills: ['elation', 'talent', 'ultimate'],
      relicSets: [
        'Ever-Glorious Magical Girl',
        'Genius of Brilliant Stars',
        'Diviner of Distant Reach',
      ],
      ornamentSets: [
        'Punklorde Stage Zero',
        'Duran, Dynasty of Running Wolves',
      ],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['Speed'],
        sphere: 'any',
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG'],
    },
    {
      source: icyVeinsNew('aventurine-waveflair', '2026-08-25'),
      lightCones: [
        'Summer Rides the Surf',
        'Until the Flowers Bloom Again',
        "Today's Good Luck",
        'A Little Getaway',
        'Welcome to the Cosmic City',
        'Dazzled by a Flowery World',
        "Mushy Shroomy's Adventures",
      ],
      topSkills: ['elation', 'talent', 'ultimate'],
      relicSets: ['Ever-Glorious Magical Girl', 'Genius of Brilliant Stars'],
      ornamentSets: [
        'Punklorde Stage Zero',
        'Duran, Dynasty of Running Wolves',
      ],
      mainStats: {
        body: ['CRIT Rate'],
        feet: ['Speed'],
        sphere: ['HP%', 'ATK%', 'Quantum DMG'],
        rope: ['Energy Regen'],
      },
      speed: { min: 160 },
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
  ]),
  build('trailblazer-remembrance', [
    {
      source: hsrBuildJan2('trailblazer-remembrance'),
      lightCones: [
        'This Love, Forever',
        'Long May Rainbows Adorn the Sky',
        'Fly Into a Pink Tomorrow',
        "Memory's Curtain Never Falls",
        'Victory In a Blink',
        'Shadowburn',
      ],
      topSkills: ['memoSkill', 'memoTalent', 'talent'],
      relicSets: [
        'World-Remaking Deliverer',
        'Messenger Traversing Hackerspace',
        'Eagle of Twilight Line',
      ],
      ornamentSets: [
        'Amphoreus, The Eternal Land',
        'Sprightly Vonwacq',
        'Lushaka, the Sunken Seas',
      ],
      mainStats: {
        body: ['CRIT DMG'],
        feet: ['Speed'],
        sphere: ['Ice DMG', 'HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'CRIT DMG', 'Effect RES'],
    },
    {
      source: enebaNew('best-trailblazer-remembrance-build-hsr', '2026-12-09'),
      lightCones: [
        'This Love, Forever',
        'Fly Into a Pink Tomorrow',
        "Memory's Curtain Never Falls",
      ],
      topSkills: ['talent', 'ultimate'],
      relicSets: ['World-Remaking Deliverer', 'Eagle of Twilight Line'],
      ornamentSets: ['Sprightly Vonwacq', 'Amphoreus, The Eternal Land'],
      mainStats: {
        body: ['CRIT DMG'],
        feet: ['Speed'],
        sphere: ['Ice DMG', 'HP%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 160 },
      subStats: ['Speed', 'CRIT DMG', 'Effect RES'],
    },
  ]),
  build('asta', [
    {
      source: hsrBuildJan2('asta'),
      lightCones: [
        'Dance! Dance! Dance!',
        'Meshing Cogs',
        "But the Battle Isn't Over",
        'Planetary Rendezvous',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],
      relicSets: [
        'Messenger Traversing Hackerspace',
        'Eagle of Twilight Line',
        'Watchmaker, Master of Dream Machinations',
      ],
      ornamentSets: [
        'Sprightly Vonwacq',
        'Fleet of the Ageless',
        'Broken Keel',
        'Penacony, Land of the Dreams',
        'Lushaka, the Sunken Seas',
      ],
      mainStats: {
        body: ['HP%', 'DEF%'],
        feet: ['Speed'],
        sphere: ['Fire DMG', 'HP%'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'HP%', 'DEF%', 'Effect RES'],
    },
    {
      source: icyVeinsNew('asta', '2026-11-25'),
      lightCones: [
        'Dance! Dance! Dance!',
        'Meshing Cogs',
        'Planetary Rendezvous',
      ],
      topSkills: ['ultimate', 'talent', 'skill'],
      // Two light cones for other Paths are left out. One entry describes Gepard.
      relicSets: ['Messenger Traversing Hackerspace', 'Eagle of Twilight Line'],
      ornamentSets: ['Sprightly Vonwacq', 'Broken Keel'],
      mainStats: {
        body: ['HP%', 'DEF%'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'HP%', 'DEF%', 'Effect RES'],
    },
  ]),
  build('jiaoqiu', [
    {
      source: hsrBuildJan2('jiaoqiu'),
      lightCones: [
        'Those Many Springs',
        'Lies Dance on the Breeze',
        'Eyes of the Prey',
        'Resolution Shines As Pearls of Sweat',
        'Before the Tutorial Mission Starts',
        'Solitary Healing',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],
      relicSets: [
        'Eagle of Twilight Line',
        'Messenger Traversing Hackerspace',
        'Prisoner in Deep Confinement',
      ],
      ornamentSets: [
        'Sprightly Vonwacq',
        'Fleet of the Ageless',
        'Broken Keel',
        'Penacony, Land of the Dreams',
        'Lushaka, the Sunken Seas',
        'Pan-Cosmic Commercial Enterprise',
      ],
      mainStats: {
        body: ['Effect Hit Rate'],
        feet: ['Speed'],
        sphere: ['Fire DMG'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Effect Hit Rate', 'Speed', 'ATK%'],
    },
    {
      source: icyVeinsNew('jiaoqiu', '2026-12-02'),
      lightCones: [
        'Those Many Springs',
        'Lies Dance on the Breeze',
        'Why Does the Ocean Sing',
        'Incessant Rain',
        'Eyes of the Prey',
        'Before the Tutorial Mission Starts',
        'Resolution Shines As Pearls of Sweat',
        'Solitary Healing',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],
      relicSets: ['Eagle of Twilight Line'],
      ornamentSets: [
        'Sprightly Vonwacq',
        'Pan-Cosmic Commercial Enterprise',
        'Fleet of the Ageless',
        'Broken Keel',
        'Lushaka, the Sunken Seas',
        'Penacony, Land of the Dreams',
      ],
      mainStats: {
        body: ['Effect Hit Rate'],
        feet: ['Speed'],
        sphere: ['Fire DMG', 'HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 160 },
      subStats: ['Effect Hit Rate', 'Speed', 'ATK%'],
    },
  ]),
  build('gallagher', [
    {
      source: hsrBuildJan2('gallagher'),
      lightCones: [
        'Scent Alone Stays True',
        'Quid Pro Quo',
        'Post-Op Conversation',
        'What Is Real?',
        "Unto Tomorrow's Morrow",
        'Shared Feeling',
        'Warmth Shortens Cold Nights',
        'Multiplication',
      ],
      topSkills: ['talent', 'skill', 'basic'],
      relicSets: [
        'Warrior Goddess of Sun and Thunder',
        'Messenger Traversing Hackerspace',
        'Iron Cavalry Against the Scourge',
        'Thief of Shooting Meteor',
      ],
      ornamentSets: [
        'Forge of the Kalpagni Lantern',
        'Talia: Kingdom of Banditry',
        'Fleet of the Ageless',
        'Broken Keel',
        'Penacony, Land of the Dreams',
        'Lushaka, the Sunken Seas',
        'Giant Tree of Rapt Brooding',
      ],
      mainStats: {
        body: ['Outgoing Healing'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'Break Effect', 'Effect RES', 'HP%', 'DEF%'],
    },
    {
      source: icyVeinsNew('gallagher', '2026-11-25'),
      lightCones: [
        'Scent Alone Stays True',
        'Night of Fright',
        'Multiplication',
        'Quid Pro Quo',
        'Post-Op Conversation',
        "Dream's Montage",
        'What Is Real?',
        "Unto Tomorrow's Morrow",
        'Perfect Timing',
      ],
      topSkills: ['talent', 'skill', 'basic'],
      relicSets: [
        'Warrior Goddess of Sun and Thunder',
        'Thief of Shooting Meteor',
      ],
      ornamentSets: [
        'Forge of the Kalpagni Lantern',
        'Talia: Kingdom of Banditry',
        'Broken Keel',
        'Fleet of the Ageless',
        'Penacony, Land of the Dreams',
      ],
      mainStats: {
        body: ['Outgoing Healing'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 134 },
      subStats: ['Speed', 'Break Effect', 'HP%', 'DEF%', 'Effect RES'],
    },
  ]),
  build('natasha', [
    {
      source: hsrBuildJan2('natasha'),
      lightCones: [
        'Night of Fright',
        'Time Waits for No One',
        'Post-Op Conversation',
        'Perfect Timing',
        'Quid Pro Quo',
        'Multiplication',
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: [
        'Warrior Goddess of Sun and Thunder',
        'Messenger Traversing Hackerspace',
        'Passerby of Wandering Cloud',
      ],
      ornamentSets: [
        'Fleet of the Ageless',
        'Broken Keel',
        'Penacony, Land of the Dreams',
        'Lushaka, the Sunken Seas',
        'Giant Tree of Rapt Brooding',
      ],
      mainStats: {
        body: ['Outgoing Healing', 'HP%'],
        feet: ['Speed'],
        sphere: ['HP%'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'HP%', 'Effect RES', 'DEF%'],
    },
    {
      source: icyVeinsNew('natasha', '2026-11-25'),
      lightCones: [
        'Night of Fright',
        "Unto Tomorrow's Morrow",
        'Multiplication',
        'Quid Pro Quo',
        'Post-Op Conversation',
      ],
      topSkills: ['ultimate', 'skill', 'talent'],
      relicSets: [
        'Warrior Goddess of Sun and Thunder',
        "Sacerdos' Relived Ordeal",
      ],
      ornamentSets: ['Fleet of the Ageless', 'Lushaka, the Sunken Seas'],
      mainStats: {
        body: ['Outgoing Healing'],
        feet: ['Speed'],
        sphere: ['HP%'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'HP%', 'Effect RES', 'DEF%'],
    },
  ]),
  build('yukong', [
    {
      source: hsrBuildJan2('yukong'),
      lightCones: [
        'Memories of the Past',
        "But the Battle Isn't Over",
        'Meshing Cogs',
        'Planetary Rendezvous',
      ],
      topSkills: ['skill', 'ultimate', 'talent', 'basic'],
      relicSets: ['Messenger Traversing Hackerspace'],
      ornamentSets: [
        'Broken Keel',
        'Fleet of the Ageless',
        'Penacony, Land of the Dreams',
        'Lushaka, the Sunken Seas',
        'Inert Salsotto',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Imaginary DMG', 'ATK%'],
        rope: ['Energy Regen', 'ATK%'],
      },
      speed: { text: 'faster than the main damage dealer' },
      subStats: ['Speed', 'HP%', 'DEF%', 'Effect RES'],
    },
    {
      source: icyVeinsNew('yukong', '2026-06-29'),
      lightCones: [
        'Past Self in Mirror',
        'Memories of the Past',
        "But the Battle Isn't Over",
        'Past and Future',
        'Planetary Rendezvous',
        'Meshing Cogs',
      ],
      topSkills: ['skill', 'ultimate', 'talent'],
      relicSets: ['Musketeer of Wild Wheat'],
      ornamentSets: [
        'Fleet of the Ageless',
        'Broken Keel',
        'Lushaka, the Sunken Seas',
        'Penacony, Land of the Dreams',
      ],
      mainStats: {
        body: ['HP%', 'DEF%'],
        feet: ['Speed', 'HP%', 'DEF%'],
        sphere: ['DEF%', 'HP%'],
        rope: ['ATK%', 'Energy Regen'],
      },
      speed: { text: 'one more than the main damage dealer' },
      subStats: ['Speed', 'HP%', 'DEF%'],
    },
  ]),
  build('hanya', [
    {
      source: hsrBuildJan2('hanya'),
      lightCones: [
        'Dance! Dance! Dance!',
        'Meshing Cogs',
        "But the Battle Isn't Over",
        'Planetary Rendezvous',
      ],
      topSkills: ['ultimate', 'talent', 'skill', 'basic'],
      relicSets: [
        'Messenger Traversing Hackerspace',
        "Sacerdos' Relived Ordeal",
        'Eagle of Twilight Line',
      ],
      ornamentSets: [
        'Broken Keel',
        'Fleet of the Ageless',
        'Penacony, Land of the Dreams',
        'Lushaka, the Sunken Seas',
        'Sprightly Vonwacq',
      ],
      mainStats: {
        body: ['HP%', 'DEF%'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'HP%', 'DEF%', 'Break Effect', 'Effect RES'],
    },
    {
      source: icyVeinsNew('hanya', '2026-05-29'),
      lightCones: [
        'Dance! Dance! Dance!',
        'Earthly Escapade',
        "But the Battle Isn't Over",
        'Memories of the Past',
        'Meshing Cogs',
        'Planetary Rendezvous',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],
      relicSets: ['Messenger Traversing Hackerspace', 'Eagle of Twilight Line'],
      ornamentSets: [
        'Lushaka, the Sunken Seas',
        'Fleet of the Ageless',
        'Broken Keel',
        'Penacony, Land of the Dreams',
      ],
      mainStats: {
        body: ['HP%', 'DEF%'],
        feet: ['Speed'],
        sphere: ['HP%', 'DEF%'],
        rope: ['Energy Regen'],
      },
      speed: { min: 160 },
      subStats: ['Speed', 'HP%', 'DEF%'],
    },
  ]),
  /* ---------- Leads and partners for more teams, added 2027-01-02 ---------- */
  build('the-herta', [
    {
      source: hsrBuildJan2('the-herta'),
      lightCones: [
        'Into the Unreachable Veil',
        'Today Is Another Peaceful Day',
        'Night on the Milky Way',
        'Before Dawn',
        "Geniuses' Repose",
        'Eternal Calculus',
        'The Seriousness of Breakfast',
      ],
      topSkills: ['talent', 'skill', 'ultimate'],
      relicSets: [
        'Scholar Lost in Erudition',
        'Hunter of Glacial Forest',
        'Poet of Mourning Collapse',
      ],
      ornamentSets: [
        'Izumo Gensei and Takama Divine Realm',
        'Rutilant Arena',
        'Firmament Frontline: Glamoth',
        'Sigonia, the Unclaimed Desolation',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Ice DMG', 'ATK%'],
        rope: ['ATK%', 'Energy Regen'],
      },
      speed: {},
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
    {
      source: icyVeinsNew('the-herta', '2026-06-29'),
      lightCones: [
        'Into the Unreachable Veil',
        'Today Is Another Peaceful Day',
        'Night on the Milky Way',
        "Geniuses' Repose",
        'The Day The Cosmos Fell',
        'Eternal Calculus',
      ],
      topSkills: ['talent', 'ultimate', 'skill'],
      // Poet of Mourning Collapse is left out: only for certain builds.
      relicSets: [
        'Scholar Lost in Erudition',
        'Genius of Brilliant Stars',
        'Hunter of Glacial Forest',
      ],
      ornamentSets: [
        'Izumo Gensei and Takama Divine Realm',
        'Rutilant Arena',
        'Sigonia, the Unclaimed Desolation',
        'Firmament Frontline: Glamoth',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['ATK%'],
        sphere: ['Ice DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: { text: 'no extra Speed' },
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%', 'Speed'],
    },
  ]),
  build(
    'anaxa',
    [
      {
        source: hsrBuildJan2('anaxa'),
        lightCones: [
          'Life Should Be Cast to Flames',
          'Into the Unreachable Veil',
          'The Great Cosmic Enterprise',
          'Today Is Another Peaceful Day',
          'Before Dawn',
        ],
        topSkills: ['skill', 'ultimate', 'talent'],
        relicSets: [
          'As Navigator Isee Sees It',
          'Wavestrider Captain',
          'Genius of Brilliant Stars',
          'Scholar Lost in Erudition',
          'Eagle of Twilight Line',
          'Divine-Querying Master Smith',
        ],
        ornamentSets: [
          'Izumo Gensei and Takama Divine Realm',
          'Rutilant Arena',
        ],
        mainStats: {
          body: ['CRIT Rate', 'CRIT DMG'],
          feet: ['Speed'],
          sphere: ['ATK%', 'Wind DMG'],
          rope: ['ATK%', 'Energy Regen'],
        },
        speed: {},
        subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
      },
      {
        source: icyVeinsNew('anaxa', '2025-10-14'),
        lightCones: [
          'Life Should Be Cast to Flames',
          'Into the Unreachable Veil',
          'The Great Cosmic Enterprise',
          'Today Is Another Peaceful Day',
          'Eternal Calculus',
          'Night on the Milky Way',
          "Geniuses' Repose",
          'The Seriousness of Breakfast',
          'Sagacity',
        ],
        topSkills: ['skill', 'talent', 'ultimate'],
        relicSets: ['Eagle of Twilight Line'],
        ornamentSets: [
          'Izumo Gensei and Takama Divine Realm',
          'Rutilant Arena',
        ],
        mainStats: {
          body: ['CRIT Rate', 'CRIT DMG'],
          feet: ['Speed', 'ATK%'],
          sphere: ['Wind DMG', 'ATK%'],
          rope: ['ATK%'],
        },
        speed: {},
        subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%'],
      },
    ],
    {
      note: {
        part: 'ornaments',
        text: 'Izumo Gensei and Takama Divine Realm only pays off with a second Erudition character on the team. Without one, wear Rutilant Arena.',
      },
    },
  ),
  build('aglaea', [
    {
      source: hsrBuildJan2('aglaea', '2026-12-30'),
      lightCones: [
        'Time Woven Into Gold',
        'Sweat Now, Cry Less',
        'Reminiscence',
        "Geniuses' Greetings",
      ],
      topSkills: ['basic', 'ultimate', 'memoSkill', 'memoTalent'],
      relicSets: [
        'Hero of Triumphant Song',
        'Scholar Lost in Erudition',
        'Musketeer of Wild Wheat',
      ],
      ornamentSets: [
        'The Wondrous BananAmusement Park',
        'Rutilant Arena',
        'Firmament Frontline: Glamoth',
        'Arcadia of Woven Dreams',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['ATK%', 'Speed'],
        sphere: ['Lightning DMG'],
        rope: ['Energy Regen', 'ATK%'],
      },
      speed: {},
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
    {
      source: icyVeinsNew('aglaea', '2025-06-21'),
      lightCones: [
        'Time Woven Into Gold',
        'Sweat Now, Cry Less',
        "Memory's Curtain Never Falls",
        "Geniuses' Greetings",
        'Reminiscence',
      ],
      topSkills: ['basic', 'memoSkill', 'memoTalent'],
      relicSets: ['Hero of Triumphant Song'],
      ornamentSets: [
        'The Wondrous BananAmusement Park',
        'Firmament Frontline: Glamoth',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Lightning DMG', 'ATK%'],
        rope: ['Energy Regen', 'ATK%'],
      },
      speed: { text: 'no extra Speed, 145 to 155, or 164 and more' },
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
  ]),
  build(
    'cipher',
    [
      {
        source: hsrBuildJan2('cipher'),
        lightCones: [
          'Lies Dance on the Breeze',
          'Resolution Shines As Pearls of Sweat',
        ],
        topSkills: ['talent', 'skill', 'ultimate'],
        relicSets: [
          'Messenger Traversing Hackerspace',
          'Pioneer Diver of Dead Waters',
          'Genius of Brilliant Stars',
        ],
        ornamentSets: [
          'Lushaka, the Sunken Seas',
          'Penacony, Land of the Dreams',
          'Fleet of the Ageless',
          'Firmament Frontline: Glamoth',
          'Izumo Gensei and Takama Divine Realm',
          'Inert Salsotto',
        ],
        mainStats: {
          body: ['Effect Hit Rate', 'CRIT DMG'],
          feet: ['Speed'],
          sphere: ['Quantum DMG', 'ATK%'],
          rope: ['Energy Regen', 'ATK%'],
        },
        speed: {},
        subStats: ['Speed', 'Effect Hit Rate', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
      },
      {
        source: icyVeinsNew('cipher', '2025-06-21'),
        lightCones: [
          'Lies Dance on the Breeze',
          'Holiday Thermae Escapade',
          'Resolution Shines As Pearls of Sweat',
          'Good Night and Sleep Well',
        ],
        topSkills: ['talent', 'basic', 'skill'],
        relicSets: ['Pioneer Diver of Dead Waters'],
        ornamentSets: [
          'Penacony, Land of the Dreams',
          'Lushaka, the Sunken Seas',
          'Firmament Frontline: Glamoth',
          'Giant Tree of Rapt Brooding',
          'Forge of the Kalpagni Lantern',
        ],
        mainStats: {
          body: ['Effect Hit Rate', 'CRIT DMG', 'CRIT Rate'],
          feet: ['Speed', 'ATK%'],
          sphere: ['Quantum DMG', 'ATK%'],
          rope: ['Energy Regen', 'ATK%'],
        },
        speed: { min: 170 },
        subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
      },
    ],
    {
      note: {
        part: 'relics',
        text: 'Two pieces each from two Speed sets also counts. Icy Veins puts that first, because it makes 170 Speed easier to reach.',
      },
    },
  ),
  build(
    'robin',
    [
      {
        source: hsrBuildJan2('robin'),
        lightCones: [
          'Flowing Nightglow',
          "But the Battle Isn't Over",
          "For Tomorrow's Journey",
          'If Time Were a Flower',
          'Past Self in Mirror',
          'Poised to Bloom',
          'Meshing Cogs',
        ],
        topSkills: ['ultimate', 'skill', 'talent'],
        relicSets: ['Musketeer of Wild Wheat'],
        ornamentSets: [
          'Sprightly Vonwacq',
          'Fleet of the Ageless',
          'Broken Keel',
          'Penacony, Land of the Dreams',
          'Lushaka, the Sunken Seas',
        ],
        mainStats: {
          body: ['ATK%'],
          feet: ['ATK%'],
          sphere: ['ATK%', 'Physical DMG'],
          rope: ['Energy Regen'],
        },
        speed: { min: 120 },
        subStats: ['ATK%', 'Speed', 'HP%', 'DEF%'],
      },
      {
        source: icyVeinsNew('robin', '2026-11-25'),
        lightCones: [
          'Flowing Nightglow',
          'Past Self in Mirror',
          "For Tomorrow's Journey",
          "But the Battle Isn't Over",
          'Poised to Bloom',
          'The Forever Victual',
          'Meshing Cogs',
        ],
        topSkills: ['ultimate', 'skill', 'talent'],
        // Icy Veins lists Musketeer as two pieces, with two from another ATK set.
        relicSets: ['Wavestrider Captain', 'Musketeer of Wild Wheat'],
        ornamentSets: [
          'Lushaka, the Sunken Seas',
          'Penacony, Land of the Dreams',
          'Sprightly Vonwacq',
          'Fleet of the Ageless',
        ],
        mainStats: {
          body: ['ATK%'],
          feet: ['ATK%'],
          sphere: ['ATK%'],
          rope: ['Energy Regen', 'ATK%'],
        },
        speed: { text: 'at least 120 with Sprightly Vonwacq' },
        subStats: ['Speed', 'ATK%', 'HP%', 'DEF%'],
      },
    ],
    {
      note: {
        part: 'relics',
        text: 'Two pieces each from two ATK sets also counts.',
      },
    },
  ),
  build('aventurine', [
    {
      source: hsrBuildJan2('aventurine'),
      lightCones: [
        'Inherently Unjust Destiny',
        'Journey, Forever Peaceful',
        'Moment of Victory',
        'Day One of My New Life',
        'Concert for Two',
        'Trend of the Universal Market',
        "Landau's Choice",
      ],
      topSkills: ['skill', 'talent', 'ultimate'],
      relicSets: [
        'Self-Enshrouded Recluse',
        'Knight of Purity Palace',
        'Pioneer Diver of Dead Waters',
      ],
      ornamentSets: [
        'Broken Keel',
        'Fleet of the Ageless',
        'Penacony, Land of the Dreams',
        'Lushaka, the Sunken Seas',
        'Inert Salsotto',
      ],
      mainStats: {
        body: ['DEF%', 'CRIT DMG'],
        feet: ['Speed', 'DEF%'],
        sphere: ['DEF%', 'Imaginary DMG'],
        rope: ['DEF%'],
      },
      speed: {},
      subStats: ['DEF%', 'Speed', 'CRIT DMG', 'CRIT Rate', 'Effect RES'],
    },
    {
      source: icyVeinsNew('aventurine', '2025-06-21'),
      lightCones: [
        'Inherently Unjust Destiny',
        'Journey, Forever Peaceful',
        'Moment of Victory',
        'Day One of My New Life',
        'Texture of Memories',
      ],
      topSkills: ['skill', 'talent', 'ultimate'],
      // Duran is left out: not recommended over the support sets.
      relicSets: ['Self-Enshrouded Recluse', 'Knight of Purity Palace'],
      ornamentSets: ['Broken Keel', 'Lushaka, the Sunken Seas'],
      mainStats: {
        body: ['DEF%', 'CRIT DMG'],
        feet: ['Speed', 'DEF%'],
        sphere: ['DEF%', 'Imaginary DMG'],
        rope: ['DEF%'],
      },
      speed: { min: 134 },
      subStats: ['DEF%', 'Speed', 'CRIT Rate', 'CRIT DMG'],
    },
  ]),
  build('feixiao', [
    {
      source: hsrBuildJan2('feixiao'),
      lightCones: [
        'I Venture Forth to Hunt',
        'Baptism of Pure Thought',
        'Worrisome, Blissful',
        'Swordplay',
        'Cruising in the Stellar Sea',
      ],
      topSkills: ['ultimate', 'talent', 'skill'],
      relicSets: ['The Wind-Soaring Valorous', 'The Ashblazing Grand Duke'],
      ornamentSets: [
        'Duran, Dynasty of Running Wolves',
        'Izumo Gensei and Takama Divine Realm',
        'Inert Salsotto',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['ATK%', 'Speed'],
        sphere: ['Wind DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: {},
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
    {
      source: icyVeinsNew('feixiao', '2025-06-21'),
      lightCones: [
        'I Venture Forth to Hunt',
        'Baptism of Pure Thought',
        'Cruising in the Stellar Sea',
        'Swordplay',
        'Return to Darkness',
        'Final Victor',
      ],
      topSkills: ['ultimate', 'talent', 'skill'],
      // Wavestrider Captain is left out: it needs Sunday or someone like them.
      relicSets: [
        'The Wind-Soaring Valorous',
        'The Ashblazing Grand Duke',
        'Scholar Lost in Erudition',
      ],
      ornamentSets: [
        'Duran, Dynasty of Running Wolves',
        'Firmament Frontline: Glamoth',
        'Izumo Gensei and Takama Divine Realm',
        'Inert Salsotto',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Wind DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: { min: 134 },
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
  ]),
  build('topaz-numby', [
    {
      source: hsrBuildJan2('topaz-numby'),
      lightCones: [
        'Worrisome, Blissful',
        'Swordplay',
        'Cruising in the Stellar Sea',
        'Only Silence Remains',
        'Final Victor',
      ],
      topSkills: ['skill', 'talent', 'ultimate'],
      relicSets: ['The Ashblazing Grand Duke', 'Pioneer Diver of Dead Waters'],
      ornamentSets: [
        'Duran, Dynasty of Running Wolves',
        'The Wondrous BananAmusement Park',
        'Izumo Gensei and Takama Divine Realm',
        'Inert Salsotto',
      ],
      mainStats: {
        body: ['CRIT Rate', 'CRIT DMG'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Fire DMG', 'ATK%'],
        rope: ['ATK%'],
      },
      speed: {},
      subStats: ['Speed', 'CRIT Rate', 'CRIT DMG', 'ATK%'],
    },
    {
      source: icyVeinsNew('topaz-and-numby', '2026-06-24'),
      lightCones: [
        'Worrisome, Blissful',
        'The Finale of a Lie',
        'Cruising in the Stellar Sea',
        'See You at the End',
        'Final Victor',
        'Swordplay',
        'Only Silence Remains',
      ],
      topSkills: ['skill', 'talent', 'ultimate'],
      relicSets: ['The Ashblazing Grand Duke', 'Pioneer Diver of Dead Waters'],
      ornamentSets: [
        'Duran, Dynasty of Running Wolves',
        'The Wondrous BananAmusement Park',
        'City of Converging Stars',
      ],
      mainStats: {
        body: ['CRIT DMG', 'CRIT Rate'],
        feet: ['Speed', 'ATK%'],
        sphere: ['Fire DMG'],
        rope: ['ATK%'],
      },
      speed: { min: 134 },
      subStats: ['CRIT Rate', 'CRIT DMG', 'ATK%', 'Speed'],
    },
  ]),
];
