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

| Number                                                                          | Source                                                                                                                                                                                   |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Weapon scores, Hsin and Suoming                                                 | Prydwen character pages, first column (Unison). [wuwabuild](https://www.wuwabuild.com/resonators/hsin/build) repeats them, so it is not a second source                                  |
| Energy Regen 115% (top of Prydwen's range for both), 250%                       | Prydwen; Mobalytics for The Shorekeeper                                                                                                                                                  |
| Substat range: CRIT Rate 6.3 to 10.5, CRIT DMG 12.6 to 21                       | [wuwa-tools](https://github.com/ahmdilhaam/wuwa-tools/blob/HEAD/src/lib/data/substats.ts) and [buffget](https://buffget.com/news/wuthering-waves-sub-stats-guide-12-crit-and-min-maxing) |
| 4-cost main stat: CRIT Rate 22, CRIT DMG 44                                     | [Game8](https://game8.co/games/Wuthering-Waves/archives/456278) and [wuwa_calc](https://github.com/Riley31415/wuwa_calc/blob/HEAD/src/echoes/mainstats.ts)                               |
| Heart of Sworn Vigil: 15% CRIT Rate                                             | Set text on the official guide site                                                                                                                                                      |
| Wishes of Quiet Snowfall: 25% CRIT Rate, only after Resonance Liberation damage | Set text on the official guide site. Counted for Hiyuki, not Lucilla                                                                                                                     |
| Song of Feathered Trace: 20% CRIT Rate, only after Havoc Bane                   | Set text on the official guide site                                                                                                                                                      |
| Heart of Evil's Purge: 20% CRIT DMG, only after Tune Strain                     | Set text on the official guide site                                                                                                                                                      |
| Hiyuki: 40% CRIT DMG                                                            | [Kit text](https://www.wuwabuild.com/resonators/hiyuki/kit), Fine Snow at 1 stack                                                                                                        |
| Yangyang: Xuanling: 160% and up to 150% CRIT DMG, main attacks only             | [Kit text](https://www.wuwabuild.com/resonators/yangyang-xuanling/kit). We count it all, so CRIT Rate reads a little high                                                                |
| The Shorekeeper: up to 12.5% CRIT Rate and 25% CRIT DMG                         | [Kit text](https://www.wuwabuild.com/resonators/shorekeeper/kit): 0.01% per 0.2% and per 0.1% Energy Regen                                                                               |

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

## One guide: Prydwen only

Read twice by an agent in a browser on 2027-01-01. The second read matches the first, and our file
was typed from them. Nobody has compared these with a second guide.

### Hiyuki

[Prydwen page](https://www.prydwen.gg/wuthering-waves/characters/hiyuki)

- [x] Weapons: 8, Frostburn best
- [x] Echo set: Wishes of Quiet Snowfall
- [x] Main stats: CRIT Rate or CRIT DMG (4-cost), Glacio DMG (3-cost, one may be ATK%), ATK% (1-cost)
- [x] Top three skills: Resonance Liberation, Basic Attack, Forte Circuit
- [x] Energy Regen: 120%

### Lucilla (Glacio Chafe)

[Prydwen page](https://www.prydwen.gg/wuthering-waves/characters/lucilla)

- [x] Weapons: 11, Freeze Frame best, first column
- [x] Echo set: Wishes of Quiet Snowfall or Moonlit Clouds, both at 100%
- [x] Main stats: CRIT Rate or CRIT DMG (4-cost), Glacio DMG (3-cost, one may be ATK%), ATK% (1-cost)
- [x] Top three skills: Resonance Liberation, Resonance Skill, Forte Circuit
- [x] Energy Regen: 100%

### Suisui

[Prydwen page](https://www.prydwen.gg/wuthering-waves/characters/suisui)

- [x] Weapons: Firstlight's Herald, Stellar Symphony, Variation, Call of the Abyss
- [x] Echo set: Song of Feathered Trace, then Rejuvenating Glow
- [x] Main stats: CRIT DMG (4-cost), Energy Regen (3-cost, one may be HP%), HP% (1-cost)
- [x] Top three skills: Intro, Forte Circuit, Resonance Skill
- [x] Energy Regen: 260%

### Yangyang: Xuanling

[Prydwen page](https://www.prydwen.gg/wuthering-waves/characters/yangyang-xuanling)

- [x] Weapons: 9, Azure Oath best
- [x] Echo set: Song of Feathered Trace
- [x] Main stats: CRIT Rate or CRIT DMG (4-cost), Havoc DMG (3-cost, one may be ATK%), ATK% (1-cost)
- [x] Top three skills: Forte Circuit, Resonance Liberation, Basic Attack
- [x] Energy Regen: 107% to 119%, we use 119%

### Chisa (second slot)

[Prydwen page](https://www.prydwen.gg/wuthering-waves/characters/chisa)

- [x] Weapons: 9, Kumokiri best, scored in an Aemeath and Denia team
- [x] Echo set: Moonlit Clouds in this team. Rejuvenating Glow is for the third slot
- [x] Main stats: CRIT Rate or CRIT DMG (4-cost), Havoc DMG (3-cost, one may be ATK%), ATK% (1-cost)
- [x] Top three skills: Forte Circuit, Resonance Liberation, Basic Attack
- [x] Energy Regen: 125%

### Qingxiao

[Prydwen page](https://www.prydwen.gg/wuthering-waves/characters/qingxiao)

- [x] Weapons: 11, Glint of Clouds best
- [x] Echo set: Heart of Evil's Purge
- [x] Main stats: CRIT Rate or CRIT DMG (4-cost), Aero DMG (3-cost, one may be ATK%), ATK% (1-cost)
- [x] Top three skills: Forte Circuit, Resonance Liberation, Basic Attack
- [x] Energy Regen: 110% to 115%, we use 115%

### Denia (Tune Strain)

[Prydwen page](https://www.prydwen.gg/wuthering-waves/characters/denia)

- [x] Weapons: 12, Forged Dwarf Star best, second column
- [x] Echo set: Reel of Spliced Memories. Chromatic Foam is for Fusion Burst teams
- [x] Main stats: CRIT Rate or CRIT DMG (4-cost), Fusion DMG (3-cost, one may be ATK%), ATK% (1-cost)
- [x] Top three skills: Resonance Liberation, Forte Circuit, Resonance Skill
- [x] Energy Regen: 108% to 122% in Fusion Burst teams, we use 122%. No number is given for Tune Strain

### Mornye

[Prydwen page](https://www.prydwen.gg/wuthering-waves/characters/mornye)

- [x] Weapons: Starfield Calibrator, Discord, Broadblade#41
- [x] Echo set: Halo of Starry Radiance, then Rejuvenating Glow
- [x] Main stats: DEF% or Healing Bonus (4-cost), Energy Regen (3-cost, one may be Fusion DMG), DEF% (1-cost)
- [x] Top two skills: Resonance Liberation, Forte Circuit. The third depends on the role
- [x] Energy Regen: 240%

## Batch 2: Prydwen only

Read on 2027-01-01, then checked by script: every weapon score, skill order and set in our file
against the page text. A second load of each page was identical. Main stats are the usual damage
dealer's (CRIT 4-cost, element 3-cost with one ATK% allowed, ATK% 1-cost) unless a row says so.

| Build                                                                                                     | Weapons                           | Echo set                         | Top three skills                                     | Energy Regen                                                                   |
| --------------------------------------------------------------------------------------------------------- | --------------------------------- | -------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------ |
| [Jingran](https://www.prydwen.gg/wuthering-waves/characters/jingran)                                      | 13, Thousandfold Deliverance best | Lamp of Nether Road              | Forte Circuit, Resonance Liberation, Resonance Skill | 120%, the number given with Iuno                                               |
| [Iuno (support, second column)](https://www.prydwen.gg/wuthering-waves/characters/iuno)                   | 8, Moongazer's Sigil best         | Moonlit Clouds or Crown of Valor | Forte Circuit, Resonance Liberation, Intro           | Top of the range: 130%                                                         |
| [Aemeath (first column)](https://www.prydwen.gg/wuthering-waves/characters/aemeath)                       | 9, Everbright Polestar best       | Trailblazing Star                | Resonance Liberation, Forte Circuit, Resonance Skill | Top of the range: 125%                                                         |
| [Anna (Tune Rupture, second column)](https://www.prydwen.gg/wuthering-waves/characters/anna)              | 13, Nightmare's Desire best       | Pact of Neonlight Leap           | Forte Circuit, Resonance Liberation, Basic Attack    | 128%, the number given with Aemeath and Mornye                                 |
| [Anna (Tune Concord, first column)](https://www.prydwen.gg/wuthering-waves/characters/anna)               | 13, Nightmare's Desire best       | Thorns of Ambition               | Forte Circuit, Resonance Liberation, Basic Attack    | 106%, the number given with Suoming and Mornye                                 |
| [Lynae](https://www.prydwen.gg/wuthering-waves/characters/lynae)                                          | 8, Spectrum Blaster best          | Pact of Neonlight Leap           | Forte Circuit, Resonance Liberation, Basic Attack    | Top of the range: 130%                                                         |
| [Rover, Electro (support, first column)](https://www.prydwen.gg/wuthering-waves/characters/rover-electro) | 9, Blazing Brilliance best        | Flash of Electric Reflection     | Forte Circuit, Resonance Liberation, Basic Attack    | Top of the range: 120%                                                         |
| [Hsin (Flare, second column)](https://www.prydwen.gg/wuthering-waves/characters/hsin)                     | 12, Blooming Jadehaven best       | Heart of Sworn Vigil             | Forte Circuit, Resonance Liberation, Basic Attack    | 110%, the number given for this team                                           |
| [Luuk Herssen](https://www.prydwen.gg/wuthering-waves/characters/luuk-herssen)                            | 12, Daybreaker's Spine best       | Rite of Gilded Revelation        | Resonance Skill, Resonance Liberation, Basic Attack  | Top of the range: 125%                                                         |
| [Sigrika](https://www.prydwen.gg/wuthering-waves/characters/sigrika)                                      | 8, Solsworn Ciphers best          | Sound of True Name               | Forte Circuit, Resonance Liberation, Basic Attack    | 109% to 119% to cast everything, and up to 150% still adds damage. We use 150% |
| [Qiuyuan (support)](https://www.prydwen.gg/wuthering-waves/characters/qiuyuan)                            | 7, Emerald Sentence best          | Moonlit Clouds                   | Forte Circuit, Resonance Liberation, Intro           | Top of the range: 130%                                                         |
| [Qiuyuan (Echo)](https://www.prydwen.gg/wuthering-waves/characters/qiuyuan)                               | 7, Emerald Sentence best          | Law of Harmony                   | Forte Circuit, Resonance Liberation, Intro           | Top of the range: 130%                                                         |
| [Ciaccona](https://www.prydwen.gg/wuthering-waves/characters/ciaccona)                                    | 7, Woodland Aria best             | Gusts of Welkin                  | Resonance Liberation, Basic Attack, Forte Circuit    | Top of the range: 115%                                                         |
| [Suoming (main damage, second column)](https://www.prydwen.gg/wuthering-waves/characters/suoming)         | 12, Unspoken Rue best             | Heart of Sworn Vigil             | Basic Attack, Forte Circuit, Resonance Liberation    | 100%. None needed                                                              |
| [Phrolova](https://www.prydwen.gg/wuthering-waves/characters/phrolova)                                    | 10, Lethean Elegy best            | Dream of the Lost                | Resonance Liberation, Basic Attack, Forte Circuit    | 100%. Avoid more                                                               |
| [Lucilla (Echo, second column)](https://www.prydwen.gg/wuthering-waves/characters/lucilla)                | 11, Freeze Frame best             | Dream of the Lost                | Resonance Liberation, Resonance Skill, Forte Circuit | 100%                                                                           |
| [Denia (Fusion Burst, first column)](https://www.prydwen.gg/wuthering-waves/characters/denia)             | 12, Forged Dwarf Star best        | Chromatic Foam                   | Resonance Liberation, Forte Circuit, Resonance Skill | Top of the range: 122%                                                         |
| [Chisa (last slot)](https://www.prydwen.gg/wuthering-waves/characters/chisa)                              | 9, Kumokiri best                  | Rejuvenating Glow                | Forte Circuit, Resonance Liberation, Basic Attack    | Top of the range: 125%                                                         |

Different main stats: Jingran wears two 4-cost (CRIT DMG or HP%) and three 1-cost (HP%), and needs
50,000 HP first. Sigrika's 3-cost echoes are ATK%, and one may be Energy Regen.

| Crit bonus we count                                                                                                        | Source                                                                         |
| -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Lamp of Nether Road, Trailblazing Star, Sound of True Name, Dream of the Lost: 20% CRIT Rate. Crown of Valor: 20% CRIT DMG | Prydwen's set notes on the pages above                                         |
| Aemeath: 60% CRIT DMG, Between the Stars at full stacks                                                                    | [Kit text](https://www.wuwabuild.com/resonators/aemeath/kit)                   |
| Phrolova: 25% CRIT DMG, Octet at five stacks                                                                               | [Kit text](https://www.wuwabuild.com/resonators/phrolova/kit)                  |
| Suoming as main damage: 100% CRIT DMG, Seal Master. Unison ends it early, so not counted there                             | [Kit text](https://www.wuwabuild.com/resonators/suoming/kit)                   |
| Qiuyuan, for the team: 2% CRIT DMG per 1% CRIT Rate over 50, up to 30%                                                     | [Kit text](https://www.wuwabuild.com/resonators/qiuyuan/kit), Sundering Strike |

## Batch 3: second choices, Prydwen only

Read on 2027-01-02. A script compared every weapon, its place in the list and its score with the
page text. Sets, skills, main stats and Energy Regen were compared by eye.

| Build                                                                                              | Weapons                     | Echo set                               | Top three skills                                     | Energy Regen                                                        |
| -------------------------------------------------------------------------------------------------- | --------------------------- | -------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------- |
| [Mortefi](https://www.prydwen.gg/wuthering-waves/characters/mortefi)                               | 10, Static Mist best        | Moonlit Clouds or Empyrean Anthem      | Resonance Liberation, Forte Circuit, Basic Attack    | Top of the range: 130%                                              |
| [Lupa](https://www.prydwen.gg/wuthering-waves/characters/lupa)                                     | 12, Wildfire Mark best      | Flaming Clawprint                      | Resonance Liberation, Intro, Forte Circuit           | Top of the range: 130%                                              |
| [Sanhua](https://www.prydwen.gg/wuthering-waves/characters/sanhua)                                 | 11, Emerald Sentence best   | Moonlit Clouds                         | Forte Circuit, Resonance Liberation, Resonance Skill | 100%. None needed                                                   |
| [Buling](https://www.prydwen.gg/wuthering-waves/characters/buling)                                 | 6, Stringmaster best        | Rejuvenating Glow                      | Forte Circuit, Basic Attack, Resonance Skill         | Top of the range: 180%. 125% to 135% with two Resonance Chain nodes |
| [Verina](https://www.prydwen.gg/wuthering-waves/characters/verina)                                 | 3, Variation best           | Rejuvenating Glow                      | Forte Circuit, Resonance Liberation, Resonance Skill | Top of the range: 230%                                              |
| [Lily](https://www.prydwen.gg/wuthering-waves/characters/lily)                                     | 2, Lullaby best             | Rejuvenating Glow                      | Forte Circuit, Intro, Basic Attack                   | 250%, the number given for this set                                 |
| [Cantarella](https://www.prydwen.gg/wuthering-waves/characters/cantarella)                         | 10, Whispers of Sirens best | Midnight Veil, the one for Havoc teams | Forte Circuit, Resonance Skill, Resonance Liberation | 120%, the number given beside Phrolova                              |
| [Roccia](https://www.prydwen.gg/wuthering-waves/characters/roccia)                                 | 12, Tragicomedy best        | Midnight Veil or Moonlit Clouds        | Forte Circuit, Resonance Liberation, Basic Attack    | 120%, the number given beside Phrolova                              |
| [Rebecca](https://www.prydwen.gg/wuthering-waves/characters/rebecca)                               | 10, Skull Thrasher best     | Moonlit Clouds                         | Forte Circuit, Resonance Liberation, Basic Attack    | Top of the range: 118%                                              |
| [Lucilla (Echo support, second column)](https://www.prydwen.gg/wuthering-waves/characters/lucilla) | 11, Freeze Frame best       | Moonlit Clouds                         | Resonance Liberation, Resonance Skill, Forte Circuit | 100%                                                                |

Different main stats: Buling and Cantarella may use one Energy Regen 3-cost. Verina and Lily use
Energy Regen 3-cost, one may be Spectro DMG. Verina's 4-cost is CRIT Rate or ATK%. Lily's 4-cost and
1-cost are HP%.

- **No scores for Mortefi and Sanhua, or for Static Mist on Rebecca.** The scores rate the character's own damage. Prydwen ranks these higher for what they give the team, so a score would suggest a worse swap.
- **Lily's crit for the team:** up to 10% CRIT Rate and 20% CRIT DMG, from Energy Regen over 190%, for Echo Skill damage only. We count it for Sigrika, whose damage is nearly all Echo Skill ([Lily](https://www.prydwen.gg/wuthering-waves/characters/lily), [Sigrika](https://www.prydwen.gg/wuthering-waves/characters/sigrika)).
- **Rebecca's 30% CRIT DMG** is not counted. It lasts only while in Huntress mode, which the rotation leaves early.
- **Battle pass weapons:** Solar Flame is one, says Rebecca's page. Celestial Spiral is not: it comes [from banners](https://game8.co/games/Wuthering-Waves/archives/474517). Our file had both the wrong way round.
- **Left out:** Phrolova beside Yangyang: Xuanling, and Sigrika beside Phrolova. Nobody has checked yet which build they need there.

## Batch 4: teams below the top two groups, Prydwen only

Read on 2027-01-02, one page at a time in Chrome. The numbers were typed from the page text. No script compared them afterwards, unlike batch 3.

- **Teams:** the 22 teams from T1 to T4 on the [team tier list](https://www.prydwen.gg/wuthering-waves/team-tier-list), with their groups for both modes. The top 12 teams got the group they were missing.
- **Characters:** Augusta, Cartethyia, Rover (Aero), Galbrena, Lucy, Carlotta, Zhezhi, Jinhsi, Brant, Changli, Jiyan, Phoebe, Rover (Spectro), Zani, Camellya, Encore, Yinlin, Lingyang, Xiangli Yao, Calcharo, Chixia, Rover (Havoc), Danjin.
- **New roles:** Iuno as main damage (first column), Chisa beside Cartethyia, Phoebe as main damage and as Zani's support, and Roccia at the 130% Energy Regen given beside Camellya.

Choices we made:

| Character                                                         | The page says                                                               | In the app                                                |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------- |
| Encore, Lingyang, Rover (Aero, Spectro, Havoc), Yinlin and others | Weapon scores above 100, measured against a weapon that is not the best     | Scaled so the best is 100                                 |
| Zani, Phoebe (support)                                            | The weapon order is not the score order                                     | The page's order, with its scores                         |
| Rover (Aero)                                                      | One weapon only, Bloodpact's Pledge                                         | No scores                                                 |
| Brant                                                             | Tidebreaking Courage is best with 250% Energy Regen, Molten Rift below that | Both count, with a note                                   |
| Lingyang                                                          | Three sets within 2.2%                                                      | All three count                                           |
| Camellya, Xiangli Yao, Calcharo, Jiyan, Encore                    | A second set, 3% to 8% behind                                               | Left out                                                  |
| Cartethyia                                                        | One 4-cost with CRIT Rate and one with CRIT DMG                             | No advice to swap either                                  |
| Encore, Rover (Havoc)                                             | Separate skill orders for Hyper Carry and Quick Swap                        | Hyper Carry, which is how the tier list names their teams |
| Phoebe (main damage)                                              | About 111% Energy Regen in the team with Lynae                              | Target 111%                                               |
| Phoebe team                                                       | Other teammates in Whimpering Wastes                                        | No Whimpering Wastes group shown                          |

Crit counted: Crown of Valor, Windward Pilgrimage, Eternal Radiance, Shadow of Shattered Dreams, from the set text, and Jiyan's 12% CRIT DMG. Flamewing's Shadow gives 20% CRIT Rate to Heavy Attack and Echo Skill damage only, which is nearly all Galbrena deals. Yinlin's 15% CRIT Rate lasts 5 seconds and is not counted.

## Compared with a simulation

On 2027-01-01 our estimates were compared with [Phrololab](https://phrololab.com), which plays each
team's whole rotation ([source](https://github.com/Riley31415/wuwa_calc)). `simulation.test.ts`
holds its numbers for 14 line-ups and repeats the comparison on every test run. The limits were set
before comparing: 1 percentage point for a crit substat, 5 for the gap between two weapons.

| Checked                                | Agrees | Shown                                                            |
| -------------------------------------- | ------ | ---------------------------------------------------------------- |
| Crit substats, 25 builds               | 18     | Percentage for those 18. The best substat is the same for all 25 |
| Gaps between 5-star weapons, 25 builds | 14     | Percentage for those 14, between compared weapons only           |

- **Why crit misses:** Tune Rupture, Fusion Burst and Glacio Chafe damage ignores crit stats. We count all damage as able to crit, so Aemeath, Anna, Lynae, Hiyuki and Denia's Fusion Burst build read too high. Yangyang: Xuanling's own bonus covers only some attacks.
- **Why weapons miss:** not known. Prydwen and Phrololab use different rotations, substats and echoes. Hsin has the widest gap: Blooming Jadehaven over Cosmic Ripples is 44% on Prydwen and 60% on Phrololab.
- **Order:** two weapon pairs swap places, both close: Emerald of Genesis and Red Spring on Rover (Electro), and Freeze Frame and Lethean Elegy on Lucilla (Echo).
- **Not compared:** 4-star weapons, Qiuyuan's Echo build and Phrolova's own team, which Phrololab runs with Sigrika.
- **Limit of this check:** both lean on the same game files, so agreement is not proof. That needs a reading from the game ([plan](../scope/Damage_Verification_Plan.md)).

**wuwabuild.com is not a safe source on its own.** Its kit text gave Luuk Herssen 20% CRIT Rate and
Lynae 15%. Prydwen's text for Luuk and Phrololab's code for both describe different effects, so both
bonuses were removed. Every other crit bonus taken from that site matches Phrololab's code, and
Prydwen's text for The Shorekeeper and Qiuyuan.
