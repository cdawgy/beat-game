# Boss signatures: handover

Finished on 2027-01-02: first the 15 bosses of levels 1 to 3, then the 55 of levels 4 to 14 (second part of this file). Nobody has played these fights by hand yet.

## Work done

All 15 bosses of the first three levels are reworked: The Dragon's Road, The Stairway to Dawn and The Endless Revel. Each has one signature attack, a motion for every attack and one lasting change at half its health. The table is under "Bosses" in `DESIGN.md`, and how to write one is under "Add a boss" in `README.md`.

**Why they felt the same.** Every attack was a circle, a line or a burst of shots, called on the hook and answered a bar later. Each boss was one solid mesh, so it had one body motion for everything: squash by 30%, shake, spring back (stretch for a dash). Wounds changed nothing for the ten bosses of levels 1 and 2. The Revel bosses gained one more phrase of the same shapes.

## How the pieces fit

- `src/world/strikeShapes.ts`: the new shape `arc` (wedge, ring, piece of a ring, everything but one safe spot), `riding`, and `move(name, phrase)`, which names a phrase.
- `src/world/bossCalls.ts`: calls a boss's phrase, remembers it in `boss.attack`, and runs the turn at half health (`turns: true`): one call, a break on the next downbeat, then `boss.isBelowHalf` for good.
- `src/world/riding.ts`: moves a boss along its own attack. The Dragon takes a tenth of the damage while it flies.
- `src/scene/creatures/rig/`: joints, pose blending, the timeline that reads `boss.attack`, and pieces that fall off. `src/scene/effects/bossImpacts.ts`: spikes from the ground, and the shock ring at half health.
- `src/bosses/<boss>/motion.ts`: the poses. `look.ts` only tags the existing parts with joints.
- A boss without named phrases and without a `rig` takes the old path.

## Results

Two bots fought 100 seeds of every fight, healed after each hit. All 15 bosses were beaten in every one. "Dodging" reads the marks after a third of a bar; "circling" ignores them.

| Boss | Seconds, dodging | Seconds, circling | Damage a minute, both bots added |
|---|---|---|---|
| Goblin King | 34.5 to 33.8 | 33.2 to 30.2 | -7% |
| Stone Giant | 34.8 to 33.9 | 30.7 to 30.7 | -12% |
| Lich | 43.1 to 44.1 | 42.1 to 43.0 | -11% |
| Twin Wraiths | 50.4 to 47.1 | 92.9 to 57.0 | -9% |
| Dragon | 52.2 to 50.2 | 50.8 to 50.6 | -5% |
| Living Stair | 38.5 to 36.0 | 35.5 to 33.0 | -18% |
| Pale Widow | 33.1 to 34.2 | 31.2 to 32.9 | -1% |
| Bellkeeper | 44.1 to 42.5 | 40.7 to 40.8 | -14% |
| Moon Moth | 65.9 to 63.2 | 78.2 to 67.2 | +5% |
| Seraph | 37.8 to 37.9 | 41.9 to 41.9 | -11% |
| Barker | 74.6 to 76.6 | 81.2 to 78.4 | -7% |
| Glitter Swan | 44.9 to 45.5 | 41.2 to 41.2 | -11% |
| Thousand Masks | 55.2 to 53.6 | 53.6 to 53.7 | +8% |
| Head Cook | 48.8 to 48.3 | 54.5 to 54.5 | +2% |
| Mad Queen | 48.1 to 48.3 | 52.0 to 51.8 | -2% |

- **Length** is within 10% for the dodging bot everywhere. The circling bot ends the Wraiths 39% and the Moth 14% sooner.
- **Damage** is outside 10% for six bosses, most for the Living Stair and the Bellkeeper. Each bot alone moves more, up to about 40%.
- **Without healing**, 40 seeds each, the dodging bot won 188 of 600 fights before and 208 after. This was before the last tuning of the Giant, Stair, Bellkeeper, Swan and Masks.
- **Everything else**: 125 seeded runs (every realm's travel, every other boss) gave the same hashes as before. All 70 boss models have the same triangles at rest. The hash run came before the last edit, which lets a delayed attack finish its motion.
- **Pauses in the middle of attacks**, 60 fights: every boss turned exactly once and none left the arena. 58 of 11037 landed strikes no longer had a matching motion.
- **Frame time**, one pair of runs, median: Wraiths 36.6 to 37.0 ms, Widow 30.3 to 28.9, Seraph 32.7 to 31.9. The Queen was never measured.
- **Real game**, 12 game seconds each, no console errors: Dragon, Seraph, Glitter Swan.
- `revel.ts` in `sketches/checks/` passes. `musicalStatues.ts` reports `a stray was brought back in the hush: 8`; whether it did before this work is not known.
- Type check and build pass.

## The last round

All 104 sheets, every attack above and below half health, were looked at, and eight more with reduced motion or Flash strength 0. What that found, and what was done:

- **Lanes that lied.** The second dash in one attack was marked from where the boss stood before the first. Half of the Wraiths' and the Moth's dashes and three in four of the Barker's missed their mark. Main has this too. Now every dash starts on its mark. These three bosses no longer leave the fight, so it ended 30 to 45% sooner; their health went up and their damage down to match.
- **Marks.** Both Wraiths share one order, later shots are fainter, and strikes that land together no longer wash out the screen.
- **The Head Cook** lost one attack for a whole fight below half his health, because his round was as long as the time between hushes. The dumpling now comes twice in a round.
- **Looks.** The Swan charged tail first, the Queen's gown hid the hero, the Mask struck on a silent note, and the Moth's eyes were open from the start.
- **Pauses.** A boss keeps every attack a pause has delayed: 0 of 11487 strikes land without a motion.
- **Found by a code review of the whole branch.** Parts snapped back to rest when a new attack was called (the Seraph's eyes jumped 44 units in one frame), a dash was cut off when the next followed within two steps, the change at half health could start late with its sounds piled up, the second Wraith faced away from the hero in the harvest, and only one Wraith showed the break. All five are fixed.

| Boss, 24 seeds | Seconds, dodging | Seconds, circling | Damage a minute, dodging |
|---|---|---|---|
| Twin Wraiths | 52.3 to 50.0 | 93.4 to 53.0 | 537 to 525 |
| Moon Moth | 61.0 to 60.9 | 75.3 to 64.0 | 522 to 541 |
| Barker | 86.8 to 82.8 | 84.7 to 73.8 | 200 to 165 |

Without healing the dodging bot beats the Barker in 18 of 120 fights, and in 23 of 120 on main. These rows replace the ones above.

- All 15 bosses ran in the real game without a console error.
- 125 runs of everything else give the same hashes as main.
- Frame time, median: Queen 82 to 81 ms, Bellkeeper's realm 256 to 259 ms. That realm is slow on main too, with software drawing.
- The stray that `musicalStatues.ts` reports is there on main as well, 17 times in both.

## Left open

- The owner has not judged the fights, and nobody has heard the turning points.
- Flash strength 0 mutes the landing of a mark but does not remove it.
- The workshop page does not start, and would show the old crouch.
- Suspected in the review, not confirmed: a shed piece may hang in the air if the summit under it falls; the rhythm change every 8 bars can give a phrase one note too many or too few; the Queen's waltz goes up to 4.6 units past the wall when the hero hugs it.
- Tall bosses (Moth, Seraph, Barker) can wind up above the top of the screen when they stand far north of the hero.

## Pitfalls

- The scripts in `checks/` are throwaway. Run them from the root of the project: `node sketches/boss-signatures/checks/run.mjs <tree> fights.ts endlessRevel 3 100` (a last `-1` picks the circling bot). `<tree>` is `.` or an unpacked copy of an older commit with `node_modules` linked in.
- `lanes.ts` measures how far a dash starts from its mark, `turns.ts` counts each attack in a fight, and `sheet.mjs x jobs <file> x` draws a list of attacks.
- `SKIP=goblinKing,...` leaves the reworked bosses out of `same.ts`, which takes about 90 seconds.
- `node sketches/boss-signatures/checks/sheet.mjs out.jpg stairwayToDawn 5 star away=7` draws one attack as a strip. The plan `turn` with `broken=1` draws the half-health change.
- Touches by the horde outweigh strikes in the damage numbers, so read `struckPerMinute` too.

## Uncommitted files

None.

# Levels 4 to 14

Finished on 2027-01-02: the 55 bosses of all later levels have the same treatment. `design-4-to-14.md` is the design, with the reasons and the likeness check. The table of what was built is in `DESIGN.md`.

## What changed in shared code

- **Level rules** (`contraband`, `regrowth`, `bossEcho`, the gale's `rims`, `ringDance`) now handle rings and pieces of rings as well as circles and lines.
- **Second models**: `risen` (a boss that stands up, the Silent King and the Old North Wind) and `twin` (a boss of two bodies, the Two Dancers) in `look.ts`, each with its own `rig`.
- **`nextDashFrom`** follows the last lane to where the boss really stops: at the wall, or along the closed entrance. Before, about 40 of 2500 dashes began more than 3 units from the boss; now 3 do. `lanes.ts` could not show this, because it looked after the boss had been put on its mark. It now looks one step earlier.
- **A dash is over** before a beam or burst that starts where it ends.

## Results

The dodging bot and the circling bot each fought every boss 12 times, healed after each hit, and won all of them but at most one. Without healing, 40 fights each, the wins are within 6 of the live game for every boss.

- **Length**: within 20% of the live game for 54 of 55. The Old North Wind takes 55 seconds instead of 97, on purpose: the old fight was long because he spent most of its second half outside the arena, out of reach.
- **Damage to the dodging bot** moved by more than 35% for nine bosses: less from the Stone Condor, Silent King, Caravan, Splinter, Lamp Eater and Shepherd of Shades; more from the Old North Wind, Rose Mantis and Last Watchman. These are 12 fights each, so a boss can move 20 to 30% by chance.
- **Large changes in the numbers**: health of the Card Sharp 2700 to 5400, the White Elk 1100 to 2100, the Deep Bat 7000 to 8500 and the Old North Wind 24000 to 30000. They used to carry themselves out of reach. Touch damage of the Wolf Mother 16 to 6, the Aurora Whale 18 to 8 and the Wild Upright 16 to 10.
- **Pictures**: every attack was drawn and looked at by its builder, and every signature again by someone else.
- **Reviews**: three independent reviews of all 55. What they found and what was fixed is in the commit messages.

## Left open

- Nobody has played these fights by hand or heard them. Reduced motion and Flash strength 0 were only read in the code for these levels, not drawn.
- **A dash hurts outside its lane**: the body reaches about 1.3 to 2 units past the drawn edge (`strikes.ts`, `reach`). It always did, for every boss. Either the lane should be drawn wider or the reach made smaller; that changes every fight.
- The horde can push a boss that has called an attack by up to 2 to 4 units (`keepEnemiesApart`), so a mark "from the boss" may start beside him. Also old.
- The rhythm changes every 8 bars, and the first note of an attack can then come twice or not at all.
- A hero who never moves is missed by the Wolf Mother's crescents and the Silent Float's procession.
- Crowded screens: the Locust King's plague, the Bandleader's spots, the Stone Chorus's hum. Bright bosses: the Star King, the Obsidian Jaguar, Your Echo.
- The Wolf Mother's howl and bite and the Termite Mother's brood have notes that sound but mark nothing, as before.
- With reduced motion the Aurora Whale may jump at the break instead of rolling over.

## The last check

On the merged code: type check and build pass. All 70 bosses: every strike has its motion and none lands out of place. Travel through every realm of levels 4 to 14, and 12 of the 15 first bosses, play exactly as before; the Twin Wraiths, the Moon Moth and the Barker differ by a few percent, because their dashes now start where they stand. All 55 new bosses ran in the real game without an error.

Five checks in `sketches/checks/` (`midnight`, `neve`, `revel`, `smugglers`, `stoneCarnival`) no longer load: they call `canBreakWall`, which went away when each hidden hero got their own rescue. With a stand-in for it they give the same answers before and after this work. They need rewriting for the new rescues.
