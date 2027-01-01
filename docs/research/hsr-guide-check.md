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
- **Ellen and Astra Yao** were added on 2027-01-02, from HSR Build and Icy Veins, read in a browser.
- **13 characters the mode guides name** were added on 2027-01-02, read in a browser. HSR Build and
  Icy Veins, except Trailblazer (Remembrance), whose second guide is
  [Eneba](https://www.eneba.com/hub/honkai-star-rail/best-trailblazer-remembrance-build-hsr/). A script
  looked up the HSR Build light cones, relics and ornaments in the open pages: 163 names, all there and
  in the page's order.
- **Eight leads and partners** (The Herta, Anaxa, Aglaea, Cipher, Robin, Aventurine, Feixiao, Topaz & Numby) were added on
  2027-01-02, from HSR Build and Icy Veins, read one page at a time in Chrome. The HSR Build light
  cones, sets and scores were compared with the page text by the agent, without a script. The Icy Veins
  pages for Aglaea, Cipher, Aventurine and Feixiao are from June 2025, and Anaxa's from October 2025.
- **12 damage dealers and partners** (Jade, Jing Yuan, Boothill, Rappa, Dr. Ratio, Herta, Seele, Silver Wolf, Fu Xuan, Argenti, March 7th (The Hunt), Moze) were added
  the same day, in the same way.
- **The last 19** (Bronya, Lynx, Bailu, Gepard, March 7th (Preservation), Trailblazer (Preservation), Arlan, Trailblazer (Destruction), Clara, Dan Heng, Yanqing, Hook, Guinaifen, Luka, Sampo, Misha, Qingque, Sushang, Xueyi) were added the same day, in the same way. Their 20 teams come from HSR Build's team pages. Six of those use one swap the page lists for a slot, mostly in place of Tingyun or Pela.
- **Left out:** Tingyun, Pela, Jingliu, Blade, Yunli, Serval and Himeko. Icy Veins has no build guide for them, and Game8's terms bar passing
  on its content.
- **Checked by eye only:** the other guide and the stats of those 13, Ellen and Astra Yao, Eneba's stats and skills, the small stats, and where light cones come from.
- **Not checked:** the pages themselves against the live game.

HSR Build says its builds are Prydwen's guide, reworded. Its pages and Icy Veins are two opinions.
HSR Build and Prydwen are one. Eneba's list for Trailblazer (Harmony) is almost the same as
Prydwen's, so count that pair as little more than one opinion.

Terms, checked the same day: Icy Veins has nothing against automated reading. HSR Build allows
quoting with credit. Prydwen refused further pages after about 15 in one sitting, so we stopped
there. Stop when refused. Its [terms page](https://www.prydwen.gg/terms), which we only found on
2027-01-02, bars extracting data in bulk.

## Stat targets and light cone scores

Typed into `src/hsr/targets.ts` from the same pages, read 2027-01-01.

- **Targets:** Icy Veins' "Recommended Endgame Stats". Trailblazer (Harmony) has no page there, so no
  number.
- **Scores:** relative damage per light cone, from HSR Build and Icy Veins, kept apart. Each was
  worked out in the guide's own test team.
- **Check:** a throwaway script looked up all 254 numbers in the saved pages, each score against its
  own light cone. All 254 match, one of them by eye.
- **Main stat sizes** (Effect Hit Rate 43.2%, Break Effect 64.8%):
  [fribbels' HSR optimizer](https://github.com/fribbels/hsr-optimizer), source files read 2027-01-01.
- **Not checked:** the advice against real fights.

## Compared with a simulation

On 2027-01-01 our relic percentages were compared with the
[fribbels optimizer](https://fribbels.github.io/hsr-optimizer#benchmarks), which adds up a fixed
fight for the whole team. **None of the ten builds passed, so the app shows no percentage for relics.**

We used average crit from the character page. The limits were set before comparing: 0.5 points for
one small stat, 3 points for changing the crit body piece. Each build had its best light cone, one
copy, at 120 Speed (Castorice 95), and was read at the site's 100% and 200% relic quality. The team
was the site's own, and only builds where that is also one of our teams were read.

| Build              | Page crit    | In the fight  | Better small stat: ours | Simulation |
| ------------------ | ------------ | ------------- | ----------------------- | ---------- |
| Archer             | 80.2 / 141.1 | 80.2 / 436.1  | CRIT DMG                | CRIT Rate  |
| Himeko Nova        | 93.2 / 136.9 | 93.2 / 248.9  | CRIT DMG                | CRIT Rate  |
| Saber              | 80.7 / 164.2 | 100.7 / 390.2 | CRIT Rate               | CRIT DMG   |
| Cyrene             | 50.5 / 166.8 | 100.5 / 305.4 | CRIT Rate               | CRIT DMG   |
| Evanescia          | 71.6 / 221.6 | 101.6 / 293.6 | CRIT Rate               | CRIT DMG   |
| Silver Wolf LV.999 | 62.1 / 197.3 | 100.1 / 317.3 | CRIT Rate               | CRIT DMG   |
| Evernight          | 65.3 / 164.3 | 100.3 / 377.9 | CRIT Rate               | CRIT DMG   |
| Aha                | 88.2 / 291.2 | 100.2 / 359.2 | CRIT Rate               | CRIT DMG   |
| Yao Guang          | 89.3 / 142.8 | 99.3 / 292.8  | CRIT DMG                | CRIT DMG   |
| Castorice          | 98.6 / 130.6 | 98.6 / 243.6  | CRIT DMG                | CRIT DMG   |

- **Why:** the team, light cone and relic sets add crit during a fight, and the page does not show it.
- **Body piece:** for Archer, CRIT DMG in place of CRIT Rate was 2% worse by our sum and 12% worse
  in the simulation.
- **What the app does now:** it follows the guide's targets, in the guide's order. Once they are met
  it stops asking for CRIT Rate, unless the guide gives a higher top.
- **Where the guide still differs:** Silver Wolf LV.999, Evernight and Aha reach 100% in the fight
  with less than the guide's target. Another team or light cone can add less, so the target stays.
  For Castorice at 78.4 / 159.2 the guide puts CRIT DMG first and the simulation CRIT Rate.
- **How the small stat was worked out:** average crit again, from the simulation's own stats in the
  fight. Only the body piece compares simulated damage directly.
- **Not compared:** the other ten builds with crit targets, and the light cone scores. The site says
  its damage must not be used to compare light cones.

## Where we had to choose

| Character                                      | What the guides say                                                                                                                     | What we did                                                                       |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Aha                                            | Speed 150+ (Prydwen), 160+ (Icy Veins)                                                                                                  | Target 150, both shown                                                            |
| Evernight                                      | Speed 99+ (Prydwen), 110+ or 137+ (Icy Veins)                                                                                           | Target 99, both shown                                                             |
| Sparkle                                        | Speed 167 to 200 depending on gear (Prydwen), 150+ (Icy Veins)                                                                          | Target 150, both shown                                                            |
| Hyacine                                        | 200+ in a fight (Prydwen), at least 180 and ideally 200+ (Icy Veins)                                                                    | Target 200, marked as a rough check                                               |
| Castorice                                      | Under 95 (Prydwen), "95 or less" (Icy Veins, which also quotes the relic set: lower than 95)                                            | Under 95                                                                          |
| Himeko Nova                                    | Base Speed is best (Prydwen), 111+ (Icy Veins)                                                                                          | No target, both shown                                                             |
| Sunday                                         | One less than the main damage dealer, or a fast 160+ build (both)                                                                       | No target, shows the first. Prydwen calls it his most common build                |
| Cyrene                                         | Two-piece Speed mix first (Prydwen), World-Remaking Deliverer first (Icy Veins), each lists both                                        | Asks for World-Remaking Deliverer and says the mix also counts                    |
| Silver Wolf LV.999                             | Any sphere and rope main stat (Prydwen), HP% or DEF% (Icy Veins)                                                                        | Any, with the preference shown                                                    |
| Aha, Pearl                                     | Diviner of Distant Reach also listed                                                                                                    | Left out: Yao Guang wears it in this team, and it does not stack                  |
| Himeko Nova                                    | Icy Veins also ranks "Assist Skill" top                                                                                                 | Left out: it is not a skill you level                                             |
| Archer                                         | As Navigator Isee Sees It first (HSR Build). Icy Veins' page is from July 2025, before that set                                         | Either guide's first choice counts as right                                       |
| Acheron, Ruan Mei, Saber, Mortenax Blade, Welt | The guides have different first choices for a set                                                                                       | Both first choices count as right                                                 |
| Firefly                                        | 210 Speed in a fight (HSR Build), 154+ on the character page (Icy Veins)                                                                | Target 154, because that is the number the player can see                         |
| Tribbie                                        | A slow build (Poet) or a fast one (Eagle)                                                                                               | Both sets count, no Speed target                                                  |
| Archer, Acheron, Black Swan, Saber, Sparxie    | No extra Speed, or a choice of two Speeds                                                                                               | No target, advice shown in words                                                  |
| Gilgamesh                                      | Neither gives a Speed                                                                                                                   | No target                                                                         |
| Trailblazer (Elation)                          | Diviner of Distant Reach, which does not stack with Yao Guang's                                                                         | Counts, with a note to prefer Eagle of Twilight Line                              |
| Ashveil                                        | Icy Veins heads two entries "Duran", and the first describes City of Converging Stars                                                   | Typed in as City of Converging Stars                                              |
| Rin Tohsaka, Gilgamesh                         | Icy Veins says "City of Myriad Forms" and describes City of Converging Stars                                                            | Treated as one set                                                                |
| Astra Yao                                      | 100% CRIT Rate (Icy Veins), 50% because a trace adds the rest (HSR Build)                                                               | Target 100, marked as during a fight                                              |
| Ellen                                          | Talent or Skill in the top three skills                                                                                                 | Only Basic ATK and Ultimate count, which both name                                |
| Yukong                                         | CRIT Rate body (HSR Build), HP% body (Icy Veins), and different first relic sets                                                        | Both first choices count as right                                                 |
| Phainon, Cerydra                               | Icy Veins' pages are from June and September 2025                                                                                       | Either guide's first choice counts as right                                       |
| Asta                                           | Icy Veins lists two light cones for other Paths, one described for Gepard                                                               | Left out                                                                          |
| Asta, Natasha                                  | Neither guide gives a stat target or a Speed                                                                                            | No target, the stats to look for shown in words                                   |
| Jiaoqiu                                        | 140% Effect Hit Rate, then Speed (HSR Build), 140% or more (Icy Veins)                                                                  | Target 140, and no more after that                                                |
| Trailblazer (Remembrance)                      | 180% to 220% CRIT DMG once Mem attacks regularly (Eneba)                                                                                | Target 180, marked as during a fight                                              |
| Imbibitor Lunae                                | Icy Veins also lists Fallen Star Anchorage                                                                                              | Left out: it needs a certain teammate                                             |
| Evanescia                                      | Icy Veins also lists See You at the World's End!                                                                                        | Left out: it needs Aha on the team                                                |
| The Herta, Anaxa, Aglaea, Feixiao              | HSR Build says "until desired breakpoint" for Speed. Icy Veins gives no extra Speed (The Herta), a choice (Aglaea) or a range (Feixiao) | No target, except 134 for Feixiao                                                 |
| The Herta                                      | Icy Veins also lists Poet of Mourning Collapse                                                                                          | Left out of its list: only for certain builds                                     |
| Anaxa                                          | As Navigator Isee Sees It first (HSR Build). Icy Veins' page is older and puts Eagle of Twilight Line first                             | Either guide's first choice counts as right                                       |
| Cipher                                         | Two pieces each from two Speed sets first (Icy Veins), a full set first (HSR Build)                                                     | Asks for a full set and says the mix also counts                                  |
| Cipher                                         | 38.8% Effect Hit Rate in Acheron teams only                                                                                             | Shown as a note, not a target                                                     |
| Robin                                          | Two ATK sets (Icy Veins) or a full Musketeer of Wild Wheat (HSR Build)                                                                  | Asks for a full set and says the mix also counts                                  |
| Robin                                          | Neither guide gives a stat table                                                                                                        | No target, the stats to look for shown in words                                   |
| Feixiao                                        | Icy Veins also lists Wavestrider Captain, and scores Swordplay 98 to 101                                                                | Set left out: it needs Sunday or the like. No Icy Veins score for that light cone |
| Jade                                           | Poet of Mourning Collapse first (HSR Build), The Ashblazing Grand Duke first (Icy Veins)                                                | Both first choices count as right                                                 |
| Boothill                                       | Any body main stat (HSR Build), HP% or DEF% (Icy Veins)                                                                                 | HP% or DEF%, which fits both                                                      |
| Boothill                                       | Talia first (HSR Build), Forge of the Kalpagni Lantern first with The Dahlia (Icy Veins)                                                | Both count, with a note on when to wear which                                     |
| Silver Wolf                                    | Icy Veins names Effect Hit Rate for the rope, which a rope cannot have                                                                  | Any rope counts, with a note that HSR Build picks Energy Regen                    |
| Silver Wolf                                    | Icy Veins puts Effect Hit Rate first without a number, HSR Build says 50% to 67%                                                        | Target 50%, and no more after 67%                                                 |
| Fu Xuan                                        | Speed 121 and 134 (HSR Build), 134+ (Icy Veins)                                                                                         | Target 121                                                                        |
| March 7th (The Hunt)                           | HSR Build also lists two light cones, a relic set and an ornament for Break Effect                                                      | Left out (our reading): both guides build her for CRIT                            |
| Herta, Moze                                    | HSR Build's order does not follow its own damage scores                                                                                 | No scores shown                                                                   |
| Moze                                           | Icy Veins gives two scores per light cone, for the team and for him alone                                                               | No scores shown                                                                   |
| Sushang                                        | CRIT (HSR Build), Break Effect with an HP% or DEF% body (Icy Veins)                                                                     | HSR Build's main stats, a 150% Break Effect target, and a note on the two builds  |
| Guinaifen                                      | Messenger Traversing Hackerspace first (HSR Build), Prisoner in Deep Confinement first (Icy Veins)                                      | Sets both guides list                                                             |
| Luka                                           | Forge of the Kalpagni Lantern only against Fire-weak bosses (Icy Veins)                                                                 | Left out                                                                          |
| Trailblazer (Destruction)                      | Fallen Star Anchorage needs a certain teammate (Icy Veins)                                                                              | Left out                                                                          |
| Trailblazer (Preservation)                     | 30% Effect RES in the stat table but not in the stat order (Icy Veins)                                                                  | A note: Broken Keel needs it                                                      |
| Sampo                                          | 75% or 100% Effect Hit Rate (Icy Veins), 67% (HSR Build)                                                                                | Target 75%                                                                        |
| Bronya, Bailu, Gepard                          | No stat table with numbers on either page                                                                                               | No target, the stats to look for shown in words                                   |
