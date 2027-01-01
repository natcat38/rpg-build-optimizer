# HSR guide check

How `src/hsr/builds.ts` and `data.ts` were compared with the pages. A new character is checked the
same way before its data merges.

- **Read on 2027-01-01** by an agent. The first 12 characters: [Prydwen](https://www.prydwen.gg/star-rail/characters)
  and [Icy Veins](https://www.icy-veins.com/honkai-star-rail/). The other 23:
  [HSR Build](https://hsr-build.com) and Icy Veins, except Trailblazer (Harmony), whose second guide
  is [Eneba](https://www.eneba.com/hub/honkai-star-rail/best-trailblazer-harmony-build-hsr/).
- **Checked twice.** The lists were typed in from the saved pages. Then a throwaway script looked
  them up in the same pages. First 12: 194 names and dates, no mismatch. Other 23 and the 25 teams:
  990 names, dates, main stats, skill orders, light cone Paths, line-ups and usage rates. Two were
  flagged and neither is wrong: a mislabelled heading (Ashveil, below), and a ">=" the script misread.
- **Checked by eye only:** Eneba's stats and skills, the small stats, and where light cones come from.
- **Not checked:** the pages themselves against the live game.

HSR Build says its builds are Prydwen's guide, reworded. Its pages and Icy Veins are two opinions.
HSR Build and Prydwen are one. Eneba's list for Trailblazer (Harmony) is almost the same as
Prydwen's, so count that pair as little more than one opinion.

Terms, checked the same day: Icy Veins has nothing against automated reading. HSR Build allows
quoting with credit. No terms page was found on Prydwen, and it refused further pages after about 15
in one sitting, so we stopped there. Stop when refused.

## Stat targets and light cone scores

Typed into `src/hsr/targets.ts` from the same pages, read 2027-01-01.

- **Targets:** Icy Veins' "Recommended Endgame Stats". Trailblazer (Harmony) has no page there, so no
  number.
- **Scores:** relative damage per light cone, from HSR Build and Icy Veins, kept apart. Each was
  worked out in the guide's own test team.
- **Check:** a throwaway script looked up all 254 numbers in the saved pages, each score against its
  own light cone. All 254 match, one of them by eye.
- **Relic stat sizes** (average small stat 2.916% CRIT Rate or 5.832% CRIT DMG; main stats 32.4%,
  64.8%, Effect Hit Rate 43.2%, Break Effect 64.8%):
  [fribbels' HSR optimizer](https://github.com/fribbels/hsr-optimizer), source files read 2027-01-01.
- **Not checked:** the advice against real fights.

## Where we had to choose

| Character                                      | What the guides say                                                                              | What we did                                                        |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Aha                                            | Speed 150+ (Prydwen), 160+ (Icy Veins)                                                           | Target 150, both shown                                             |
| Evernight                                      | Speed 99+ (Prydwen), 110+ or 137+ (Icy Veins)                                                    | Target 99, both shown                                              |
| Sparkle                                        | Speed 167 to 200 depending on gear (Prydwen), 150+ (Icy Veins)                                   | Target 150, both shown                                             |
| Hyacine                                        | 200+ in a fight (Prydwen), at least 180 and ideally 200+ (Icy Veins)                             | Target 200, marked as a rough check                                |
| Castorice                                      | Under 95 (Prydwen), "95 or less" (Icy Veins, which also quotes the relic set: lower than 95)     | Under 95                                                           |
| Himeko Nova                                    | Base Speed is best (Prydwen), 111+ (Icy Veins)                                                   | No target, both shown                                              |
| Sunday                                         | One less than the main damage dealer, or a fast 160+ build (both)                                | No target, shows the first. Prydwen calls it his most common build |
| Cyrene                                         | Two-piece Speed mix first (Prydwen), World-Remaking Deliverer first (Icy Veins), each lists both | Asks for World-Remaking Deliverer and says the mix also counts     |
| Silver Wolf LV.999                             | Any sphere and rope main stat (Prydwen), HP% or DEF% (Icy Veins)                                 | Any, with the preference shown                                     |
| Aha, Pearl                                     | Diviner of Distant Reach also listed                                                             | Left out: Yao Guang wears it in this team, and it does not stack   |
| Himeko Nova                                    | Icy Veins also ranks "Assist Skill" top                                                          | Left out: it is not a skill you level                              |
| Archer                                         | As Navigator Isee Sees It first (HSR Build). Icy Veins' page is from July 2025, before that set  | Either guide's first choice counts as right                        |
| Acheron, Ruan Mei, Saber, Mortenax Blade, Welt | The guides have different first choices for a set                                                | Both first choices count as right                                  |
| Firefly                                        | 210 Speed in a fight (HSR Build), 154+ on the character page (Icy Veins)                         | Target 154, because that is the number the player can see          |
| Tribbie                                        | A slow build (Poet) or a fast one (Eagle)                                                        | Both sets count, no Speed target                                   |
| Archer, Acheron, Black Swan, Saber, Sparxie    | No extra Speed, or a choice of two Speeds                                                        | No target, advice shown in words                                   |
| Gilgamesh                                      | Neither gives a Speed                                                                            | No target                                                          |
| Trailblazer (Elation)                          | Diviner of Distant Reach, which does not stack with Yao Guang's                                  | Counts, with a note to prefer Eagle of Twilight Line               |
| Ashveil                                        | Icy Veins heads two entries "Duran", and the first describes City of Converging Stars            | Typed in as City of Converging Stars                               |
| Rin Tohsaka, Gilgamesh                         | Icy Veins says "City of Myriad Forms" and describes City of Converging Stars                     | Treated as one set                                                 |
| Evanescia                                      | Icy Veins also lists See You at the World's End!                                                 | Left out: it needs Aha on the team                                 |
