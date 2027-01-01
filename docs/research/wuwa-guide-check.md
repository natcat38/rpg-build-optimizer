# WuWa guide check

What `src/wuwa/data.ts` says, for comparing against the pages. A new character gets a section here
before its data merges.

- **Prydwen:** read twice by an agent in a browser (2026-12-31 and 2027-01-01). Both reads match
  our file for all three characters.
- **Mobalytics:** read once by an agent on 2026-12-31. [Its terms](https://mobalytics.gg/terms/) bar
  software and agents from reading the site, so the owner does the second check. Done on
  2027-01-01 from the owner's screenshots of all three pages: everything matches.

## Numbers behind the damage estimate

Read on 2027-01-01.

| Number                                                    | Source                                                                                                                                                                                   |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Weapon scores, Hsin and Suoming                           | Prydwen character pages, first column (Unison). [wuwabuild](https://www.wuwabuild.com/resonators/hsin/build) repeats them, so it is not a second source                                  |
| Energy Regen 115% (top of Prydwen's range for both), 250% | Prydwen; Mobalytics for The Shorekeeper                                                                                                                                                  |
| Substat range: CRIT Rate 6.3 to 10.5, CRIT DMG 12.6 to 21 | [wuwa-tools](https://github.com/ahmdilhaam/wuwa-tools/blob/HEAD/src/lib/data/substats.ts) and [buffget](https://buffget.com/news/wuthering-waves-sub-stats-guide-12-crit-and-min-maxing) |
| 4-cost main stat: CRIT Rate 22, CRIT DMG 44               | [Game8](https://game8.co/games/Wuthering-Waves/archives/456278) and [wuwa_calc](https://github.com/Riley31415/wuwa_calc/blob/HEAD/src/echoes/mainstats.ts)                               |
| Heart of Sworn Vigil: 15% CRIT Rate                       | Set text on the official guide site                                                                                                                                                      |
| The Shorekeeper: up to 12.5% CRIT Rate and 25% CRIT DMG   | [Kit text](https://www.wuwabuild.com/resonators/shorekeeper/kit): 0.01% per 0.2% and per 0.1% Energy Regen                                                                               |

## Guides

For a new character, open the page, look at its skills, weapons and echoes sections, and tick what
matches.

## Hsin

[Mobalytics page](https://mobalytics.gg/wuthering-waves/characters/hsin-build-guide)

- [x] Best weapon: Blooming Jadehaven
- [x] Also lists: Lethean Elegy, Stringmaster, Freeze Frame, Whispers of Sirens, Rime-Draped Sprouts, Cosmic Ripples, Augment, Radiant Dawn, Fusion Accretion, Jinzhou Keeper
- [x] Echo set: Heart of Sworn Vigil
- [x] Main stats: CRIT Rate or CRIT DMG (4-cost), Electro DMG (3-cost, one may be ATK%), ATK% (1-cost)
- [x] Top three skills for Unison: Forte Circuit, Resonance Liberation, Intro

## Suoming

[Mobalytics page](https://mobalytics.gg/wuthering-waves/characters/suoming-build-guide)

- [x] Best weapon: Unspoken Rue
- [x] Also lists: Red Spring, Azure Oath, Frostburn, Everbright Polestar, Emerald Sentence, Emerald of Genesis, Feather Edge, Lumingloss
- [x] Echo sets: Heart of Sworn Vigil, or Moonlit Clouds at low investment
- [x] Main stats: same as Hsin
- [x] Top three skills as a Unison buffer: Forte Circuit, Intro, Normal Attack

## The Shorekeeper

[Mobalytics page](https://mobalytics.gg/wuthering-waves/characters/shorekeeper-build-guide)

- [x] Best weapon: Stellar Symphony
- [x] Also lists: Variation, Call of the Abyss
- [x] Echo set: Rejuvenating Glow. Halo of Starry Radiance is only for Jingran teams, so we leave it out
- [x] Main stats: CRIT DMG, HP% or Healing Bonus (4-cost), Energy Regen (3-cost, one may be Spectro DMG), HP% (1-cost)
- [x] Top skill: Intro. The rest are not ranked
