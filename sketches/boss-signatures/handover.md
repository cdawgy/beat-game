# Boss signatures: handover

Finished on 2027-01-02 for the first three levels. The last round of checks is done, and main is merged in. Nobody has played these fights by hand yet.

## Work done

All 15 bosses of the first three levels are reworked: The Dragon's Road, The Stairway to Dawn and The Endless Revel. Each has one signature attack, a motion for every attack and one lasting change at half its health. The table is under "Bosses" in `DESIGN.md`, and how to write one is under "Add a boss" in `README.md`. The bosses of all later levels are not started and play as before.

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

- The bosses of levels 4 to 14 are not started.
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
