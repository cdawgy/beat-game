# Levels 3 to 8: build plan

Spec: `sketches/<level>/design.md` for each level, and `DESIGN.md`. The user is away and asked for all of it to be decided and built without questions.

## Global Constraints

- Work only in the worktree you are given. Never edit the owner's running copy. Never push, never touch `main`.
- No test files, no code comments, no new dependencies. Match the code style around you: small files, arrow functions, no semicolons, long lines allowed, names that say what a thing is.
- Nothing in `src/world/`, and no `rules.ts`, may load Three.js or audio.
- Level 1 and the climb play exactly as before. New code runs only when a realm asks for it.
- Shared lists get one new line for each new thing. Shared files get the smallest possible hook. Everything else goes in new files and folders.
- Ids are saved, so they are final: use the ids in the design.
- Everything lands on the beat. Every hazard is called one bar before it hits, by light and sound.
- Red means an attack that will hurt where it is drawn, from an enemy or a called hazard of the twist. Nothing else is red: not lamps, songs, lights, wind or markers. Faceted low-poly models, night light, emissive glow.
- Agents cannot hear. Report in key, on the beat, not clipping. Never say that something sounds good.
- `npx tsc --noEmit` takes 3 seconds and needs no lock. Heavy commands (`npm run build`, browser) run through `flock ~/.cache/beat-game-heavy.lock <command>` with at least 3 GB free. No local servers on this machine: nothing may open a port, not even on 127.0.0.1. The check tools answer the browser by request interception.
- Testing is light: the type check passes, and what you built loads and runs without console errors.
- Commit small, on the branch you are given, with the attribution lines you are given.

## Task 1: Twist hooks

One place where a level's twist plugs into the rules and the scene. No twist is built here.

**Rules side**, new folder `src/world/twists/`:

- `twist.ts`: the types.
  - `TwistMoment = { battle, map, player: Player, from, to, seconds, events }`
  - `Twist` = `begin(battle, map): TwistState` and `advance(moment)`, plus these optional ones: `paceAt(battle, point): number` for the hero, `enemyPaceAt(battle, enemy): number`, `push(battle, point): Point` in units a second for the hero, `enemyPush(battle, enemy): Point`, `spawnPressure(battle): number`, `spawnPoint(battle, player): Point | null`, `ground(battle, map): RealmMap` (must return the same object until the ground really changes, because fields are remembered for each map object), `damageTakenShare(battle, player): number` on damage the hero takes, `damageShare(battle, enemy): number` on damage an enemy takes, `opensCell(battle, player): boolean` for the hidden hero (when given, `breakCellWall` also needs it to be true, and the cracks only show while it is), `targets(battle, player): QuestTarget[]`, `tally(battle): string`, `hint(battle): string`, `whenSlain(battle, enemy, events)`, `whenHurt(battle, player, events)`, `waitOut(battle, bars)` for pauses.
  - `TwistState` is a union of each twist's own state with a `kind`. It starts with one harmless placeholder member so that the types work with an empty list.
- `twistList.ts`: `twists`, `TwistId`, and `twistOf(battle)`, which gives the realm's twist or null.
- `hazards.ts`: `callHazard(battle, shapes, callBar, damage)` puts strikes in `battle.strikes` that come from the world and not from an enemy. `Strike.source` becomes `Enemy | null`: null means the world, it is never filtered out for a dead source, and every reader copes with it. They hit one bar after the call, and enemies' own calls are not blocked by them. A twist may also push strikes itself.

**Hooks:** `Realm` gains `twist?: TwistId`, separate from the quest, so a realm can have a twist and still use an old quest. `QuestKind` gains `'twist'`, whose steps the twist finishes itself. `Realm.quest` gains `landmarkCount?: number` and `landmarkRadius?: number` for that kind. `Battle.twist: TwistState | null`. `BattleEvents.twist: { kind: string; position?: Point; value?: number }[]`.

- A twist begins in `settleRealm`, so also for a start at the boss, and is cleared when the next realm is entered.
- `advance` runs once in every update in every stage, after the enemies moved and before strikes land, so it also works in the boss fight. A twist moves its objective on with `finishStep` from `questStep.ts`.
- `mapOf` gives the twist's ground. The scene keeps drawing the whole map, as it does for the climb.
- `movePlayer`, `moveEnemies`, `spawnPressure`, `findSpawnPoint`, `questTargets`, `questStory`, `loseHealth`, `removeDefeated`, `sufferHit` and `waitOutPause` each ask the twist in one line. All of them do nothing without a twist.
- `targets`, `tally` and `hint` only speak for the quest when its kind is `'twist'`. `spawnPressure` multiplies what the quest gives.
- With `quest.kind === 'twist'`, `placeLandmarks` places `landmarkCount ?? 0` landmarks of `landmarkRadius` the way the beacons are placed.

**Scene side**, new folder `src/scene/twists/`: `twistScenes.ts` maps each `TwistId` to a function that makes a `ReactiveLayer`. The stage makes the layer when the realm's twist changes, updates it, passes it events, and disposes of it. `Frame` already carries all it needs.

**Sound side:** `events.twist` notes with a `cue` may name one of the genre's enemy sounds, so a hazard can be heard: allow `callHazard` to take an optional `sound` of `EnemyVoiceName` base type and push the same two cues as `callAttacks` does.

**Done when:** type check and build pass, `node sketches/heavens/checks/run.mjs level-one.ts <file>` gives the same 718 lines before and after apart from the new null and empty fields, and `README.md` has a short "Add a twist" section.

## Task 2: Check tools

Throwaway helpers in `sketches/checks/`, plain Node, no new dependencies.

- `browser.mjs "<address query>" [--seconds 20] [--shot file.png] [--phone]`: serves the page by request interception without opening a port, opens the cached Chromium with `LD_LIBRARY_PATH=~/.cache/chrome-libs`, goes through the menus to a run, moves the hero about, picks the first card when one is offered, and prints console errors, page errors, failed requests, the realm shown and the frame time. It exits with 1 if there was any error. It always stops what it started.
- `music.mjs <genreFolder>`: for each of the four tracks in a genre it compiles the score the way the game does, runs `checkGroove`, and queries a whole arrangement. It prints errors, sections with no notes in drums, bass or hook, sounds that are not in `strudel.json` or known synths, notes more than 9 semitones from the nearest recording, notes outside the key and mode apart from passing chromatic ones, and the most notes in one bar. With `--suggest` it prints the groove lists that the track really plays, ready to paste.
- `sketches/checks/README.md`: how to use both, in ten lines.

**Done when:** both run clean on level 1: `browser.mjs "level=dragonRoad&realm=2"` and `music.mjs house`.

## Task 3: Song clock and the mix that follows it

`sketches/levels-3-to-8.md`, "Rules all six share", says how it must work.

- `src/world/twists/phraseClock.ts`: a small clock that every twist can use. Its cycle starts on the first bar line that is a multiple of 8 after the realm begins, and again on the bar the boss arrives. It is given a cycle length and a list of phases (name, first bar, and `quiet`, `build` or `drop`), and tells for a `TwistMoment` which bar lines and beats were crossed in this update, the bar in the cycle, the phase, and how far through it is. It survives pauses (`waitOut`) and rests when the boss is dead. When a phase begins it pushes `{ kind: 'phase', value }` to `events.twist`, and the battle holds the present mood so that the music can read it at any time.
- The mixer answers: quiet takes the drums to 40%, build opens a filter from low to full over the phase, drop is the full track. A fourth mood, `hush`, takes drums, bass and hook to silence for its length and leaves one held tonic chord on `choir` and `handChimes` in the realm's key. The approach to the boss and a low-health mood still work as today. Without a twist nothing changes.
- Leave `src/music/compileScores.ts` and the way `main.ts` starts the music alone. One line in `main.ts` to pass the mood on is fine.

**Done when:** type check and build pass, a throwaway twist (not committed) shows the right bar numbers over a pause and a boss arrival, and a browser run on level 1 is clean.

## Task 4: Lay out levels 3 to 5

Data only, from `sketches/endless-revel/design.md`, `sketches/smugglers-run/design.md`, `sketches/midnight-quarter/design.md`. See how `src/world/levels/stairwayToDawn.ts` or its like was laid out with borrowed looks and sounds.

- A file in `src/world/realms/` for each of the 15 realms: id, name, arena name, boss, palette from the design's colours, a quest with story and objective in plain words, terrain by the design, the five creature names, `rolesByZone`, rhythms (the boss's notes as in the design), mini boss health, gem worth and gold by the shared rules. Until the twist exists the quest is `thinTheHorde`. `set` and `smash` borrow an existing one, a different one for each realm of a level.
- `src/bosses/<id>/rules.ts` for each of the 15 bosses, with every phrase of the design, health and damage by the shared rules. "Below half" phrases join when half the health is gone: if the boss type has no way to say that, add one small optional field. `look.ts` borrows an existing model.
- `src/scene/looks/<realm>.ts` for each realm: a copy of the nearest existing look, with the design's colours in `theme`, `tiles` and `atmosphere`. Its creatures borrow an existing set.
- A level file for each with prizes, name, description, victory heading, no hidden hero yet. All lines in the lists.
- An unfinished level must not show: add `isUnfinished?: true` to `Level`, leave such levels out of `everyLevel`, and let `?level=<id>` in `main.ts` still find them in `levels` without keeping that choice in the save. An unfinished level's prizes must not make its items earnable, and its realms and bosses must not show in the bestiary or count in deeds. Set it on each new level.

**Done when:** the type check passes, `?level=<id>` opens each level, and `browser.mjs` is clean for the 15 realms and 15 bosses.

## Task 5: Lay out levels 6 to 8

The same as Task 4, from `sketches/green-return/design.md`, `sketches/stone-carnival/design.md` and `sketches/north-wind/design.md`:

- 15 realm files, 15 bosses with rules and a borrowed look, 15 realm looks with the design's colours, three level files with `isUnfinished: true`, all list lines. Quest `thinTheHorde` until the twist exists. `set` and `smash` borrow existing ones.
- Health, damage, gold and gem worth by the shared rules in `sketches/levels-3-to-8.md`. "Below half" phrases use the field that Task 4 adds.

**Done when:** the type check passes, `?level=<id>` opens each level, and `browser.mjs` is clean for the 15 realms and 15 bosses.

## Task 31: Level 3, music

Follow `sketches/levels-3-to-8/guide-music.md` for `sketches/endless-revel/design.md`: five genre sets, their voices and the breakables' sounds, plugged into the realms of `endlessRevel`.

## Task 32: Level 3, art

Follow `sketches/levels-3-to-8/guide-art.md` for `sketches/endless-revel/design.md`: five realm looks, 25 creatures, 5 bosses, 5 breakables and the hero's body for `endlessRevel`.

## Task 33: Level 3, twist

Follow `sketches/levels-3-to-8/guide-twist.md` for `sketches/endless-revel/design.md`: the twist `musicalStatues` in rules and scene, for the realms and bosses of `endlessRevel`.

## Task 34: Level 3, finish

Follow `sketches/levels-3-to-8/guide-finish.md` for `sketches/endless-revel/design.md`, level `endlessRevel`.

## Task 41: Level 4, music

Follow `sketches/levels-3-to-8/guide-music.md` for `sketches/smugglers-run/design.md`: five genre sets, their voices and the breakables' sounds, plugged into the realms of `smugglersRun`.

## Task 42: Level 4, art

Follow `sketches/levels-3-to-8/guide-art.md` for `sketches/smugglers-run/design.md`: five realm looks, 25 creatures, 5 bosses, 5 breakables and the hero's body for `smugglersRun`.

## Task 43: Level 4, twist

Follow `sketches/levels-3-to-8/guide-twist.md` for `sketches/smugglers-run/design.md`: the twist `contraband` in rules and scene, for the realms and bosses of `smugglersRun`.

## Task 44: Level 4, finish

Follow `sketches/levels-3-to-8/guide-finish.md` for `sketches/smugglers-run/design.md`, level `smugglersRun`.

## Task 51: Level 5, music

Follow `sketches/levels-3-to-8/guide-music.md` for `sketches/midnight-quarter/design.md`: five genre sets, their voices and the breakables' sounds, plugged into the realms of `midnightQuarter`.

## Task 52: Level 5, art

Follow `sketches/levels-3-to-8/guide-art.md` for `sketches/midnight-quarter/design.md`: five realm looks, 25 creatures, 5 bosses, 5 breakables and the hero's body for `midnightQuarter`.

## Task 53: Level 5, twist

Follow `sketches/levels-3-to-8/guide-twist.md` for `sketches/midnight-quarter/design.md`: the twist `spotlight` in rules and scene, for the realms and bosses of `midnightQuarter`.

## Task 54: Level 5, finish

Follow `sketches/levels-3-to-8/guide-finish.md` for `sketches/midnight-quarter/design.md`, level `midnightQuarter`.

## Task 61: Level 6, music

Follow `sketches/levels-3-to-8/guide-music.md` for `sketches/green-return/design.md`: five genre sets, their voices and the breakables' sounds, plugged into the realms of `greenReturn`.

## Task 62: Level 6, art

Follow `sketches/levels-3-to-8/guide-art.md` for `sketches/green-return/design.md`: five realm looks, 25 creatures, 5 bosses, 5 breakables and the hero's body for `greenReturn`.

## Task 63: Level 6, twist

Follow `sketches/levels-3-to-8/guide-twist.md` for `sketches/green-return/design.md`: the twist `regrowth` in rules and scene, for the realms and bosses of `greenReturn`.

## Task 64: Level 6, finish

Follow `sketches/levels-3-to-8/guide-finish.md` for `sketches/green-return/design.md`, level `greenReturn`.

## Task 71: Level 7, music

Follow `sketches/levels-3-to-8/guide-music.md` for `sketches/stone-carnival/design.md`: five genre sets, their voices and the breakables' sounds, plugged into the realms of `stoneCarnival`.

## Task 72: Level 7, art

Follow `sketches/levels-3-to-8/guide-art.md` for `sketches/stone-carnival/design.md`: five realm looks, 25 creatures, 5 bosses, 5 breakables and the hero's body for `stoneCarnival`.

## Task 73: Level 7, twist

Follow `sketches/levels-3-to-8/guide-twist.md` for `sketches/stone-carnival/design.md`: the twist `ringDance` in rules and scene, for the realms and bosses of `stoneCarnival`.

## Task 74: Level 7, finish

Follow `sketches/levels-3-to-8/guide-finish.md` for `sketches/stone-carnival/design.md`, level `stoneCarnival`.

## Task 81: Level 8, music

Follow `sketches/levels-3-to-8/guide-music.md` for `sketches/north-wind/design.md`: five genre sets, their voices and the breakables' sounds, plugged into the realms of `northWindRoad`.

## Task 82: Level 8, art

Follow `sketches/levels-3-to-8/guide-art.md` for `sketches/north-wind/design.md`: five realm looks, 25 creatures, 5 bosses, 5 breakables and the hero's body for `northWindRoad`.

## Task 83: Level 8, twist

Follow `sketches/levels-3-to-8/guide-twist.md` for `sketches/north-wind/design.md`: the twist `northernGale` in rules and scene, for the realms and bosses of `northWindRoad`.

## Task 84: Level 8, finish

Follow `sketches/levels-3-to-8/guide-finish.md` for `sketches/north-wind/design.md`, level `northWindRoad`.
