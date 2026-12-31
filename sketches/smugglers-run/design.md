# Level 4: The Smugglers' Run

*Proposed.* All of it was decided by an agent on 2026-12-31 while the owner was away. Shared rules and the way boss phrases are written: `../levels-3-to-8.md`.

## Why

The first level in which you decide how much to risk. In every other level more loot is simply better. Here each song you carry makes you stronger, slower and more wanted, and the lamp will not wait.

It would have failed if a full sack feels like a punishment instead of a dare, if losing songs feels random, or if everyone banks after five because that is always right.

## Story

The Collector taxed music until the hills fell silent, and locked what he took behind his gate. One night a year the smugglers carry the stolen songs back over the border. This year most of them were caught, so the sack is yours.

## Carry the songs

The slain drop songs: small glowing spiral horns. They go in your sack. A signal lamp takes them.

| Bars of 32 | Music | Play |
|---|---|---|
| 1 to 16 | Quiet: bass and one drum | No lamp. Hunt and fill the sack. |
| 17 to 20 | Build | A horn sounds. The next lamp is shown on the ground and by the compass, still dark. Start moving, or grab a few more. |
| 21 to 28 | Drop | The lamp burns. Step into its light and the whole sack is delivered. |
| 29 to 32 | The echo dies away | The lamp gutters, a notch each bar, and is out. Too late. |

- **A song in the sack** gives 1% more damage and takes 1.25% of your pace. The sack holds 20: 20% more damage, a quarter slower, and 2% more creatures for each song.
- **A hit scatters 3 songs** around you. They land well away from you and cannot be picked up for a bar, lie for 4 bars, then fade. So a full sack is not lost at one blow, but a careless minute empties it.
- **Magpies**, the Drifters of this level, take one song when they touch you and fly off. Kill the bird and the song drops.

**What failing costs.** Never health. Only songs, and the half cycle until the next lamp.

**Creatures** carry nothing and are not slowed. The more you carry the more of them come, and they come from ahead of you, between you and the lamp.

**Heroes.** Vesper crosses water with a sack and so takes short cuts, but one hit costs her more of her small health. Orin slowed by a quarter is very slow: he should bank at ten. Tansy never wants to stop, and here she need not.

**Maps.** Open hills with terraces, water and caves. Six lamp places are planned, far apart and all reachable. Noise shapes the rest.

## Realms

| | Realm (`id`) | Music | Look and colours | The twist here | Boss (`id`) |
|---|---|---|---|---|---|
| 1 | The Zinc Yard (`zincYard`) | Dancehall, 108 to 112 | Sheds of ribbed zinc, painted oil drums, towers of speakers, strings of bulbs. Ground `#33304a`, hill `#51506e`, rock `#201f33`, glow `#ff5fc4`, second glow `#c8ff4a` | As above. A scattered song lies for 6 bars | The Walking Stack (`walkingStack`) |
| 2 | The Fern Terraces (`fernTerraces`) | Reggae, 126 to 130 | Steep green steps, giant ferns, smoke from clay chimneys, goats. Ground `#1f3d2c`, hill `#3d6b3e`, rock `#2b2a1e`, glow `#ffd24a`, second glow `#6fe08a` | Two lamps burn at once. The far one, at least 90 units away, pays half as much again | The Moss Tortoise (`mossTortoise`) |
| 3 | The Bass Caves (`bassCaves`) | Dub, 134 to 138 | Vast halls of blue stone, crystal that lights up on the bass, black pools. Ground `#1a2146`, hill `#2c3a72`, rock `#0e1230`, glow `#4ad8ff`, second glow `#8a6bff` | The lamp burns twice, like an echo: bars 21 to 24, then at another place 25 to 28 | The Deep Bat (`deepBat`) |
| 4 | The Painted Fort (`paintedFort`) | Soca, 146 to 152 | An old fort painted in every colour, flags, cannons full of flowers. Ground `#2f4a5c`, hill `#4a7a86`, rock `#24324a`, glow `#ff9d3c`, second glow `#3ff0d0` | The lamp is a cart. It rolls 4 units a second along a planned path while it burns | The Cannon Rooster (`cannonRooster`) |
| 5 | The Chequered Gate (`chequeredGate`) | Ska, 160 to 166 | Border hall under the sky: black and white floor, ledgers as high as houses, brass scales. Ground `#8a867c`, hill `#7a7672`, rock `#191820`, glow `#ffc93c`, second glow `#a89ad8` | The lamp burns for 4 bars only, 21 to 24, and searchers wait there: one crusher and two shooters | The Collector (`theCollector`) |

| Terrain | Deep | Shallow | Mountain | Hill | Terraces | Obstacles |
|---|---|---|---|---|---|---|
| Zinc Yard | 0.04 | 0.06 | 0.14 | 1.4 | 1 | 150 |
| Fern Terraces | 0.06 | 0.10 | 0.10 | 4.2 | 5 | 110 |
| Bass Caves | 0.12 | 0.10 | 0.18 | 2.0 | 2 | 90 |
| Painted Fort | 0.05 | 0.06 | 0.16 | 3.0 | 3 | 120 |
| Chequered Gate | 0.02 | 0.03 | 0.14 | 1.0 | 1 | 110 |

## Music

| Realm | Genre | Key and mode | Start, end, boss | Travel tracks | Boss track |
|---|---|---|---|---|---|
| 1 | Dancehall | F# phrygian | 108, 112, 116 | Rub-a-dub, ragga, bashment | Trap dancehall |
| 2 | Reggae | G natural | 126, 130, 132 | Lovers rock, roots one drop, nyabinghi | Rockers |
| 3 | Dub | A dorian | 134, 138, 140 | Roots dub, Far East dub, digital dub | Steppers dub |
| 4 | Soca | C natural | 146, 152, 156 | Calypso, groovy soca, chutney soca | Power soca |
| 5 | Ska | D harmonic | 160, 166, 170 | First-wave ska, ska jazz, two-tone | Skacore |

- Reggae and dub are counted at twice their felt tempo, so the game keeps its pace while the music leans back. The one drop falls on step 8 of each bar, the skank on 4 and 12.
- **Dancehall:** kick 0, 3, 8, 11, snare 6, 14. `snarePop`, `woodblock`, synth sub, `organ` stabs, `siren` once every 16 bars at most.
- **Reggae:** `organ` bubble, `strumstick` skank, `bassPluck`, `rimClick`. Nyabinghi is hand drums: `frameDrum`, `conga`, `shaker`.
- **Dub:** the bass is the tune. `ocarina` and `recorder` stand in for the melodica in Far East dub. Snare and skank are thrown into long delays of three eighths, which must stay in key.
- **Soca:** kick on all four, snare 3, 6, 11, 14. `marimba`, `vibraphone` and `glockenspiel` together play the steel pan part. `ballWhistle`, `cowbell`, `trumpetsShort` in the boss track only.
- **Ska:** skank on 2, 6, 10, 14 with `piano` and `strumstick`, walking `bassPluck`, snare 4, 12. Brass belongs here: `saxophone`, `trombonesShort` and `trumpetsShort` carry the tune, as in no other realm of this level.

## Bosses

Each guards the road of one song. The last one never makes a sound of his own.

**The Walking Stack, `walkingStack`.** A tower of speaker boxes on four bent iron legs. 4 notes.
1. *Bass bin:* each note, circle 5 + 2n at boss. The ring grows, so walk out with it and come back after the last.
2. *Horn line:* beam 28 x 2.2 to hero on every note.

**The Moss Tortoise, `mossTortoise`.** A hill with a head. A small village stands on its shell. 3 notes.
1. *One drop:* the first notes are circle 3.5 at hero. The last is circle 11 at boss.
2. *Village smoke:* circles 4 at hero and at two points 7 units to each side of hero, on a line across the way to the boss.
3. *Slow charge* (below half): last note dash 30 x 7 to hero, the others nothing. One great blow, heard long before.

**The Deep Bat, `deepBat`.** Blind, wings like sails, ears twice its head. 4 notes.
1. *Call:* starburst 10, turn 0.31.
2. *And answer:* circle 4 at hero. The point is remembered, and the next note puts circle 4 there again and one at hero.
3. *Swoop* (below half): dash 34 x 4 to hero on n 0 and 2, circle 3 at both ends of the last line on n 1 and 3.

**The Cannon Rooster, `cannonRooster`.** A fighting cock of painted iron with cannon barrels for tail feathers. 5 notes.
1. *Broadside:* five shots 30 x 0.8 to hero, turned -0.5, -0.25, 0, 0.25, 0.5. On odd n shifted by 0.125, so you step half a gap.
2. *Strut:* leap 4.5 at 8 units from hero, at angle n x 1.26, a ring of landings round you. Then he stands on you.
3. *Confetti* (below half): six circles 2.6 at random within 12 units of hero.

**The Collector, `theCollector`.** Five metres of black coat, a face like a shut ledger, a pair of scales for hands, chequered lining. 6 notes.
1. *Weigh:* beams 38 x 3 to hero, turned 0.35 on even n and -0.35 on odd n.
2. *Audit:* the arena counts as squares of 9 units. Even n: circle 4 at the centre of every second square within 20 units of hero, odd n the other squares. Step from black to white in time.
3. *Stamp:* circle 4 at hero on each note, last note circle 12 at boss.
4. *Confiscate* (below half): dash 36 x 4 to hero on n 0, 2 and 4, starburst 9 on n 1, 3 and 5.

**How bosses use the twist.** A signal lamp stands at the arena's edge, at one of six places, and burns 8 bars in every 16, called 2 bars before. Each boss note that misses the hero drops a song where it landed, at most 4 a bar. Deliver 6 or more and the lamp fires at the boss: 0.6% of its full health for each song. The Collector alone also takes: when he hits you he pockets your whole sack and heals 0.5% for each song.

## Creatures

| Role | Zinc Yard | Fern Terraces | Bass Caves | Painted Fort | Chequered Gate |
|---|---|---|---|---|---|
| Swarmling | Tin Rat | Fern Frog | Cave Cricket | Paint Imp | Ink Blot |
| Footman | Yard Guard | Terrace Scarecrow | Blind Miner | Fort Drummer | Customs Clerk |
| Charger | Oil Drum Roller | Ram of the Steps | Crystal Boar | Carnival Bull | Stamp Horse |
| Shooter | Bottle Slinger | Slingshot Goat | Drip Spitter | Flower Gunner | Quill Thrower |
| Crusher | Scrap Golem | Water Buffalo | Stalagmite Hulk | Stilt Giant | Ledger Golem |
| Drifter | Zinc Magpie | Smoke Magpie | Glow Magpie | Flag Magpie | Gavel Magpie |

The Drifter comes from level 2 and keeps its swoop on the off-beat. New here: its touch does 3 damage and steals one song. It then flies away at 9 units a second for 4 bars and is gone. At most 3 at once.

## Sounds

| Realm | Shooter | Charger | Crusher | Drifter | Boss |
|---|---|---|---|---|---|
| Zinc Yard | `woodblock`, `triangle` | `brakeDrum`, `tomHigh` | Sub bass, `kickDeep` | `vibraslap` | Sub bass, `siren`, `brakeDrum` |
| Fern Terraces | `strumstick`, `rimClick` | `conga`, `tomLow` | `bassPluck`, `frameDrum` | `shakerSlap` | `organ`, `giantDrum`, `bassPluck` |
| Bass Caves | `ocarina`, `fingerCymbal` | `snareDub`, `cellosPluck` | `didgeridoo`, sub bass | `cymbalScrape` | `recorder`, `choir`, `giantDrum`, all with delay |
| Painted Fort | `marimba`, `cowbell` | `snareRoll`, `tomHigh` | `timpani`, `kickHard` | `ballWhistle` | `trumpetsShort`, `fieldSnare`, `timpani` |
| Chequered Gate | `piano`, `sideStick` | `snarePop`, `saxophone` | `trombonesShort`, `tomLow` | `whipCrack` | Only drums: `anvil`, `fieldSnare`, `giantDrum`. He owns no tune |

## Breakables

Oil drums, clay smoke pots, blue crystals, painted barrels, stacks of ledgers.

## Unlocks

| Hero | Weapon and what to do | Relic and what to do |
|---|---|---|
| Osric | Bone Flute: slay the Collector | Scholar's Quill: deliver a full sack of 20 songs at once |

The feat is `fullSack`. It is achieved when a lamp takes 20 songs in one delivery in any realm of this level.

## Osric, the Song Keeper

He wrote down every song before the Collector came, and hid in the caves with the only copy. A small bent man of faceted parchment and brown wool, a beard that is mostly ink, spectacles that glow. Opposite of Tansy: old, slow, and he thinks before he moves.

- 85 health, 6% slower, starts with the Bone Flute, cannot hover. Id `osric`.
- **Well Read:** every level gives him four cards to choose from, not three.

**Hidden in the Bass Caves.** The level teaches you to deliver before the lamp dies. Hold 20 songs and let a burning lamp go out while you are within 14 units of it and have not stepped into it. For as long as you still hold all 20, his wall shows its cracks and can be broken. So you must carry the heaviest sack across the cave without one hit. No marker and no hint.

## Not in this level

- The sea. It belongs to the Drowned Kingdom. Water here is ponds and streams.
- Trading, prices or a shop

## How to build it

Ways to make a load:

1. **A sack counted by the twist, with songs as its own small pickups.** Gems and levels work as they always do, so the pace of growing stronger is untouched. **Chosen.**
2. Gems themselves must be delivered. Stronger, but a bad run would never level up.
3. One big thing to carry. Simple, but no choice of how much.

**The twist, id `contraband`.**

- **State:** `bar` in the 32, `sack`, `delivered` in this step, `owed` (parts of a song), `songs` on the ground with place and bar of fading, `lamp` (landmark, second landmark, `dark`, `called`, `burning`), `isDared`.
- **Songs:** a slain creature adds to `owed`: swarmling 0.15, footman 0.3, drifter 0, shooter 1, charger 1, crusher 3, mini boss 6. Each whole part drops one song where it died. A hero within 4 units draws it in if the sack is not full. Songs not picked up in 12 bars fade. Songs scattered by a hit cannot be picked up for one bar and fade after 4 bars (6 in realm 1). They land 5 to 7 units away, on ground the hero can reach, and inside the arena in a boss fight. Songs go on fading after the quest is done.
- **Pace:** `paceAt` is 1 - 0.0125 x sack. Damage dealt is x (1 + 0.01 x sack). Spawn pressure is x (1 + 0.02 x sack), and x 0.8 in bars 1 to 4 and x 1.2 in 21 to 28.
- **Lamps:** the realm has 6 landmarks of radius 5. On bar 17 choose one that is 50 to 90 units from the hero, or else the nearest beyond 40, never the last one used. The Fern Terraces' far lamp and the echo's second lamp have their own distances. In realm 2 choose two, the second at least 90 away if there is one. In realm 4 the path is a walkable way of up to 45 units from the landmark, worked out on bar 17.
- **Delivery:** on any beat while the lamp burns and the hero is within its radius, the whole sack goes into the lamp and `delivered` grows. A lamp takes one delivery each time it burns, then it is full and goes out at the next bar. The least load is 4 songs in a realm and 6 at a boss: with fewer the lamp does nothing and the hint says `The lamp wants 4 songs` (or 6). Ten or more at once also drops a small chest's worth of gold.
- **Steps:** 12, 16 and 20 songs. Songs over the number count toward the next step. In realm 1: 8, 12 and 16. No step asks for more than 20, so one full sack always finishes a step. A sack of 20 counts double toward the steps, so that daring pays: with single pay a bot that waited for 20 was no faster than one that delivered at every lamp.
- **Ends of bars:** the lamp goes out at the end of bar 28. Bars 29 to 32 only show it dying and it takes nothing. In realm 5 it goes out at the end of 24.
- **Tally:** `9 of 16 songs delivered`. **Hints:** `Fill your sack`, `The lamp will burn there`, `Deliver the songs`, `The lamp is out`. The sack's count is shown over the hero as small horns, one for each 4 songs, and at the hem of the hero as a glow that grows.
- **Targets:** the lamp from bar 17 to 28, otherwise none.
- **Boss:** the same rules with one lamp at the arena's edge, 16 bars long: 6 dark, 2 called, 8 burning.
- **Scene:** a tall lamp on a tripod whose flame grows from the call to the drop, a beam, horns on the ground, a trail of light behind a full sack.

**Order:** the grey test with one lamp and dancehall, to learn whether people are greedy. Then the Zinc Yard with its boss, the others in order, and Osric once the Bass Caves stand.
