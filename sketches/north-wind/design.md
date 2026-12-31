# Level 8: The Road of the North Wind

*Proposed.* All of it was decided by an agent on 2026-12-31 while the owner was away. Shared rules and the way boss phrases are written: `../levels-3-to-8.md`.

## Why

The first level where the best move is made half a minute early. In the calm you walk to where you want to be when the wind comes. In the gale the whole map, horde and all, goes one way, and you either fly with it or hold on behind a stone.

It would have failed if the wind feels like bad controls, if its direction is ever a surprise, or if the white land makes attacks hard to see.

## Story

The Old North Wind lost his daughter to the thaw and has kept the world in winter ever since, so that nothing else may leave. Three gates on his road open only to those who come in on the gale. Behind the last one he sits and does not look up.

## Ride the gale

| Bars of 32 | Music | Play |
|---|---|---|
| 1 to 12 | Quiet: calm air | Fight, collect, and get to the upwind side of the next gate. |
| 13 to 16 | Build | The aurora bends and points the way the wind will blow. Streaks of snow run over the ground, a tone rises. Take your place or find a stone. |
| 17 to 28 | Drop: **the gale** | Everything is blown one way. Run with it, or stand behind a stone. |
| 29 to 32 | It dies down | The push fades bar by bar. |

- **The push** is 5 units a second: with the wind you do 17, against it 7. Light creatures are blown harder than you, heavy ones hardly at all.
- **In the lee** of a rock, a big tree or a standing stone, up to 7 units behind it, the air is still.
- **On ice** the push is more than half as strong again. Frozen ponds and rivers are fast roads.
- **Wind gates:** two tall stones, 14 apart. Go through in the gale, after riding the wind far enough without a break: 20 units for the first, 30 for the second, 40 for the third. Then it opens and rings.

**What failing costs.** Miss the gale and you wait for the next, about 40 seconds with a growing horde. The wind itself never hurts. It only carries you into what does.

**Creatures.** Swarmlings are swept along in sheets, pile up against walls and pour round them. Chargers who charge with the wind go half as far again. Crushers lean into it.

**Heroes.** Vesper weighs nothing and is pushed a third harder: the fastest rider and the worst at staying put. Orin is pushed as others are, and standing behind a stone suits him. Ixa outruns the gale. Oda's gems do not blow away.

**Maps.** Long open lanes between ranges, ice, and stones scattered so that shelter is never more than 25 units off. Gates and their lanes are planned. Noise shapes the rest.

## Realms

| | Realm (`id`) | Music | Look and colours | The twist here | Boss (`id`) |
|---|---|---|---|---|---|
| 1 | The Frozen Causeway (`frozenCauseway`) | Synthwave, 110 to 116 | A straight old road over a frozen sea, milestones that glow, a low huge moon with bars across it. Ground `#5a6a9c`, hill `#7a89b6`, rock `#2a2f5c`, glow `#ff7ae0`, second glow `#5ae8ff` | A gentle wind of 4, and stones along the whole road | The White Elk (`whiteElk`) |
| 2 | The Ice Works (`iceWorks`) | Electro, 124 to 130 | Dwarf machines frozen in the middle of a stroke, blue cogs, pipes with icicles. Ground `#4a6478`, hill `#6d8a9c`, rock `#22303f`, glow `#6affea`, second glow `#ffb45a` | On bar 23 the wind turns a quarter to the right, called from bar 21. Gates open only before the turn | The Cold Smith (`coldSmith`) |
| 3 | The Wolf Pines (`wolfPines`) | Trap, 136 to 142 | Tall black pines, blue snow, eyes between the trunks, one warm hut far away. Ground `#56678f`, hill `#7f90ba`, rock `#1c2238`, glow `#a8c8ff`, second glow `#ffcf80` | Shelter everywhere, but packs come from upwind and arrive with the gale | The Wolf Mother (`wolfMother`) |
| 4 | The Aurora Fields (`auroraFields`) | Future bass, 146 to 152 | Wide mirror ice under curtains of green and violet light, flowers of frost. Ground `#4c6aa0`, hill `#7090bc`, rock `#252a5a`, glow `#7affb0`, second glow `#c08aff` | Nearly all ground is ice. The gale lasts from 17 to 32 | The Aurora Whale (`auroraWhale`) |
| 5 | The Wind's Throne (`windsThrone`) | Footwork, 158 to 162 | A ring of leaning towers, torn banners, stars very near, a hall with no roof. Ground `#54618f`, hill `#7f8cba`, rock `#1b1f44`, glow `#e8f4ff`, second glow `#6ab8ff` | The wind turns an eighth every 4 bars, always the same way round, each turn called. The gate lies along the first direction | The Old North Wind (`oldNorthWind`) |

| Terrain | Deep | Shallow (ice) | Mountain | Hill | Terraces | Obstacles |
|---|---|---|---|---|---|---|
| Frozen Causeway | 0.10 | 0.16 | 0.08 | 1.4 | 1 | 110 |
| Ice Works | 0.05 | 0.10 | 0.15 | 2.4 | 2 | 130 |
| Wolf Pines | 0.03 | 0.08 | 0.11 | 3.0 | 2 | 220 |
| Aurora Fields | 0.05 | 0.40 | 0.06 | 1.2 | 1 | 90 |
| Wind's Throne | 0.04 | 0.12 | 0.13 | 3.4 | 3 | 100 |

## Music

| Realm | Genre | Key and mode | Start, end, boss | Travel tracks | Boss track |
|---|---|---|---|---|---|
| 1 | Synthwave | F natural | 110, 116, 118 | Dreamwave, outrun, spacewave | Darksynth |
| 2 | Electro | C phrygian | 124, 130, 132 | Electro-funk, freestyle, Miami bass | Detroit electro |
| 3 | Trap | D harmonic | 136, 142, 144 | Southern trap, cloud trap, drift phonk | Festival trap |
| 4 | Future bass | A dorian | 146, 152, 154 | Wonky, chill future bass, kawaii future bass | Hardwave |
| 5 | Footwork | F# natural | 158, 162, 166 | Juke, soul footwork, jazz footwork | Battle footwork |

- The coldest and most electronic level so far, so the tunes stay on real instruments and synths keep to bass and air.
- **Synthwave:** kick 0, 8, snare 4, 12 with a long tail, running synth bass on every eighth, `fmKeys`, `glockenspiel`, `choir`, `tomHigh` and `tomLow` fills.
- **Electro:** kick 0, 3, 10, snare 4, 12, `cowbell`, `snareSteel`, synth bass that answers the kick, `vibraphone`. No four-to-the-floor in any of the four, so it cannot be taken for techno.
- **Trap:** half-time feel, snare on 8, kick 0, 7, 10, `hatTight` in rolls of 3 and 6, sub that slides, `tubularBells`, `piano`, `cellosPluck`. `hornsShort` only in the festival trap drop.
- **Future bass:** snare on 8, big chords that pulse on 0, 3, 6, 8, 11, 14: `violinsLong`, `choir` and `harp` through one filter. `handChimes`, `marimba`.
- **Footwork:** kick 0, 3, 6, 8, 11, 14, clap 12, `rimClick` rolls, chopped `choir`, `piano`, `saxophone` in short cuts. Two bars busy, two bars nearly bare.
- A tone in the key rises through every build and turns to a held fifth in the gale: `violinsTremolo` with `cymbalSwell`. It is the voice of the wind in all five realms.

## Bosses

Those who serve winter, and winter.

**The White Elk, `whiteElk`.** A stag as high as a gate, antlers of glowing tubes. 4 notes.
1. *Antlers:* beams 30 x 2 to hero, turned -0.7, -0.25, 0.25 and 0.7 together on even n, -0.45, 0 and 0.45 on odd n.
2. *Gallop:* dash 34 x 4 to hero on n 0 and 2, circle 3.5 at hero on n 1 and 3.

**The Cold Smith, `coldSmith`.** A dwarf-made giant of blue iron with a hammer for one arm and a bellows for a chest. 4 notes.
1. *Anvil:* circle 4 at hero, and on the last note circle 10 at boss.
2. *Sparks:* starburst 8, turn 0.39.
3. *Bellows* (below half): beam 32 x 8 to hero on the last note only. The other three show the bellows filling with circle 3 at boss.

**The Wolf Mother, `wolfMother`.** White, scarred, tall as a house, frost for breath. 5 notes. Guards: 3 footmen.
1. *Circle the prey:* leap 4 at 10 units from hero, at angle n x 1.26.
2. *Bite:* dash 28 x 3 to hero on n 0, 1 and last, nothing between: a long silence, then the jaws.
3. *Howl* (below half): circle 12 at boss on n 0, and a pack of swarmlings from upwind.

**The Aurora Whale, `auroraWhale`.** It swims through the air on fins of light. Long, slow, never angry. 5 notes. Health 20,000, more than the other fourth bosses, because she is large and slow and easy to hit.
1. *Song:* rings of circles 2 round boss, radius 6 + 4n: five circles at radius 6, nine at 10, ten from 14 on. The ring opens as the chord swells, and the gaps are wide enough to step through: at least 1.5 units are left between neighbours for a hero of radius 0.6.
2. *Fluke:* beams 36 x 3 to hero, turned 0.9 - 0.45n.
3. *Breach* (below half): leap 7 at hero on the last note, circles 2.6 at random within 10 of hero on the rest.

**The Old North Wind, `oldNorthWind`.** An old man of cloud and icicle, bent, beard to the ground, no legs, only a storm under him. 6 notes.
1. *Breath:* beam 42 x 5 down the wind through hero, starting 21 units upwind of hero, on n 0 and 3. Circles 3.5 at hero on the rest.
2. *Hail:* seven circles 2.4 at random within 13 units of hero on every second note, one circle 4 at hero on the others.
3. *Fingers of ice:* beams 40 x 2 from boss at k x 1.571 for k 0 to 3, turned by 0.2n: four arms that sweep round like a wheel and leave a clear wedge in each quarter.
4. *He looks up* (below half): dash 30 x 5 to hero on n 0, 2 and 4, starburst 11, turn 0.29, on n 1, 3 and 5.

**How bosses use the twist.** The gale blows over the arena for 8 bars in every 16: 6 calm, 2 of warning, 8 of gale, from north, east, south and west in turn. Five standing stones, radius 1.6, give shelter. Riding the wind for 12 units without a break gives your next hits, for one bar, half as much damage again: so circle upwind and come down on the boss. The Old North Wind breaks one stone each time he loses a sixth of his health, and at the end there is none. When he is gone the snow stops in the air, then falls as rain.

## Creatures

| Role | Frozen Causeway | Ice Works | Wolf Pines | Aurora Fields | Wind's Throne |
|---|---|---|---|---|---|
| Swarmling | Snow Louse | Ice Cog | Snow Weasel | Frost Moth | Hail Imp |
| Footman | Frozen Traveller | Rime Dwarf | Pine Hunter | Glass Skater | Wind Monk |
| Charger | Sledge | Ice Drill | Grey Wolf | Snow Leopard | Storm Reindeer |
| Shooter | Icicle Slinger | Valve Gunner | Snow Owl | Prism Archer | Flute Herald |
| Crusher | Milestone Giant | Frozen Piston | Cave Bear | Ice Mammoth | Tower Giant |
| Drifter | Ice Tern | Steam Wisp | Raven of the Pines | Light Ray | Torn Banner |

The Drifter comes from level 2. Here it flies only downwind in the gale, 8 units a second faster, and rests on stones in the calm. At most 4 at once.

## Sounds

| Realm | Shooter | Charger | Crusher | Drifter | Boss |
|---|---|---|---|---|---|
| Frozen Causeway | `fmKeys`, `triangle` | `snareSteel`, `tomHigh` | Synth bass, `kickDeep` | `fingerCymbal` | `fmKeys` and `choir`, `tomLow`, `kickHard` |
| Ice Works | `handChimes`, `rimClick` | `brakeDrum`, `snareSteel` | `anvil`, synth bass | `cabasa` | `anvil`, `organPedal`, `brakeDrum` |
| Wolf Pines | `ocarina`, `woodblock` | `cellosShort`, `snarePop` | Sub bass, `frameDrum` | `cymbalScrape` | `cellosLong`, `snareRoll`, `giantDrum` |
| Aurora Fields | `glockenspiel`, `harp` | `violinsShort`, `clapWide` | `timpani`, synth bass | `windChimes` | `choir`, `violinsLong`, `timpani` |
| Wind's Throne | `recorder`, `sideStick` | `fieldSnare`, `cellosPluck` | `didgeridoo`, `giantDrum` | `bellTree` | `violinsTremolo`, `didgeridoo`, `warDrum`, `gong` |

## Breakables

Snow lanterns, frozen crates, pine cones as big as barrels, frost flowers, ice urns.

## Unlocks

| Hero | Weapon and what to do | Relic and what to do |
|---|---|---|
| Neve | Frost Orb: slay the Old North Wind | Frozen Tear: ride one gale for 80 units without being hit |

The feat is `longRide`. It is achieved when the unbroken ride reaches 80 units in one gale and the hero has lost no health to an enemy since the ride began. A ride is defined below.

## Neve, the Quiet Winter

The Wind's lost daughter. She did not melt. She walked away, because his grief was colder than any winter, and hid in the one place he never looks: straight into his own face. Small, still, in a coat of white facets with a tear of blue ice on a string. Opposite of Ixa: she never strikes first, she answers.

- 105 health, usual speed, starts with the Frost Orb, cannot hover. Id `neve`.
- **Cold Comfort:** when an enemy hurts her, everything within 7 units freezes for one bar. It needs 8 bars to come back.

**Hidden in the Aurora Fields.** The level teaches you to go with the wind or hide from it. In one gale gain 55 units against it: every step back with the wind counts off. Her wall then shows its cracks and can be broken until the end of the next gale. The wind takes nearly half your pace, so it needs most of a gale, on ice, with the horde blowing into your face. No marker and no hint.

## Not in this level

- Damage from cold, or a warmth meter
- Ground that moves by itself, which is in the Serpent's Back
- Ice that melts or breaks

## How to build it

Ways to make the wind:

1. **One push for the whole map, with still air behind stones, on a clock.** Two small questions per creature, easy to read and to learn. **Chosen.**
2. A field of winds, different everywhere. Prettier, but nobody can plan in it.
3. Ice with real sliding and no wind. A good feel, but it does not follow the music.

**The twist, id `northernGale`.**

- **State:** `bar` in the 32, `heading`, `nextHeading`, `strength` 0 to 1, `gates` (landmark, axis, `isOpen`), `gate` (the one to do now), `ride` in units, `rideWasClean`, `upwind` in units.
- **Strength:** 0 in the calm, 0 in the build, 1 from the first beat of bar 17, then in bars 29 to 32 0.75, 0.5, 0.25 and 0. Within each bar of the gale it is 1.2 on the first beat, falling to 0.9.
- **Push on the hero:** 5 x strength along `heading` (4 in realm 1), x 1.6 on ice, 0 in a lee, x 1.33 for a hero who hovers. It is added to walking and stopped by walls and the edge of deep water as walking is.
- **Push on creatures:** swarmling 8, Drifter 8, footman 6, shooter 5, charger 4, crusher 1.5, mini boss 1.5, boss 0, with the same x 1.6 and lee. In a gale a dash whose heading is within 0.8 of the wind goes 1.5 times as far. This is worked out when it is called, so the line on the ground is true.
- **What does not blow:** called circles and lines, shots, gems, songs, breakables, the hero's own weapons.
- **Ice** is the map's shallow water, drawn as ice. The usual slowing is undone for hero and creatures. Deep water is open black water.
- **Lee:** a point is in a lee if, looking upwind for up to 7 units, there is an obstacle or gate stone of radius 1 or more whose edge is within 0.6 of the line, or a wall. Work it out for the hero in every update, for creatures every quarter beat in turn.
- **Gates:** 3 landmarks of radius 9. At the start each gets an axis: of 16 directions the one with the most open ground for 50 units before and 15 after, in a lane 14 wide. Walls and deep water in that lane become plain ground, once, before play. Obstacles in it are taken away, except two near its start that give shelter. The gate stones stand 7 to each side of the middle.
- **Order:** the nearest gate to the start first, then the nearest to that. The third is the one nearest the corridor.
- **Heading:** in every gale the wind blows along the axis of the gate to be done. It is drawn from bar 13. In realm 2 it turns by a quarter on bar 23. In realm 5 it turns by an eighth on bars 21 and 25, and the gate can be passed while the wind is within 0.8 of its axis, so until bar 24. (Built 2026-12-31: this said 0.6, which a turn of an eighth, 0.79, already leaves on bar 21.)
- **Ride:** the units the hero has moved along `heading` since the ride began. It begins when the hero moves with the wind in a gale at more than half pace. It goes back to 0 when the hero stands in a lee, stops or moves against the wind for more than one beat. A hit does not end it but makes it unclean.
- **Passing a gate:** the hero crosses the line between the stones, in the direction of the axis, in a gale, with `ride` at 20, 30 or 40 for steps 1, 2 and 3. That finishes the step.
- **Upwind:** units gained against `heading` in this gale: steps with the wind take them back. At 55 the cell opens until the end of the next gale.
- **Crowd:** spawn pressure 1.15 in the calm, 0.8 in the gale. In the gale new creatures come from upwind, in realm 3 with one extra pack every 4 bars.
- **Tally:** `Gate 2 of 3: ride 18 of 30`. **Hints:** `Get upwind of the gate`, `The wind is turning`, `Ride through the gate`, `Wait for the next gale`. Targets: in the calm the start of the lane, 45 units upwind of the gate, in the gale the gate itself.
- **Scene:** an aurora that bends to the coming heading, streaks of snow over the ground with small arrows in their shape, banners and trees that lean, still air behind stones shown by snow that settles. Attack colours are checked against the pale ground: a dark rim goes round every call in this level. Reduced motion: fewer streaks, no leaning.

**Order:** the grey test with synthwave, one gate and ten stones, to learn whether riding feels good. Then the Frozen Causeway with its boss, the others in order, and Neve once the Aurora Fields stand.
