# Beatwalker

A fantasy roguelike where your weapons strike by themselves and everything happens on the beat. Hear the call, dodge the answer.

```
npm install
npm run dev
```

Add `?realm=3` to the address to start in the third realm of the level with a matching random build, or `?realm=3&boss` to start at its boss. These shortcuts keep gold and discoveries but do not count as wins or best runs. `?level=` with a level's id chooses that level. `?seed=K7QF2M` replays the same maps. `?unlock` makes every weapon, relic and hero available, and `?with=moonblade,swiftBoots` starts a run with those (names as the folders in `src/weapons/` and `src/relics/`).

- `DESIGN.md` is the design.
- `src/weapons/`, `src/relics/`, `src/bosses/` and `src/enemies/` hold one folder for each weapon, relic, boss and enemy type: its rules in `rules.ts`, its model in `look.ts`, and one list with all of them, such as `weaponList.ts`.
- `src/world/` holds the rules they share: `arsenal.ts` for levels, choices and evolutions, `relics.ts` for what the relics' powers do, `runAids.ts` for rerolls, skips, banishes and extra slots, `resurrection.ts` for rising after a fall, `enemies.ts` for spawning and walking, `strikes.ts` for calling and landing attacks, `strikeShapes.ts` for the shapes attacks are made of, `rhythm.ts` for the enemy rhythms taken from the tracks, `heroes/` for the heroes, `hiddenCell.ts` and `captive.ts` for the hero held in a level, `rescues/` for the ways to free them, `levels/` for the levels and `realms/` for the realms they lead through, `createMap.ts` for the generated maps, `quests/` for the quests, `twists/` for what a level changes about the rules, `journey.ts` for the corridor, bosses and doors. Nothing in it, and no `rules.ts`, may load Three.js or audio.
- `src/music/genres/` holds one folder for each genre: its key, tempo, swing, mix and attack steps in `set.ts`, its enemy sounds in `voices.ts`, and the scores of its three travel tracks and boss track. Each realm picks one genre. `src/music/instruments/` holds the instruments they share, and `director.ts` mixes between them.
- `src/scene/` draws it with Three.js, and `src/scene/looks/` says how each realm looks. `src/titleScene/` is the scene behind the menus.
- `src/look/` holds the glass that the whole interface is made of: fonts, colours, shapes and the brightening on the beat. Give an element the class `glass` and a shape such as `glass-hex` or `glass-cut`, and set `--pane` for its fill. `src/interface/` holds the play view and its dialogs.
- `src/menus/` holds the menus and `src/profile/` the save file, settings and shop, with every price in `prices.ts`.
- `iac/` puts it online, see `iac/README.md`.
- `/workshop.html` shows every model, sound and track while the dev server runs. Notes are saved to `workshop/notes.json`.

## Add a weapon

1. Copy a folder in `src/weapons/`, such as `moonblade`, and give it the new weapon's name. Saves remember that name, so never change it later.
2. `rules.ts`: name, texts, numbers, upgrades, the relic it pairs with, the part of the track it follows, and `attack`. Add `advance` if something keeps moving after the attack. `src/world/crafts/` has ready-made flying, placing, sweeping and aiming.
3. `look.ts`: its model, its evolved model and its `effect`. Write `effect: 'shared'` if it only uses the arrows, flames, lightning or shockwaves that are already drawn. `worn` and `ascended` say how the hero wears it. Leave them out and it floats beside the hero.
4. Add it to the list in `src/weapons/weaponList.ts`.

`voice.ts` is its sound, and without one it gets a plain drum. A `deed` from `src/profile/deedKinds.ts` says how to unlock it, and without one it is there from the start.

## Add a relic

1. Copy a folder in `src/relics/`, such as `swiftBoots`, and give it the new relic's name, which saves remember too.
2. `rules.ts`: name, text, highest level, and its `powers` with what each level adds, such as `{ damage: 0.08, pace: 0.02 }`. `deed` works as it does for weapons.
3. `look.ts`: its model, and `worn` if the hero should wear it in a special way.
4. Add it to the list in `src/relics/relicList.ts`.

The powers to choose from are in `RelicPower` in `src/world/arsenalTypes.ts`. A new kind of power is one more name there, one more line in `src/world/relics.ts`, and a line where the rule it changes lives.

## Add a boss

1. Copy a folder in `src/bosses/`, such as `lich`, and give it the new boss's name, which saves remember too.
2. `rules.ts`: the bestiary text, health and size, and its attack `phrases`, which take turns. Each phrase says what to strike on every note of the rhythm, and has a name: `move('cage', ...)`. `guards` come to help at the start of a phrase.
3. `look.ts`: its model, how it moves, and the colour it bursts into. Put the parts that move together in a joint: `...joint('head', [...])`. Parts without one belong to the trunk.
4. `motion.ts`: where each joint turns, and a motion for every named phrase.
5. Add it to the list in `src/bosses/bossList.ts`, then name it as the `boss` of a realm.

It sings with the boss sound of the realm's genre. Give it one attack no other boss has, and one clear change at half its health: see "Bosses" in `DESIGN.md`.

**Shapes.** `strikeShapes.ts` has `circle`, `line`, `starburst`, and for signatures `wedge` (a slice), `ring`, `arc` (a piece of a ring) and `allBut` (everything except one safe spot; use it for big rings that follow each other too, because waiting ones are then drawn as an outline of the gap). `riding(shape, ...points)` takes the boss along with its attack and brings it to the last point on the beat. A phrase also gets what was true when it began: `aim` and `target` (where the hero was), `roll` (a random number from 0 to 1), `arena`, and `before` (the shapes of the note before). Start a dash at `nextDashFrom(boss, start)` from `footwork.ts`, not at `boss.position`: every note is called before the first one lands.

**Motions.** `keys` returns two poses for a note: `ready`, held through the call and between notes, and `strike`, reached exactly when the note lands. A pose says for each joint how far to `turn`, `shift` and `stretch` from rest, and how much to `glow`. `at` puts a joint at a place in the world, so skulls or eyes can leave the body. `root` is the whole boss. `swing` is how many bars the blow takes, `hop` how high it jumps on the way, and `impact` what bursts from the ground. `stride` moves it while it walks and `sway` always.

**Half its health.** Write `turns: true` in the rules. The boss then spends one call and one answer on `turning` (`stagger`, then `snap` on the downbeat), and `boss.isBelowHalf` is true from there on. `belowHalf` adds phrases, `step` changes how it walks, `turned` is the pose it keeps, and the joints in `sheds` fall off and stay where they land. Leave `turns` out and only `belowHalf` counts. Each phrase takes two bars. In The Endless Revel the music stops every 8 or 16 bars, so a round of four phrases can lose the same one every time: make it three or five.

A boss without `motion.ts` still works: it crouches before every attack. One that changes its whole model gives `risen` in `look.ts` as well: its second model, and what it leaves behind where it stood up. That model has its own `rig`, used from the break on, without `sheds`. A boss of two different bodies gives the second one in `twin`, with a `rig` of its own.

## Add an enemy type

1. Copy a folder in `src/enemies/`, such as `shooter`, and give it the new type's name, which saves remember too.
2. `rules.ts`: the bestiary text, health and size, how many come at once and how often. If it attacks on the beat, `call` says which part of the track it follows, how it strikes, and which of the three enemy sounds of the genre it uses. Without a `call` it only chases.
3. `look.ts`: the model it has in every realm that does not bring its own.
4. Add it to the list in `src/enemies/enemyList.ts`.
5. Put it in `rolesByZone` of the realms where it lives. A realm can also give it a name in `enemyNames`, its own attack rhythm in `rhythm`, and its own model in `creatures` in its look. Other realms stay as they are.

To let it come as a golden mini boss as well, add it to `eliteKinds` in `src/world/elites.ts`.

## Add a music genre

1. Copy a folder in `src/music/genres/`, such as `house`, and give it the new genre's name.
2. Write the three travel tracks and the boss track as `.strudel` files.
3. `set.ts`: key, tempo, how loud enemies are, and each track's name, mode, swing, mix and `groove`. The groove lists the steps the drums, bass and hook play, most important first, because attacks land on them.
4. `voices.ts`: the sounds of chargers, shooters, crushers and the boss, written in degrees of the scale like the scores.
5. Add it to the list in `src/music/genres/genreList.ts`, then pick it as the `set` of a realm.

When you press Play while the dev server runs, every groove of the chosen level's realms is checked against its track. If the first steps in a list are no longer the ones the track plays, the game does not start, and the console says which list to change. Smaller changes can slip through, so update the groove whenever you change a track.

## Add a realm

1. Copy a file in `src/world/realms/`, such as `mountain.ts`, and change it: names, boss, genre, the sound of its breakables, quest and its story, terrain, enemies, attack rhythms, and how tough and rich the realm is. Add it to the list in `src/world/realms.ts`. The realm's `id` is that name in the list, and saves count kills under it, so never change it later.
2. Copy a file in `src/scene/looks/` for its colours, props, light, boss arena, breakable and `creatures`, and add it to the list in `src/scene/looks.ts`. The creatures can be another realm's. Enemies you leave out look like the goblins of the Plains.
3. Put the realm in a level.

A new sound for breakables is one more in `smashes` in `src/music/smashSounds.ts`, and a new quest one more in `QuestKind` in `src/world/quest.ts`.

`npm run build` names anything you left out of any of these.

## Add a twist

A twist is what one level changes about the rules, apart from its quest. `src/world/twists/twist.ts` lists what it can do.

1. Write `src/world/twists/<name>.ts`: a state type with `kind: '<name>'` and an object typed as `Twist` with `begin`, `advance` and only the other hooks it needs. Add the state to `TwistState` in `twist.ts`.
2. Add it to `twists` in `twistList.ts` as `get <name>() { return <name> },`. The getter matters, because twists and rules files import each other in circles.
3. Write its models in `src/scene/twists/` as a function that returns a `ReactiveLayer`, and add it to `twistScenes.ts`. The layer is made again for every run and realm, and everything in its group is disposed of with it.
4. Give a realm `twist: '<name>'`. For objective steps that are the twist's own, set the quest's `kind` to `'twist'`, with `landmarkCount` (at most 6) and `landmarkRadius` if it wants landmarks.

**The song clock.** A twist that moves with the music keeps a `PhraseClock` from `phraseClock.ts` in its state (`clock: createClock()` in `begin`). It calls `tickClock(clock, cycle, moment)` once in `advance` and `waitClock(clock, bars)` in `waitOut`. A cycle is `{ bars, phases: [{ name, bar, kind }] }`, with bar 1 first and `kind` one of `quiet`, `build`, `drop` or `hush`. The twist passes the cycle each time, so it can pass another one in the boss fight. `tickClock` returns the `bars` and `beats` just crossed, each with `at` (the bar position, for `callHazard`), `bar` in the cycle, `beat` and `phase`. The clock holds `time` (bars since its first cycle began), `bar`, `phase` and `progress`, and the music follows `battle.mood` by itself. Beats and bar lines are reported before the first cycle begins too (at a realm's start and at the boss's arrival): their `bar`, and the clock's, is 0, `time` is below 0 and the phase is the first one. `callPhase(clock, name, kind, barLinesAhead, bars)` puts in a phase off the usual count, such as a hush.

Rules to keep:

- `advance` runs in every update and every stage, so check `battle.quest.isComplete` before you call `finishStep(moment, landmark)`.
- `begin` gets the map as it was made. `ground` gets that map too, must not call `mapOf`, and must return the same object until the ground really changes.
- `callHazard` in `hazards.ts` calls an attack of the world itself. Give it a time on the sixteenth grid that is still to come, and a `warning` with an enemy sound so it can be heard.

## Add a level

To design a whole new level with the owner, follow the `create-level` skill in `.claude/skills/create-level/`. This section is only how to plug one in.

Write a file in `src/world/levels/` with an id, a name, a description, the heading for a win, the realms in order and its two `prizes`, then add it to `src/world/levels.ts`. Levels open in the order of that list. The door behind each boss leads to the next realm, and beating the last boss wins. Enemy speed, damage and crowds grow with every step of the journey. If a realm comes earlier or later than it does elsewhere, change its own numbers for that level: `{ ...crypt, miniBossHealth: 420, gemWorth: 1 }`. Best runs are kept for each level.

`prizes: { weapon: 'thunderSpear', relic: 'ironSkin' }` names the weapon and the relic players win there. Both must have a `deed`, and it should be something this level asks for, such as `slayBoss('seraph', 'the Seraph')`. For something only this level can see, use `achieve('aFeat', 'What to do.')` from `src/profile/deedKinds.ts` and push `'aFeat'` to `battle.feats` in the rules when the player does it. A weapon or relic that no level names cannot be won yet.

To hold a hero captive in a level, add `hiddenHero`. Each level can hold one.

```ts
hiddenHero: {
  hero: 'neve', realm: 'auroraFields', rescue: 'iceBlock', needs: 'dragonStaff',
  hint: 'Frozen in a block of ice in the Aurora Fields. Only the fire of the Dragon Staff can melt it.',
  nearby: 'Melt the ice with the Dragon Staff.',
},
```

- `rescue` is one of the ways to free a hero in `src/world/rescues/rescueList.ts`. Never use the same one as the level before or after.
- `needs` is the weapon that must be carried, for the ways that ask for one. It must be open from the start or the prize of an earlier level. Never use it in level 1 or 2.
- `hint` is what "Choose your hero" says: where they are held and what must be done, in one or two plain sentences that are true. The screen adds the weapon and which level to open first.
- `nearby` is the sign in the realm when you come near. Leave it out and there is none.

The game finds a place on each map by itself. With `fallingSlab`, which only works in a climb, the realm also needs `hidesSlab: true`.

For a realm that is climbed while its ground falls, give it the quest `climbTheStair`, as in `src/world/realms/brokenStair.ts`. The rules are in `src/world/climb/`. Its look can set `falling` for how the ground goes, and `sky` and `underside` for the colours below and beneath it.

The level appears on the "Choose your level" screen by itself.

## Add a hero

1. Copy a file in `src/world/heroes/`, such as `vesper.ts`, and change it: names, bonus, health, pace (1 is the usual speed), starting weapon, and how many seconds it can hover over deep water (`null` for a hero who walks). `standFast` is optional: how many bars of standing still it takes, and what share of the damage is left. So is `neverStill`: the damage gained for each bar of moving, and the most bars that count. So is `closeShave`: how near a called attack must land and miss, for how many bars the hero then hits harder, and by how much. So is `cards`: the fewest cards a level up offers the hero, where others get three. And so is `ripening`: how many bars a gem must lie, and how much more it is then worth. And `coldComfort`: how far the freeze reaches when an enemy hurts the hero, how many bars it holds, and how many bars until it comes back. So is `openingNote`: what the hero's first hit on an unhurt enemy is multiplied by. Add it to the list in `src/world/heroes.ts`. The `id` is saved, so never change it later.
2. Copy a file in `src/scene/hero/bodies/` for its model and how it moves, and add it to the list in `src/scene/hero/bodies.ts`. Keep the parts made by `createAnatomy` where they are, because every weapon and relic hangs on them. A hero without feet still needs its two empty leg groups. Keep it faceted and low-poly.
3. Decide how players get it. A hero that no level holds is open from the start. To make players free it, give it to a level as `hiddenHero`, see "Add a level", in a way that fits its story.

`npm run build` names anything you left out. A hero can always level up and evolve its starting weapon, even before the player has unlocked that weapon or its pair for others. To see it in the workshop, add it to `src/workshop/catalogue/hero.ts`.

The screens before a run are listed in `stepsBeforeRun` in `src/menus/createMenus.ts`.

## Add a way to free a hero

1. Write `src/world/rescues/<name>.ts` as a `Rescue`, see `rescue.ts`. `place` says where the hero stands: `openGround`, `behindWall` or `underSlab`. `advance` runs in every update, sets `captive.share` from 0 to 1, and returns true when the hero may go free, which then happens on the next beat. `whenAttacked` hears each blow of each weapon, `whenSlain` each death, and `tally` is the small line on the sign. If it has to remember something, add a kind to `RescueTask` and make it in `begin`. `spotsAround` in `openSpot.ts` finds places for things that lie about.
2. Add it to `src/world/rescues/rescueList.ts`.
3. Build what it looks like in `src/scene/effects/captive/prisons/` and add it to `prisonList.ts`. The posts, the chains, the glow and the moment of freedom come by themselves.
4. If it waits for something only a twist knows, such as the tide, answer that in the twist's `isTimeToFree`.

`/workshop.html` shows each of them under its realm as "Hidden hero and rescue".

## Credits

Instrument recordings are public domain. See `public/samples/CREDITS.md`.

Strudel is AGPL-3.0, so this project is too: "Credits and licences" on the main menu links to this repository, which has to stay public while the game is online. Keep that link easy to see on the main menu, because the licence asks for it. The build collects the full licence of everything in `dependencies` into `licences.html`. Name anything new that players would notice in `src/menus/creditsScreen.ts`.
