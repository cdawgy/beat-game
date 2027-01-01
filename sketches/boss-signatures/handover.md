# Boss signatures: handover

Parked on 2027-01-01 on the branch `boss-signatures`. Nothing is half written. What is missing is the last round of checks.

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

## Work to do

1. **Next step:** look at the attacks nobody has looked at yet, with `sheet.mjs` (below). Seen so far: all 15 signatures, all 15 turning points, and the Goblin King's pounce. Drawn but not looked at: the Goblin King's stamp, the Giant's sweep, the Lich's souls, the Dragon's breath and the Wraiths' rush. All other attacks were never drawn, nor any attack after the half-health change.
2. Draw the Wraiths' harvest again: trees hid most of it. Look at the moonlight, the star, the treads and the mad Queen's encore again, because later notes are drawn fainter since those pictures.
3. Play the other 12 bosses in the real game with `sketches/checks/browser.mjs`.
4. Look at one boss of each level with reduced motion on, and with Flash strength at 0. Neither was tried.
5. Repeat `same.ts`, and finish the frame times with the Mad Queen.
6. Run `musicalStatues.ts` on the commit before this branch, to settle the stray.

## Known bugs

- After a long pause a strike can land without its motion (the 58 above).
- The workshop shows the reworked bosses with the old crouch, not with their new motions.
- The sounds of the turning points have not been heard by anyone.

## Pitfalls

- The scripts in `checks/` are throwaway. Run them from the root of the project: `node sketches/boss-signatures/checks/run.mjs <tree> fights.ts endlessRevel 3 100` (a last `-1` picks the circling bot). `<tree>` is `.` or an unpacked copy of an older commit with `node_modules` linked in.
- `SKIP=goblinKing,...` leaves the reworked bosses out of `same.ts`, which takes about 90 seconds.
- `node sketches/boss-signatures/checks/sheet.mjs out.jpg stairwayToDawn 5 star away=7` draws one attack as a strip. The plan `turn` with `broken=1` draws the half-health change.
- Touches by the horde outweigh strikes in the damage numbers, so read `struckPerMinute` too.

## Uncommitted files

None.
