# Guide: the twist of one level

You build how one level plays: its twist in the rules and in the scene. Read the level's `design.md` from the twist section to the end, and above all "How to build it", which gives every number. Then `sketches/levels-3-to-8.md` ("Rules all six share"), "Add a twist" in `README.md`, `src/world/twists/twist.ts`, `hazards.ts` and `phraseClock.ts`.

**You own:** a new folder `src/world/twists/<twistId>/` (several small files, each with one job), its line in `twistList.ts` and its state in the union, a new folder `src/scene/twists/<twistId>/` and its line in `twistScenes.ts`, and the `twist:` line and the quest of the level's five realm files. If a hook you need is missing from `twist.ts`, add it the way the others are made: optional, one line in the shared file, nothing for realms without a twist. Name it in your report, because levels 9 to 14 use the same layer.

**What makes it pass:**
- The numbers and the order of things are those in the design. What differs by realm is data in one place, not `if` on realm ids all over.
- It follows the clock of the song and answers a pause.
- It also works at a start at the boss (`&boss`) and in the boss fight, with the rules the design gives for that. What a single boss does with the twist is part of your work too.
- It cannot trap the hero, stop the quest for ever, or hurt without a warning one bar before.
- Every update stays quick: well under 1 ms on top of what there was, apart from map changes on bar lines.
- The player can read it at a glance from the play camera: shape as well as colour, a word in the hint. A called hazard is drawn red like any attack, and nothing else of the twist is red. Reduced motion is respected.
- The hidden hero's `opensCell` rule, and any feat named in the design (`battle.feats`), belong to the finishing task. Keep the state they need.

- Things to know: write the entry in `twistList.ts` as a getter. `spawnPoint` must return a fresh point, never a stored one. A hazard is called for a sixteenth that lies at least 0.05 bars after `to`. At most 6 landmarks. `spawnPressure` is not asked in boss fights. Hidden cells opened in play change the map object, so key remembered grounds by it.

**Check:** the type check passes. In Node, play all five realms with a simple bot that does what the twist asks (use `sketches/heavens/checks/sim.ts` as a start, keep your script in `sketches/checks/<twistId>.ts`), over 5 seeds: every quest can be finished, and how long it takes. A realm should last 2 to 4 minutes before its boss. Then `browser.mjs` runs clean for realm 1, realm 3 and one boss, and you look at the screenshots.

Report anything that you believe will not be fun, plainly.

## Learned from levels 3 and 4

- When the ground changes under the hero, decide who must move from the new map's room, not from the shape's outline, and prove with `movePlayer` that every spot along the change can be left. Level 3's hedges froze the hero at some spots, and an ordinary bot did not see it.
- A thing that the player waits for (a lamp, a searcher, a spot) is shown before it matters. Nothing hostile appears next to the hero without a warning.
- Rules that run only while a quest is open leave things behind when it is done. Let everything on the ground go on fading until the boss.
- Try the lazy way to play the twist with your bot. If it is as fast as the daring way, change one rule until it is not.
- A sound is asked for with `events.cues.push({ voice, bar, step })` and a voice in `src/music/twistVoices.ts`, a beat ahead. Keep it quieter than the enemies' calls.
- Marks on the ground that are not attacks do not look like the circles of attacks, and are never red or orange.
- Look at your marks in the game once: the eye of level 3 was off the screen, and its hedges wore the colours of level 1.
