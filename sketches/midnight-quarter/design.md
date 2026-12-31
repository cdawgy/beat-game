# Level 5: The Midnight Quarter

*Proposed.* All of it was decided by an agent on 2026-12-31 while the owner was away. Shared rules and the way boss phrases are written: `../levels-3-to-8.md`.

## Why

A survivor's game teaches you to run from the crowd. Here the best place on the map is a small circle of light that moves, and the crowd knows it too. You hold a place that will not hold still.

It would have failed if it turns into standing in a circle, if the light moves faster than a hero can walk, or if the city looks dark. It is bright, gold and blue: the Last Night owns the dark.

## Story

The Bandleader bought the town's morning at cards, so in the Quarter it is always midnight and there is always one more number. Those who danced too long became shades. Take the stage from him and the sun comes up over the roofs.

## Take the solo

A spotlight falls from the sky and moves with the music. Everyone wants to be in it.

| Bars of 32 | Music | Play |
|---|---|---|
| 1 to 8 | Quiet: bass, brushes, one voice | One wide light, radius 11, barely moving. Learn where it is. |
| 9 to 16 | Build | The light tightens to 9 and swings wider. |
| 17 to 32 | Drop | Two lights of radius 8 swing against each other. Trade between them. |

- **Creatures standing in the light take 60% more damage. Outside it they take 30% less.** It is the creature's place that counts, so you may stand at the edge and fire in.
- **Applause:** each creature slain in the light is a clap, while you stand in a light or within 3 units of one. While you stand inside one, a creature slain anywhere else is a quarter of a clap. A step is finished by applause.
- **In the light you are wanted:** a third more creatures come while you stand in it.
- On every eighth bar the light moves on to a new mark. A dotted ring shows the mark two bars before.

**What failing costs.** Only time: outside the light you kill slowly while the crowd keeps coming. If nothing dies in the light for 8 bars, 5 claps are lost.

**Creatures** walk in and out of the light as they chase you. A crusher in the light is worth the risk. The light does not hurt them.

**Heroes.** Vesper gains nothing special. Orin likes the slow first light and loses the last two. Tansy moves with the light and keeps her bonus. Osric's spirits hunt outside the light, so he must pull creatures in.

**Maps.** A town: blocks of houses are walls, streets are 14 to 20 wide, with squares where they meet. Streets are planned, houses and canals are shaped by noise. Marks are always in streets and squares.

## Realms

| | Realm (`id`) | Music | Look and colours | The twist here | Boss (`id`) |
|---|---|---|---|---|---|
| 1 | The Lamplit Parade (`lamplitParade`) | Second line, 112 to 118 | Iron balconies, beads in the trees, parasols, warm windows. Ground `#3a3450`, hill `#54496e`, rock `#241f38`, glow `#ffc45c`, second glow `#7fe3c0` | One light only. It strolls 1.5 units a second along the street, as a parade does | The Grand Marshal (`grandMarshal`) |
| 2 | The Velvet Arcade (`velvetArcade`) | Electro swing, 124 to 130 | Green baize streets, stairs of cards, slot machines as shop fronts. Ground `#1f4a44`, hill `#2f6b5e`, rock `#2a1c3e`, glow `#ffd76a`, second glow `#ff86d0` | Two lights from the start. On every second bar only one of them counts, the one that glows gold | The Card Sharp (`cardSharp`) |
| 3 | The Barrel Yards (`barrelYards`) | Boogie-woogie, 142 to 148 | Canals, cranes, walls of barrels, steam. Ground `#4a3a34`, hill `#6b5446`, rock `#2a2226`, glow `#ff9a4a`, second glow `#8fd0ff` | The light runs along a straight line of 48 units, there and back in 16 bars, over crossings and canals | The Wild Upright (`wildUpright`) |
| 4 | The Rooftop Club (`rooftopClub`) | Swing, 156 to 162 | Terraces above the town, water tanks, neon of cats and stars. Ground `#2a3560`, hill `#445088`, rock `#181d3c`, glow `#7ab8ff`, second glow `#ffdf8a` | Three small lights, radius 6, in a chain. Creatures slain in two different ones in the same bar clap twice | The Smoke Cat (`smokeCat`) |
| 5 | The Blue Cellar (`blueCellar`) | Jazz, 166 to 172 | A cellar as big as a town: blue brick vaults, round tables with candles, smoke. Ground `#1c2a4e`, hill `#2f4474`, rock `#0f1730`, glow `#5a9cff`, second glow `#ffe0a0` | Trading fours: the light jumps to a new mark every 4 bars, called one bar before | The Bandleader (`bandleader`) |

| Terrain | Deep | Shallow | Mountain | Hill | Terraces | Obstacles |
|---|---|---|---|---|---|---|
| Lamplit Parade | 0.02 | 0.04 | 0.22 | 1.0 | 1 | 100 |
| Velvet Arcade | 0.02 | 0.02 | 0.24 | 2.0 | 3 | 90 |
| Barrel Yards | 0.10 | 0.06 | 0.18 | 1.2 | 1 | 130 |
| Rooftop Club | 0.08 | 0.02 | 0.16 | 3.6 | 4 | 80 |
| Blue Cellar | 0.02 | 0.04 | 0.20 | 0.8 | 1 | 120 |

## Music

| Realm | Genre | Key and mode | Start, end, boss | Travel tracks | Boss track |
|---|---|---|---|---|---|
| 1 | Second line | F dorian | 112, 118, 122 | Street parade, jazz funeral, brass-band funk | Brass-band bounce |
| 2 | Electro swing | D harmonic | 124, 130, 132 | Swing hop, manouche electro swing, cabaret electro swing | Dirty electro swing |
| 3 | Boogie-woogie | G dorian | 142, 148, 152 | Barrelhouse, honky-tonk boogie, jump blues | Locomotive boogie |
| 4 | Swing | C natural | 156, 162, 166 | Riff swing, manouche swing, lindy hop | Big-band stomp |
| 5 | Jazz | F# phrygian | 166, 172, 176 | Cool jazz, modal jazz, bebop | Free bop |

- **This is the level where brass is at home.** Every track may use it, but a real tune is still carried by `piano`, `vibraphone`, `strumstick`, `saxophone` or voices for at least half its length, so brass stays an event.
- **Second line:** kick 0, 6, 14 with a rolling `fieldSnare`, `tubasShort` for bass, `trumpets` and `trombonesShort`, `tambourine`, `cowbell`. The jazz funeral starts slow in feel and breaks into joy at the drop.
- **Electro swing:** kick 0, 4, 8, 12, clap 4, 12, swing 0.3. `strumstick` pump, `mutedTrumpet`, `violinsPluck`, `piano`.
- **Boogie-woogie:** left hand of `piano` on every eighth, swing 0.33, `sideStick`, `bassPluck`. Locomotive boogie adds `brakeDrum` and `snareRoll` like a train on rails.
- **Swing:** `ride` on the beats with the skip note on the third triplet of beats 2 and 4 (twelve steps to a bar: 0, 3, 5, 6, 9, 11), riffs, comping and brushes in triplets too, `hiHat` 4, 12, walking `bassPluck`. Riffs of `saxophone`, answered by `trombonesShort`.
- **Jazz:** ride as swing but lighter, kicks dropped on 3 and 10, `vibraphone`, `mutedTrumpet`, `piano` in broken chords. In free bop the drums play across the bar line, but the kick on 0 of each bar stays so the game can be read.

## Bosses

The band, one player at a time, then the man who holds the stick.

**The Grand Marshal, `grandMarshal`.** An empty tailcoat three metres tall with a feathered top hat, a sash and a parasol. 4 notes.
1. *High step:* each note, circle 4 at a point (n + 1) x 6 units from boss toward hero: a line of footfalls that walks at you.
2. *Parasol:* starburst 7, turn 0.45. The last note is circle 8 at boss.

**The Card Sharp, `cardSharp`.** A thin figure folded from playing cards. From the side it is a line. 4 notes.
1. *Deal:* four shots 28 x 1 to hero, turned -0.6 + 0.4 x (0 to 3), all turned by a further 0.2 on odd n.
2. *Three-card trick:* circles 4 at three points 7 units from hero, 2.09 apart. On the last note the hero's own place too.
3. *Fold* (below half): dash 30 x 2 to hero on every note. Thin and very quick.

**The Wild Upright, `wildUpright`.** A runaway piano on four carved legs that bites with its keys. 5 notes.
1. *Left hand:* circle 4.5 at 5 units to the left of hero on even n and to the right on odd n, seen from the boss.
2. *Run:* beams 30 x 2 to hero, turned -0.6 + 0.3n: a run up the keys from left to right.
3. *Off the rails* (below half): dash 36 x 5 to hero on n 0, 2 and 4, circle 5 at boss on n 1 and 3.

**The Smoke Cat, `smokeCat`.** A panther of blue smoke with two lamps for eyes and a brass collar. 5 notes.
1. *Nine lives:* leap 4 at 9 units from hero at angle n x 2.51, crossing a star round you.
2. *Smoke ring:* eight circles 3 on a ring of radius 10 round hero on n 0. On each later note the ring shrinks, to radius 5 on the last, which leaves an empty middle of radius 2. Leave in time or stand very still there.
3. *Tail* (below half): beams 26 x 3 to hero, turned 1.2 - 0.6n.

**The Bandleader, `bandleader`.** White tie, no face, four arms, a baton in each. The shadows of his band stand behind him. 6 notes.
1. *Downbeat:* beam 40 x 2.6 to hero on n 0, then each note one more beam at 0.4 to alternate sides, so the fan fills up to six.
2. *Trumpets, please:* row of five circles 3, 6 units apart, across the way to the boss, at 16, 13, 10, 7, 4 and 1 units from hero as n grows: a wave with a gap of one circle at a random place.
3. *Drum break:* circle 4 at hero on every note, starburst 8 on the last.
4. *Cutting contest* (below half): leap 5 at hero on even n, beam 40 x 3 to hero on odd n.

**How bosses use the twist.** The arena has one light, radius 9, that swings through the middle and has a new mark every 8 bars. Its new marks lie by the boss. The boss itself takes 60% more damage in it while you are at the light, and 30% less outside (see Arena below). Every boss keeps its distance to you, so you draw it into the light by standing on the far side. The Card Sharp adds a false light, silver and not gold, that does nothing. The Smoke Cat puts the light out for 2 bars when it loses each quarter of its health. The Bandleader moves the light with his baton to where he is not, on every fourth bar, called one bar before.

## Creatures

| Role | Lamplit Parade | Velvet Arcade | Barrel Yards | Rooftop Club | Blue Cellar |
|---|---|---|---|---|---|
| Swarmling | Bead Imp | Dice Mite | Dock Rat | Neon Gnat | Candle Shade |
| Footman | Top Hat Shade | Croupier | Stevedore | Doorman | Late Guest |
| Charger | Parade Horse | Roulette Runner | Rolling Barrel | Alley Cat | Double Bass |
| Shooter | Bean Thrower | Card Flicker | Cork Gunner | Neon Slinger | Trumpeter |
| Crusher | Tuba Giant | Slot Machine | Crane Hulk | Water Tank | Grand Piano |

No new type.

## Sounds

| Realm | Shooter | Charger | Crusher | Boss |
|---|---|---|---|---|
| Lamplit Parade | `mutedTrumpet`, `woodblock` | `fieldSnare`, `tomHigh` | `tubasShort`, `giantDrum` | `trombonesShort`, `fieldSnare`, `cymbalSwell` |
| Velvet Arcade | `violinsPluck`, `triangle` | `ride`, `cellosPluck` | `cowbell`, `kickHard` | `mutedTrumpet`, `whipCrack`, `kickHard` |
| Barrel Yards | `piano` high, `sideStick` | `brakeDrum`, `snareRoll` | `piano` low, `tomLow` | `piano` in octaves, `anvil`, `tomLow` |
| Rooftop Club | `vibraphone`, `fingerCymbal` | `saxophone`, `snare` | `trombonesShort`, `timpani` | `saxophone`, `cymbalScrape`, `timpani` |
| Blue Cellar | `mutedTrumpet`, `rimClick` | `bassPluck`, `snare` | `piano` low, `warDrumMuted` | `trumpets`, `saxophone`, `trombonesShort`, `warDrum` |

## Breakables

Bead boxes, stacks of chips, beer barrels, neon signs, candle tables.

## Unlocks

| Hero | Weapon and what to do | Relic and what to do |
|---|---|---|
| Remy | Shadow Twin: slay the Bandleader | Wanderer's Cloak: finish a solo without being hit |

The feat is `cleanSolo`. A solo is one step of the quest. It is achieved when a step is finished in any realm of this level and the hero has lost no health to an enemy since that step began.

## Remy, the Stand-In

He was told to wait in the wings and never go on. A quick, thin figure in a coat too big for him, half his face painted white, with a shadow that is always a little ahead. Opposite of Osric: he does not think, he dares.

- 75 health, 8% faster, starts with the Shadow Twin, cannot hover. Id `remy`.
- **Close Shave:** when a called attack lands within 2 units of him and misses, he does half as much damage again for one bar. A volley that hits him with any of its shapes earns him nothing.

**Hidden in the Rooftop Club.** The level teaches you to stay in the light. Keep every light waiting: for 8 bars in a row stand outside all lights and kill nothing in them, while within 30 units of his wall. The crowd boos, the lights go to look for you, and all three stop on his wall. While they rest there, 16 bars, the cracks show and it can be broken. No marker and no hint.

## Not in this level

- Darkness, carried lights, pyres
- A copy of the player. The Shadow Twin is only the weapon.
- A locomotive as a boss, which is in the Rune Engine

## How to build it

Ways to make a place worth fighting for:

1. **The light changes how much damage creatures take.** One number, asked for each hit, and every weapon works with it. **Chosen.**
2. Creatures can only be hurt in the light. Clear, but weapons that aim by themselves would waste most of a run.
3. The light heals or pays. Gentle, but then nobody has to go.

**The twist, id `spotlight`.**

- **State:** `bar` in the 32, `lights` (mark, heading, radius, part of the swing, place now, `counts`), `nextMarks`, `applause`, `lastClapBar`, `hitThisStep`, `outsideSinceBar`.
- **Place of a light:** mark + heading x reach x sin(2 pi x bar / 8). Reach is 6 in the quiet, 12 from the build on. The second light of the drop has the same mark but its heading turned a quarter and its swing half a turn later. While it swings it never moves faster than about 7 units a second, well under any hero's pace. Only the move to a new mark is quicker, and that is shown before.
- **Marks:** on every eighth bar the light glides to the next mark over one bar. The next mark is chosen two bars before: on walkable ground with room 4, 18 to 30 units from the present mark, and of those the one nearest the hero. If the hero is more than 45 units away it is chosen within 24 of the hero instead. So the light can never be lost.
- **Streets:** in every realm a light's heading is the longest open line through its mark, and its swing stops where the street does, so a light never swings into a house.
- **Realms:** in 1 the reach is 0 and the mark itself walks at 1.5 units a second along the street. In 2 the two lights have radius 8, hang 16 units apart along the street and swing across it against each other, so there are always two places to choose from, and the gold one alternates on every second bar. In 3 the heading is the longest open line through the mark (canals up to 12 wide count as open), reach is 24 and a swing takes 16 bars, for the second light of the drop too. In 4 there are three lights of radius 6, 14 units apart in a row, reach 6. In 5 marks change every 4 bars and are called 1 before.
- **Damage:** `damageShare` is 1.6 for an enemy whose centre is inside a light that counts, otherwise 0.7.
- **Applause:** each creature slain inside a light that counts gives 1, a crusher 3, a mini boss 10, but only while the hero is inside a light that counts or within 3 units of its rim. Without that, standing anywhere and waiting was as fast as following the light. Steps need 40, 60 and 80 times the size of the house: 2 in the Parade, 4 in the Arcade, 11.5 in the Yards, 22 on the Rooftops and 19 in the Cellar. A booed hero loses 5 times the same. (40, 60 and 80 alone lasted from 6 to 96 seconds a realm with the bot.) After 8 bars without a clap the 5 are taken, never below 0, once for every further 8 bars. A quarter clap is worth a quarter whatever was slain: it gives no spark, does not count twice on the Rooftops and does not stop the boo. The tally shows whole claps.
- **End of a step:** an encore. All lights flare, and for one bar every creature inside takes the damage of a Blast at half strength.
- **Crowd:** spawn pressure 1.3 while the hero is inside a light, 1 outside. New creatures come from the side on which the light is.
- **Tally:** `34 of 60 applause`. **Hints:** `Fight in the spotlight`, `The light is moving on`, `Two lights: trade between them`. The target is the nearest light if it is more than 12 units away.
- **Arena:** each new mark is 4 units from the boss toward the middle (10 from the Smoke Cat), chosen when it is called, and the light swings 12 from it toward the middle. The boss takes its 60% more only while you stand in a light or within 3 units of one; otherwise it takes 30% less. The hint says `Draw the boss into the light` while the light is not on it, never for the Bandleader. The Card Sharp's false light runs beside it, 11 units off. The Bandleader's mark is 10 from the middle, on the far side from him, with a reach of 3.
- **The next mark** is shown by a dotted ring, drawn over everything, and by its own compass arrow, hollow and dashed, while the ring is up.
- **Scene:** a clear cone from the sky, a bright disc with a facetted rim, a dotted ring at the next mark, claps as small sparks from windows. The town stays lit everywhere at normal brightness.

**Order:** the grey test with one swinging light and second line. Then the Lamplit Parade with its boss, the others in order, and Remy once the Rooftop Club stands.
