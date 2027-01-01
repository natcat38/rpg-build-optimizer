/**
 * Stat targets and light cone scores, typed in from the guides.
 *
 * Targets are Icy Veins' "Recommended Endgame Stats", in its stat order, from
 * the same pages `builds.ts` links to. They describe the character page outside
 * a fight unless `inBattle` is set. Speed is not here: it has its own step.
 * HP, DEF and ATK are left out where the guide lists them but does not put them
 * in its stat order. Trailblazer (Harmony) and (Remembrance) have no Icy Veins
 * page: no number for the first, Eneba's for the second.
 * Never fill a gap from memory.
 */
import type { GoalStat } from './types';

export interface Goal {
  stat: GoalStat;
  /** Missing when the guide says "as much as possible". */
  min?: number;
  /** More than this does nothing. Only when the guide gives a top. */
  max?: number;
  /** The guide counts bonuses gained during a fight. */
  inBattle?: true;
}

export interface Targets {
  goals: Goal[];
  /** Light cone -> a target that only holds while it is worn. */
  byCone?: Record<string, Goal>;
  /** Relic advice that depends on the light cone, in our words. */
  note?: { text: string; cones: string[]; worn: boolean };
}

type Row = [stat: GoalStat, min?: number, max?: number];
const goals = (...rows: Row[]): Goal[] =>
  rows.map(([stat, min, max]) => ({ stat, min, max }));
const during = (gs: Goal[]): Goal[] =>
  gs.map((g) => (g.stat === 'HP' ? g : { ...g, inBattle: true }));

const CR = 'CRIT Rate';
const CD = 'CRIT DMG';
const EHR = 'Effect Hit Rate';
const BE = 'Break Effect';

export const TARGETS: Record<string, Targets> = {
  arlan: { goals: goals([CR, 90], [CD, 124], ['ATK', 2700]) },
  clara: { goals: goals([CR, 90], [CD, 150], ['ATK', 4000]) },
  'dan-heng': { goals: goals([CR, 95], [CD, 130], ['ATK', 2400]) },
  guinaifen: { goals: goals([EHR, 70], ['ATK', 2500]) },
  hook: { goals: goals([CR, 80], [CD, 120], ['ATK', 2500]) },
  luka: { goals: goals(['ATK', 2500], [BE, 150], [EHR, 70]) },
  lynx: { goals: goals(['HP', 6000], ['DEF', 1000]) },
  'march-7th-preservation': {
    goals: goals([EHR, 70], ['DEF', 2600], ['HP', 3000]),
  },
  misha: { goals: goals([CR, 90], [CD, 120], ['ATK', 3000]) },
  qingque: { goals: goals([CR, 80], [CD, 125], ['ATK', 3000]) },
  sampo: { goals: goals([EHR, 75], ['ATK', 2900]) },
  // HP and DEF are left out: they only suit Icy Veins' Break build.
  sushang: { goals: goals([BE, 150]) },
  'trailblazer-destruction': {
    goals: goals([CR, 70], [CD, 130], ['ATK', 3000]),
  },
  'trailblazer-preservation': { goals: goals(['DEF', 3000], ['HP', 2000]) },
  xueyi: { goals: goals([CR, 70], [CD, 120], [BE, 150], ['ATK', 2500]) },
  yanqing: { goals: goals([CR, 30], [CD, 170], ['ATK', 2500]) },
  argenti: { goals: goals([CR, 70], [CD, 160], ['ATK', 3000]) },
  boothill: { goals: goals([BE, 240], ['HP', 3400], ['DEF', 1000]) },
  'dr-ratio': { goals: goals([CR, 70], [CD, 140], ['ATK', 3000]) },
  'fu-xuan': { goals: goals(['HP', 6500], ['DEF', 1600]) },
  herta: { goals: goals([CR, 75], [CD, 120], ['ATK', 2700]) },
  jade: { goals: goals([CR, 80], [CD, 120], ['ATK', 3200]) },
  'jing-yuan': { goals: goals([CR, 85], [CD, 170], ['ATK', 3400]) },
  'march-7th-the-hunt': { goals: goals([CR, 75], [CD, 150], ['ATK', 2000]) },
  moze: { goals: goals([CR, 80, 100], [CD, 120], ['ATK', 2400]) },
  rappa: { goals: goals([BE, 170], ['ATK', 3200]) },
  seele: { goals: goals([CR, 90, 100], [CD, 150], ['ATK', 3400]) },
  // Effect Hit Rate is from HSR Build: Icy Veins puts it first without a number.
  'silver-wolf': { goals: goals([EHR, 50, 67], [CR, 50], ['ATK', 2380]) },
  aglaea: { goals: goals([CR, 80, 100], [CD, 130], ['ATK', 1800]) },
  anaxa: { goals: goals([CR, 80, 100], [CD, 110], ['ATK', 2800]) },
  aventurine: { goals: goals(['DEF', 4000], [CR, 30, 52], [CD, 100]) },
  cipher: {
    goals: goals([CR, 80, 100], [CD, 100], ['ATK', 2200]),
    note: {
      text: 'In an Acheron team with this light cone, Icy Veins wants at least 38.8% Effect Hit Rate, so use an Effect Hit Rate body piece.',
      cones: ['Lies Dance on the Breeze'],
      worn: false,
    },
  },
  feixiao: { goals: goals([CR, 80, 100], [CD, 110], ['ATK', 2600]) },
  // No stat table on either page.
  robin: { goals: [] },
  bronya: { goals: [] },
  bailu: { goals: [] },
  gepard: { goals: [] },
  'the-herta': { goals: goals([CR, 90], [CD, 120], ['ATK', 3500]) },
  'topaz-numby': { goals: goals([CR, 90], [CD, 150], ['ATK', 2900]) },
  acheron: { goals: goals([CR, 70], [CD, 180], ['ATK', 3650]) },
  // HSR Build: her own trace adds 50% CRIT Rate, so 100% is during a fight.
  'astra-yao': {
    goals: [
      { stat: CR, min: 100, inBattle: true },
      ...goals(['ATK', 3000], [CD, 90]),
    ],
  },
  aha: { goals: goals([CR, 100], [CD]) },
  archer: { goals: goals([CR, 80, 100], [CD, 110], ['ATK', 2800]) },
  // No stat table on either page.
  asta: { goals: [] },
  'aventurine-waveflair': {
    goals: goals([CR, 90, 100], [CD, 120], ['ATK', 1400]),
  },
  ashveil: { goals: goals([CR, 90, 100], [CD, 100], ['ATK', 2000]) },
  'black-swan': {
    goals: goals([EHR, 120, 120], ['ATK', 3600]),
    note: {
      text: 'This light cone gives no Effect Hit Rate, so Icy Veins says you need an Effect Hit Rate body piece.',
      cones: [
        'Reforged Remembrance',
        'Those Many Springs',
        'Why Does the Ocean Sing',
        'Eyes of the Prey',
      ],
      worn: false,
    },
  },
  castorice: { goals: goals([CD, 180], [CR, 99], ['HP', 9000]) },
  cerydra: { goals: during(goals(['ATK', 4000])) },
  cyrene: { goals: goals([CR, 50], [CD, 100], ['HP', 5000]) },
  'dan-heng-imbibitor-lunae': {
    goals: goals([CR, 100], [CD, 160], ['ATK', 3000]),
  },
  'dan-heng-permansor-terrae': { goals: goals(['ATK', 3400]) },
  ellen: { goals: goals([CR, 90, 100], [CD, 150], ['ATK', 2800]) },
  evanescia: { goals: goals([CR, 60], [CD, 245], ['ATK', 1900]) },
  evernight: { goals: during(goals([CR, 100], [CD, 250], ['HP', 6500])) },
  firefly: { goals: goals([BE, 235], ['ATK', 2500]) },
  fugue: { goals: goals([BE, 180], [EHR, 38]) },
  gallagher: { goals: goals([BE, 60], ['HP', 4500], ['DEF', 1000]) },
  gilgamesh: { goals: goals([CR, 90, 100], [CD, 140], ['ATK', 2400]) },
  hanya: { goals: goals(['HP', 3600], ['DEF', 1100]) },
  'himeko-nova': { goals: goals([CR, 90, 100], [CD, 120], ['ATK', 3600]) },
  huohuo: { goals: goals(['HP', 6000]) },
  hyacine: { goals: goals(['HP', 5000], [CD, 80]) },
  hysilens: { goals: goals([EHR, 120, 120], ['ATK', 3400]) },
  // HSR Build: more than 140% Effect Hit Rate does nothing.
  jiaoqiu: { goals: goals([EHR, 140, 140], ['ATK', 4000]) },
  kafka: { goals: goals([EHR, 75, 75], ['ATK', 2600]) },
  lingsha: { goals: goals([BE, 100], ['ATK', 2300]) },
  luocha: { goals: goals(['ATK', 2600], ['HP', 3500], ['DEF', 1000]) },
  mydei: { goals: goals([CD, 160], [CR, 60], ['HP', 8000]) },
  // No stat table on either page.
  natasha: { goals: [] },
  phainon: { goals: goals([CR, 80, 100], [CD, 140], ['ATK', 3200]) },
  'mortenax-blade': {
    goals: goals([CR, 90, 100], [CD, 160], ['HP', 6500]),
    // Needed for the light cone's debuff to land every time.
    byCone: {
      'Before the Tutorial Mission Starts': { stat: EHR, min: 28, max: 28 },
      'Resolution Shines As Pearls of Sweat': { stat: EHR, min: 67, max: 67 },
      'Holiday Thermae Escapade': { stat: EHR, min: 67, max: 67 },
    },
  },
  pearl: { goals: goals(['DEF', 2400]) },
  // The build that supports Archer, which is her team here.
  'rin-tohsaka': { goals: goals([CR, 80, 100], [CD, 120], ['ATK', 2400]) },
  'robin-summeretto': { goals: goals(['HP', 5000], [CD, 100], [CR, 90]) },
  // The table says 140%+, and the text aims for 160% before a fight.
  'ruan-mei': { goals: goals([BE, 140, 160]) },
  saber: {
    goals: goals([CR, 60, 80], [CD, 140], ['ATK', 2400]),
    note: {
      text: 'With this light cone, CRIT DMG is slightly better than ATK% on relics.',
      cones: ['A Thankless Coronation'],
      worn: true,
    },
  },
  'silver-wolf-lv-999': { goals: goals([CR, 95, 100], [CD, 100]) },
  sparkle: { goals: goals([CD, 150]) },
  sparxie: { goals: goals([CR, 95, 100], [CD, 140]) },
  sunday: { goals: goals([CD, 140]) },
  'the-dahlia': {
    goals: goals([BE, 180]),
    note: {
      text: 'With this light cone, an Effect Hit Rate body piece also works. It helps the light cone weaken enemies more often.',
      cones: [
        'Lies Dance on the Breeze',
        'Holiday Thermae Escapade',
        'Resolution Shines As Pearls of Sweat',
      ],
      worn: true,
    },
  },
  'trailblazer-elation': { goals: goals([CR], [CD], ['ATK', 2200]) },
  // HSR Build: no number, "as much Break Effect as possible".
  'trailblazer-harmony': { goals: goals([BE]) },
  // Eneba, counted once Mem attacks regularly.
  'trailblazer-remembrance': { goals: during(goals([CD, 180])) },
  tribbie: {
    goals: goals([CR, 80], [CD, 200], ['HP', 6500]),
    note: {
      text: 'With this light cone, an HP% rope can replace the Energy Regen one.',
      cones: ['If Time Were a Flower'],
      worn: true,
    },
  },
  welt: { goals: goals([EHR, 80], [CR, 70], [CD, 120], ['ATK', 2900]) },
  yukong: { goals: goals(['HP', 3800], ['DEF', 1400]) },
  'yao-guang': {
    goals: goals([CR, 82], [CD, 80]),
    byCone: { 'When She Decided to See': { stat: CR, min: 72 } },
  },
};

/**
 * How light cones compare for one character: higher is better. One list per
 * guide that scores them, never mixed, because each starts from a different
 * 100. Five-star ones from warps at one copy, the rest at five, as the guides
 * tested them. A warp one that was only tested at five copies is left out.
 */
export const CONE_SCORES: Record<string, Record<string, number>[]> = {
  arlan: [
    {
      'On the Fall of an Aeon': 100,
      'The Unreachable Side': 98.2,
      'A Secret Vow': 94.4,
    },
  ],
  'trailblazer-destruction': [
    {
      'On the Fall of an Aeon': 100,
      'A Secret Vow': 90.5,
      'Indelible Promise': 85.86,
    },
  ],
  'dan-heng': [
    {
      'In the Night': 108.54,
      Swordplay: 106.67,
      'Only Silence Remains': 100.04,
      'Cruising in the Stellar Sea': 100,
      'Sleep Like the Dead': 95.16,
      'Return to Darkness': 94.13,
    },
  ],
  yanqing: [
    {
      'In the Night': 109.89,
      Swordplay: 107.65,
      'Only Silence Remains': 100.65,
      'Cruising in the Stellar Sea': 100,
      'Sleep Like the Dead': 98.31,
    },
  ],
  hook: [
    {
      'On the Fall of an Aeon': 100,
      'Woof! Walk Time!': 92.36,
      'A Secret Vow': 87.62,
    },
  ],
  qingque: [
    {
      'Yet Hope Is Priceless': 105.66,
      'Night on the Milky Way': 104.7,
      "Geniuses' Repose": 103.62,
      'Eternal Calculus': 103.26,
      'Before Dawn': 102.89,
      'Today Is Another Peaceful Day': 100,
      'The Seriousness of Breakfast': 93.7,
    },
  ],
  sushang: [
    {
      'Sailing Towards a Second Life': 109.04,
      Swordplay: 100,
      'Cruising in the Stellar Sea': 96.12,
      'Only Silence Remains': 95.37,
    },
  ],
  xueyi: [{ 'Indelible Promise': 102.12, 'On the Fall of an Aeon': 100 }],
  // Herta and Moze have no scores: HSR Build does not rank by them.
  jade: [
    {
      'Yet Hope Is Priceless': 109.05,
      'Before Dawn': 100.49,
      'Today Is Another Peaceful Day': 100,
      'Night on the Milky Way': 99.21,
      "Geniuses' Repose": 90.45,
      'Eternal Calculus': 88.45,
      'The Seriousness of Breakfast': 88.16,
      'The Birth of the Self': 87.36,
    },
  ],
  'jing-yuan': [
    {
      'Before Dawn': 107.7,
      'A Dream Scented in Wheat': 100.11,
      'Today Is Another Peaceful Day': 100,
      "Geniuses' Repose": 95.02,
      'The Seriousness of Breakfast': 91.21,
    },
    {
      'Life Should Be Cast to Flames': 119.73,
      'A Star That Lights the Night': 116.84,
      'Before Dawn': 106.72,
      'Yet Hope Is Priceless': 106.43,
      'A Dream Scented in Wheat': 105.88,
      'An Instant Before A Gaze': 100.24,
      'Eternal Calculus': 100,
      'Into the Unreachable Veil': 99.69,
      'The Day The Cosmos Fell': 99.22,
      'Night on the Milky Way': 99.16,
      'Today Is Another Peaceful Day': 98.73,
      'The Seriousness of Breakfast': 94.39,
    },
  ],
  boothill: [
    {
      'Sailing Towards a Second Life': 113.16,
      'Shadowed by Night': 100,
      Adversarial: 89.83,
      'River Flows in Spring': 89.31,
      Swordplay: 86.78,
      'Cruising in the Stellar Sea': 86.24,
    },
  ],
  rappa: [
    {
      'Ninjutsu Inscription: Dazzling Evilbreaker': 120.11,
      'After the Charmony Fall': 100,
      'Eternal Calculus': 95.38,
      'Make the World Clamor': 83.97,
    },
  ],
  'dr-ratio': [
    {
      'Baptism of Pure Thought': 116.12,
      'Worrisome, Blissful': 107.17,
      'Only Silence Remains': 101.41,
      'Cruising in the Stellar Sea': 100,
      'In the Night': 95.75,
    },
  ],
  seele: [
    {
      'The Hell Where Ideals Burn': 116.16,
      'In the Night': 106.37,
      'Cruising in the Stellar Sea': 100,
    },
  ],
  argenti: [
    {
      'Into the Unreachable Veil': 115.65,
      'An Instant Before A Gaze': 106.27,
      'Today Is Another Peaceful Day': 100,
      'Night on the Milky Way': 97.18,
      'Eternal Calculus': 97,
      "Geniuses' Repose": 95.77,
    },
  ],
  'march-7th-the-hunt': [
    {
      'In the Night': 103.11,
      Swordplay: 100.68,
      'Worrisome, Blissful': 100.11,
      'Cruising in the Stellar Sea': 100,
    },
  ],
  'the-herta': [
    {
      'Into the Unreachable Veil': 114.35,
      'Today Is Another Peaceful Day': 100,
      'Night on the Milky Way': 97.42,
      'Before Dawn': 96.95,
      "Geniuses' Repose": 94.99,
      'Eternal Calculus': 93.31,
      'The Seriousness of Breakfast': 89.19,
    },
  ],
  anaxa: [
    {
      'Life Should Be Cast to Flames': 117,
      'Into the Unreachable Veil': 115.12,
      'The Great Cosmic Enterprise': 100,
      'Today Is Another Peaceful Day': 99.57,
      'Before Dawn': 98.68,
    },
    {
      'Life Should Be Cast to Flames': 120,
      'Into the Unreachable Veil': 104,
      'The Great Cosmic Enterprise': 100,
      'Today Is Another Peaceful Day': 100,
      'Eternal Calculus': 93,
      'Night on the Milky Way': 92.6,
      "Geniuses' Repose": 91,
      'The Seriousness of Breakfast': 89,
      Sagacity: 86.5,
    },
  ],
  aglaea: [
    {
      'Time Woven Into Gold': 121.94,
      'Sweat Now, Cry Less': 108.85,
      Reminiscence: 100.9,
      "Geniuses' Greetings": 97.82,
    },
    {
      'Time Woven Into Gold': 124.1,
      'Sweat Now, Cry Less': 107.2,
      "Memory's Curtain Never Falls": 98.2,
      "Geniuses' Greetings": 97.8,
      Reminiscence: 93,
    },
  ],
  cipher: [
    {
      'Lies Dance on the Breeze': 114.8,
      'Holiday Thermae Escapade': 101.5,
      'Resolution Shines As Pearls of Sweat': 100,
      'Good Night and Sleep Well': 95,
    },
  ],
  // Icy Veins gives Swordplay a range, 98 to 101, so it has no score there.
  feixiao: [
    {
      'I Venture Forth to Hunt': 121.84,
      'Baptism of Pure Thought': 115.07,
      'Worrisome, Blissful': 106.62,
      Swordplay: 100.23,
      'Cruising in the Stellar Sea': 100,
    },
    {
      'I Venture Forth to Hunt': 111.6,
      'Baptism of Pure Thought': 110.6,
      'Cruising in the Stellar Sea': 100,
      'Return to Darkness': 97.8,
      'Final Victor': 95.6,
    },
  ],
  'topaz-numby': [
    {
      'Worrisome, Blissful': 112,
      Swordplay: 103.14,
      'Cruising in the Stellar Sea': 100,
      'Only Silence Remains': 98.55,
      'Final Victor': 93.88,
    },
  ],
  'dan-heng-imbibitor-lunae': [
    {
      'Brighter Than the Sun': 110.73,
      'On the Fall of an Aeon': 100,
      'Something Irreplaceable': 92.28,
    },
  ],
  phainon: [
    {
      'Thus Burns the Dawn': 133.69,
      'On the Fall of an Aeon': 100,
      'Something Irreplaceable': 98.17,
      'A Trail of Bygone Blood': 97.87,
    },
    {
      'Thus Burns the Dawn': 131.9,
      'On the Fall of an Aeon': 100,
      'Something Irreplaceable': 99.3,
      'A Trail of Bygone Blood': 99.2,
      'Nowhere to Run': 94.5,
      'Indelible Promise': 91.6,
      'A Secret Vow': 90.9,
      'Ninja Record: Sound Hunt': 87.4,
      'Collapsing Sky': 80.8,
    },
  ],
  mydei: [
    {
      'Flame of Blood, Blaze My Path': 138.1,
      'The Unreachable Side': 116.95,
      'A Secret Vow': 109.89,
      'Ninja Record: Sound Hunt': 100,
      'Flames Afar': 96.69,
    },
  ],
  'aventurine-waveflair': [
    {
      'Summer Rides the Surf': 123.82,
      "Today's Good Luck": 109.12,
      'Welcome to the Cosmic City': 108.77,
      'Until the Flowers Bloom Again': 108.49,
      'A Little Getaway': 106.78,
      "Mushy Shroomy's Adventures": 100,
    },
    {
      'Summer Rides the Surf': 120,
      'Until the Flowers Bloom Again': 109,
      "Today's Good Luck": 107,
      'A Little Getaway': 106,
      'Welcome to the Cosmic City': 102,
      'Dazzled by a Flowery World': 102,
      "Mushy Shroomy's Adventures": 100,
    },
  ],
  ellen: [
    {
      'No Shifts on Rainy Days': 106.42,
      'Thus Burns the Dawn': 105.96,
      'On the Fall of an Aeon': 100,
      'I Am As You Behold': 98.6,
      'A Secret Vow': 96.56,
      'Brighter Than the Sun': 95.38,
    },
  ],
  acheron: [
    {
      'Along the Passing Shore': 125.5,
      'Incessant Rain': 107.8,
      'Good Night and Sleep Well': 100,
      'Boundless Choreo': 95.5,
    },
  ],
  aha: [
    {
      'Upon the First Echo of "Aha"': 117.5,
      "Mushy Shroomy's Adventures": 100,
      'Elation Brimming With Blessings': 96.7,
      "See You at the World's End!": 95.8,
    },
  ],
  archer: [
    {
      'The Finale of a Lie': 120.5,
      'The Hell Where Ideals Burn': 113,
      'Baptism of Pure Thought': 101.8,
      'Cruising in the Stellar Sea': 100,
      'See You at the End': 96.2,
      'Only Silence Remains': 95,
    },
    {
      'The Hell Where Ideals Burn': 112.2,
      'Cruising in the Stellar Sea': 100,
      Swordplay: 97.5,
      'See You at the End': 96.8,
      'In the Night': 93.8,
      'Final Victor': 90.3,
    },
  ],
  ashveil: [
    {
      'The Finale of a Lie': 124.9,
      'Baptism of Pure Thought': 110.4,
      'The Hell Where Ideals Burn': 109.5,
      'Worrisome, Blissful': 100.2,
      'Cruising in the Stellar Sea': 100,
      'See You at the End': 88.5,
    },
  ],
  'black-swan': [
    {
      'Reforged Remembrance': 107.9,
      'Holiday Thermae Escapade': 106.1,
      'Why Does the Ocean Sing': 105.1,
      'Lies Dance on the Breeze': 104.5,
      'Resolution Shines As Pearls of Sweat': 103.9,
      'Eyes of the Prey': 100,
      'Patience Is All You Need': 99.4,
      'Good Night and Sleep Well': 99,
      Fermata: 93.6,
    },
  ],
  castorice: [
    {
      'Make Farewells More Beautiful': 123.1,
      'The Flower Remembers': 109,
      'Sweat Now, Cry Less': 107.5,
      'Time Waits for No One': 93.2,
      "The Story's Next Page": 92.7,
      'Post-Op Conversation': 87.1,
      'Victory In a Blink': 86.8,
    },
  ],
  evanescia: [
    {
      'Until the Flowers Bloom Again': 127,
      "Today's Good Luck": 112.5,
      'Dazzled by a Flowery World': 110.4,
      "Mushy Shroomy's Adventures": 100,
      'Tomorrow, Together': 97.6,
    },
  ],
  evernight: [
    {
      "To Evernight's Stars": 124.3,
      'Make Farewells More Beautiful': 122.7,
      'Sweat Now, Cry Less': 107.7,
      "The Story's Next Page": 95.9,
      'Time Waits for No One': 93.2,
    },
    {
      "To Evernight's Stars": 114.4,
      'Make Farewells More Beautiful': 112.7,
      'Long May Rainbows Adorn the Sky': 108,
      'Sweat Now, Cry Less': 104.7,
      'The Flower Remembers': 100.7,
      "Memory's Curtain Never Falls": 97.2,
    },
  ],
  firefly: [
    {
      'Whereabouts Should Dreams Rest': 117.8,
      'Thus Burns the Dawn': 115.6,
      'On the Fall of an Aeon': 100,
      'Indelible Promise': 98.1,
    },
  ],
  gilgamesh: [
    {
      'I Am As You Behold': 106.9,
      'A Thankless Coronation': 103.7,
      'Thus Burns the Dawn': 101.2,
      'A Trail of Bygone Blood': 100.5,
      'On the Fall of an Aeon': 100,
      'A Secret Vow': 97.2,
    },
    {
      'I Am As You Behold': 106,
      'A Thankless Coronation': 101,
      'On the Fall of an Aeon': 100,
      'A Trail of Bygone Blood': 98,
      'A Secret Vow': 94,
    },
  ],
  'himeko-nova': [
    {
      'A Star That Lights the Night': 139.8,
      'Into the Unreachable Veil': 118.7,
      'Night on the Milky Way': 111.4,
      'Today Is Another Peaceful Day': 105.2,
      'The Day The Cosmos Fell': 101,
      'The Seriousness of Breakfast': 100,
    },
    {
      'A Star That Lights the Night': 133,
      'Into the Unreachable Veil': 117,
      'Night on the Milky Way': 110,
      'Before Dawn': 108,
      'Today Is Another Peaceful Day': 107,
      "Geniuses' Repose": 105,
      'The Day The Cosmos Fell': 102,
      'The Seriousness of Breakfast': 100,
    },
  ],
  hysilens: [
    {
      'Why Does the Ocean Sing': 125.8,
      'Reforged Remembrance': 120.6,
      'Those Many Springs': 112.5,
      'Patience Is All You Need': 105.8,
      'Eyes of the Prey': 100,
      'Good Night and Sleep Well': 97.3,
      "It's Showtime": 93.3,
    },
    {
      'Why Does the Ocean Sing': 114,
      'Reforged Remembrance': 113.3,
      'Holiday Thermae Escapade': 105.2,
      'Lies Dance on the Breeze': 104.2,
      'Resolution Shines As Pearls of Sweat': 100.5,
      'Good Night and Sleep Well': 100.5,
      'Eyes of the Prey': 100,
      Fermata: 93.6,
    },
  ],
  kafka: [
    {
      'Before the Tutorial Mission Starts': 100,
      'Lies Dance on the Breeze': 91.6,
      'Patience Is All You Need': 85.6,
      'Holiday Thermae Escapade': 83.7,
      'Resolution Shines As Pearls of Sweat': 80.1,
      'Eyes of the Prey': 76.1,
    },
  ],
  'mortenax-blade': [
    {
      'Reforged in Hellfire': 117,
      'Lies Dance on the Breeze': 112,
      'Resolution Shines As Pearls of Sweat': 100,
      'Holiday Thermae Escapade': 96,
      'Along the Passing Shore': 95,
      'Before the Tutorial Mission Starts': 95,
      'Good Night and Sleep Well': 95,
    },
  ],
  pearl: [
    {
      'Colors for Tomorrow': 108,
      'Until the Flowers Bloom Again': 108,
      "Mushy Shroomy's Adventures": 100,
    },
  ],
  'rin-tohsaka': [
    {
      'Flickering Stars': 114,
      'Into the Unreachable Veil': 102,
      'Today Is Another Peaceful Day': 100,
      'Eternal Calculus': 98,
      'The Day The Cosmos Fell': 96,
      'Make the World Clamor': 96,
    },
  ],
  'robin-summeretto': [
    {
      'Rise and Sing': 113,
      'Long May Rainbows Adorn the Sky': 113,
      'This Love, Forever': 106,
      'Make Farewells More Beautiful': 105,
      "To Evernight's Stars": 103,
      "The Story's Next Page": 102,
      'The Flower Remembers': 101,
      'Time Woven Into Gold': 100,
      "Memory's Curtain Never Falls": 100,
    },
  ],
  saber: [
    {
      'A Thankless Coronation': 116.3,
      'I Am As You Behold': 109.9,
      'On the Fall of an Aeon': 100,
      'Thus Burns the Dawn': 99.8,
      'A Trail of Bygone Blood': 95.4,
      'A Secret Vow': 84.3,
    },
    {
      'A Thankless Coronation': 120.1,
      'Thus Burns the Dawn': 116,
      'On the Fall of an Aeon': 100,
      'A Trail of Bygone Blood': 99,
      'Something Irreplaceable': 94.9,
      'A Secret Vow': 91,
    },
  ],
  'silver-wolf-lv-999': [
    {
      'Welcome to the Cosmic City': 133.3,
      "Today's Good Luck": 112.5,
      "Mushy Shroomy's Adventures": 100,
    },
    {
      'Welcome to the Cosmic City': 116,
      "Mushy Shroomy's Adventures": 100,
      "Today's Good Luck": 99,
    },
  ],
  sparxie: [
    {
      'Dazzled by a Flowery World': 123.3,
      "Today's Good Luck": 113.3,
      "Mushy Shroomy's Adventures": 100,
    },
    {
      'Dazzled by a Flowery World': 123,
      "Mushy Shroomy's Adventures": 107,
      "Today's Good Luck": 102,
    },
  ],
  tribbie: [{ 'If Time Were a Flower': 139.2, 'Dance! Dance! Dance!': 100 }],
};
