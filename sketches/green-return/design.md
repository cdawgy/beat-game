# Level 6: The Green Return

*Proposed.* All of it was decided by an agent on 2026-12-31 while the owner was away. Shared rules and the way boss phrases are written: `../levels-3-to-8.md`.

## Why

In every other level it does not matter where a creature dies. Here it is the only thing that matters. You paint the land with the horde, and the map at the end shows how you played.

It would have failed if you cannot tell green from ash at a glance, if the ash comes back faster than one person can answer, or if the best way to play is to stand still.

## Story

A hunger under the ground drank the colour out of the land, and what it drank walks about as ash. Cut one down and it gives back what it took. Oda has kept one seed of everything.

## Bring it back

The land is ash. What you slay turns the ground round it green.

| Bars of 32 | Music | Play |
|---|---|---|
| 1 to 8 | Quiet | The land rests. Nothing creeps. Choose where to work and lead the horde there. |
| 9 to 16 | Build | **The ash creeps.** On each bar line the edges of the green turn grey again. Defend the edge. |
| 17 to 32 | Drop | **The bloom.** Every kill turns half as much ground again. Push out. |

- **On open ground** what you slay turns the ground round it green at once: swarmlings and footmen 5 units round them, shooters, chargers and Drifters 6, crushers 8, mini bosses 12. This never paints a dead field.
- **In a dead field** each creature slain, however far off, sends a leaf to the nearest ash patch of that field that is within 13 units of you (8 in the long fields of the Baobab Road). So you walk the field to finish it: from one place you can only green what is round you, and that is never enough. The patch goes from ash to green in steps, and the grass comes with the last one. It takes N leaves (the number per realm is in "How to build it"). A swarmling or footman is one leaf, a shooter or charger 1.2, a crusher 1.6, a mini boss 2.4, and a kill in the drop counts half as much again. If there is no ash near you, only the burst shows and the hint says to move to the ash.
- A kill also saves the crackling patches within its reach (the distances of open ground).
- **On a boss floor** kills turn the ground round them, as on open ground.
- **On green you are 15% faster and creatures are 20% slower. On ash you are 10% slower.** So green is where you flee to and ash is where you work.
- **Fields:** three rings of old stones mark dead fields. A field that is 70% green on a bar line blooms: it is full of flowers and can never turn back.

**What failing costs.** Ground. A field left alone at half green loses about a tenth on each bar of creep. You never lose health to the ash.

**Creatures** come out of ash, never out of green, while there is any ash within 52 units (or anywhere on a boss floor). As the green grows they come from further off, so a wide green is a rest you have earned.

**Heroes.** Vesper floats over ponds, and kills over water make lily pads, so nobody gains by staying over it. Orin is slow, and green helps him most. Remy wants attacks near him and will find them at the edge. Osric's spirits kill far away and paint patches he did not choose.

**Maps.** Wide plains, few walls, winding water. Fields are planned, far apart. Noise shapes the rest. Everything starts as ash except 14 units round the start.

## Realms

| | Realm (`id`) | Music | Look and colours | The twist here | Boss (`id`) |
|---|---|---|---|---|---|
| 1 | The Ash Flats (`ashFlats`) | Amapiano, 110 to 114 | Pale dust, half-buried pots, stars down to the ground. Ash `#5a5668`, green `#3fae6a`, hill `#716c80`, rock `#2f2b3c`, glow `#ffcf7a`, second glow `#8ff0b0` | As above, but the ash creeps only in bars 13 to 16 | The Dust Elephant (`dustElephant`) |
| 2 | The Baobab Road (`baobabRoad`) | Afrobeat, 116 to 122 | Giant swollen trees with doors, painted stones, fireflies. Ash `#665a58`, green `#5cb84a`, hill `#7d6c62`, rock `#3a2c30`, glow `#ffa94d`, second glow `#d8ff7a` | Fields are long: 14 wide and 60 long, beside the road. They bloom from one end to the other in three parts | The Hornbill Judge (`hornbillJudge`) |
| 3 | The Termite City (`termiteCity`) | Gqom, 124 to 128 | Towers of clay with lit windows, narrow lanes, blue dust. Ash `#4a4a63`, green `#2fb894`, hill `#5f5c7c`, rock `#26233a`, glow `#7adfff`, second glow `#c0a0ff` | The ash also creeps in the first 4 bars of the drop | The Termite Mother (`termiteMother`) |
| 4 | The River of Reeds (`reedRiver`) | Soukous, 134 to 138 | Slow gold water, reeds, tied boats, herons. Ash `#5b6068`, green `#6cc45a`, hill `#737a7c`, rock `#2b3440`, glow `#ffe07a`, second glow `#5fe8d8` | Half of each field is shallow water. Kills there grow lily pads, on which you do not wade | The Locust King (`locustKing`) |
| 5 | The Hollow Tree (`hollowTree`) | Kuduro, 140 to 146 | Inside and round a dead tree as wide as a town, roots like walls, embers in the cracks. Ash `#3f3a4c`, green `#48d07a`, hill `#564f66`, rock `#1d1928`, glow `#ff9a3c`, second glow `#a8ffb8` | The ash creeps in every bar except 17 to 24. Each field that blooms slows it by a third | The Withered One (`witheredOne`) |

| Terrain | Deep | Shallow | Mountain | Hill | Terraces | Obstacles |
|---|---|---|---|---|---|---|
| Ash Flats | 0.02 | 0.03 | 0.05 | 1.6 | 1 | 90 |
| Baobab Road | 0.03 | 0.05 | 0.07 | 2.4 | 2 | 110 |
| Termite City | 0.02 | 0.03 | 0.18 | 2.0 | 2 | 80 |
| River of Reeds | 0.08 | 0.22 | 0.05 | 1.4 | 1 | 90 |
| Hollow Tree | 0.04 | 0.05 | 0.15 | 3.0 | 2 | 70 |

## Music

| Realm | Genre | Key and mode | Start, end, boss | Travel tracks | Boss track |
|---|---|---|---|---|---|
| 1 | Amapiano | A natural | 110, 114, 116 | Private school, Afropiano, sgija | Quantum sound |
| 2 | Afrobeat | E dorian | 116, 122, 124 | Highlife, Afro-funk, Lagos afrobeat | Marathon afrobeat |
| 3 | Gqom | F phrygian | 124, 128, 130 | Core tribe, uThayela, sgubhu | Taxi kick |
| 4 | Soukous | G dorian | 134, 138, 142 | Congolese rumba, sebene, kwassa kwassa | Ndombolo |
| 5 | Kuduro | D harmonic | 140, 146, 150 | Classic kuduro, batida, tarraxinha | Progressive kuduro |

- The green is heard. Each bloomed field adds one part to the travel track for the rest of the realm: first `shaker`, then a second `marimba`, then `choir`. A small touch and the first to cut if it costs too much.
- **Amapiano:** the `logDrum` is the bass and the tune, on 3, 6, 10, 11 and 14, never the same two bars in a row. `shaker` on sixteenths, `piano` in soft wide chords, `recorder`.
- **Afrobeat:** kick 0, 7, 10, snare 4 and 14, `cabasa`, two `strumstick` parts that lock, `organ`, `saxophone`. `trumpetsShort` answers in the boss track only.
- **Gqom:** no steady four kicks except in sgubhu: kick 0, 3, 8, 11, 14, dark `choir` on one chord, `giantDrum`, `whipCrack`. Core tribe has triplets, so its groove uses steps 0, 3, 6 of each half bar.
- **Soukous:** two `strumstick` guitars high and fast, `bassPluck` that hops, `sideStick` on 0, 3, 6, 10, 12. Rumba is easy, the sebene is where it flies: it is the drop.
- **Kuduro:** kick 0, 4, 8, 12, snare 3, 6, 11, 14, `conga`, `vibraslap`, synth lead close to a whistle, `marimba`. Tarraxinha is felt at half speed.

## Bosses

Each has eaten one kind of thing. The last has eaten all of them.

**The Dust Elephant, `dustElephant`.** Bones of an elephant with dust for flesh, tusks like gates. 3 notes.
1. *Stamp:* circle 5 at hero on every note. The last also circle 9 at boss.
2. *Rush:* dash 30 x 5 to hero on the last note, shots 20 x 1 turned -0.4 and 0.4 on the others.

**The Hornbill Judge, `hornbillJudge`.** A bird tall as a house in a black gown of feathers, with a beak like an axe. 4 notes.
1. *Verdict:* beam 32 x 3 to hero. Each later note repeats every earlier beam from the same place, so the space gets narrower.
2. *Feathers:* starburst 9, turn 0.35.
3. *Peck* (below half): leap 3.5 at hero on every note.

**The Termite Mother, `termiteMother`.** A pale queen as long as a barge carried by six workers. 5 notes. Guards: 3 footmen.
1. *Broken kick:* circles 3.5 at hero and at the point the same distance on the other side of the boss.
2. *Tunnels:* beams 40 x 2.4 through hero, not from the boss: along north-south on even n, along east-west on odd n.
3. *Brood* (below half): circle 10 at boss on the last note, and one pack of swarmlings comes.

**The Locust King, `locustKing`.** Thousands of locusts in the shape of a man on a throne of reeds. 5 notes.
1. *Swarm line:* seven circles 2.4, 5 units apart, in a line across the way to the boss. The line starts 14 units beyond the hero and steps 5 units nearer to the boss on each note.
2. *Scatter:* six circles 2.6 at random within 11 units of hero.
3. *Bow* (below half): five shots 34 x 0.8 to hero, turned -0.4 to 0.4.

**The Withered One, `witheredOne`.** A dead tree that walks on its roots, a hole where the heart was, faces in the bark of the four before it. 6 notes.
1. *Roots:* beams 38 x 2.6 from boss at angles k x 1.05 for k 0 to 5, turned by 0.17n: six spokes that turn.
2. *Drink:* circle 4 at hero on n below last. On the last note a ring: ten circles 3.5 at 12 units from boss. Safe are the inside and the far outside.
3. *Falling branches:* circle 5 at hero and at two points 9 units away.
4. *Hunger* (below half): dash 26 x 6 to hero on n 0 and 3, starburst 12, turn 0.26, on the rest.

**How bosses use the twist.** The arena starts as ash, 60 patches or so. Damage to the boss is 60% on a fully dead floor and 130% on a fully green one, in a straight line between. Swarmlings and footmen come all the time to be spent on it. Every boss circle that lands turns its own ground back to ash. There is no creep. The Withered One turns the whole floor to ash once, at half health, called two bars before. When he falls the green runs from him over all the land you can see.

## Creatures

| Role | Ash Flats | Baobab Road | Termite City | River of Reeds | Hollow Tree |
|---|---|---|---|---|---|
| Swarmling | Dust Hopper | Ash Weaver Bird | Ash Termite | Grey Frog | Ember Beetle |
| Footman | Clay Walker | Bark Mask | Mound Soldier | Reed Man | Husk |
| Charger | Bone Antelope | Grey Warthog | Armoured Pangolin | Dry Crocodile | Burnt Rhino |
| Shooter | Spitting Cobra | Slingshot Monkey | Needle Thrower | Heron Archer | Seed Spitter |
| Crusher | Tortoise Skull | Baobab Stump | Clay Colossus | Hungry Hippo | Root Giant |

No new type.

## Sounds

| Realm | Shooter | Charger | Crusher | Boss |
|---|---|---|---|---|
| Ash Flats | `marimba`, `shakerSlap` | `conga`, `tomHigh` | `logDrum`, `kickDeep` | `logDrum`, `hornsShort` once, `giantDrum` |
| Baobab Road | `strumstick`, `woodblock` | `darbuka`, `cellosPluck` | `frameDrum`, `tomLow` | `saxophone`, `woodblock`, `warDrum` |
| Termite City | `fingerCymbal`, `rimClick` | `snareDub`, `brakeDrum` | `giantDrum`, sub bass | `choir`, `whipCrack`, `giantDrum` |
| River of Reeds | `recorder`, `cabasa` | `bongo`, `snareSoft` | `didgeridoo`, `tomLow` | `shaker` roll, `ocarina`, `timpani` |
| Hollow Tree | `danTranh`, `vibraslap` | `tomHigh`, `snarePop` | `didgeridoo`, `kickHard` | `choir`, `didgeridoo`, `warDrum`, `cymbalScrape` |

## Breakables

Clay pots, dry gourds, termite towers, reed baskets, glowing seed pods.

## Unlocks

| Hero | Weapon and what to do | Relic and what to do |
|---|---|---|
| Oda | Grasping Roots: slay the Withered One | Troll Blood: bring one field to bloom after the ash has reached for it, without losing any of it |

The feat is `nothingWithered`. It is achieved when a field blooms and, since its first patch turned green, at least one patch of that field has crackled and none has gone back to ash.

## Oda, the Seed Keeper

She walked ahead of the hunger for forty years and picked up one seed of everything it was about to eat. Broad, calm, in a cloak of dry leaves that grows green when she fights, a basket on her back. Opposite of Remy: she waits, and lets things come to her.

- 125 health, 5% slower, starts with the Grasping Roots, cannot hover. Id `oda`.
- **Ripening:** a gem that lies for 4 bars before she picks it up is worth half as much again.

**Hidden in the Termite City.** The level teaches you never to let the green die. Turn at least 6 patches green within 12 units of her wall (all of them, where there are fewer), then let the ash take every one of them back while you stand within 24 units. Dead ground there is thin: the cracks show, and the wall can be broken for the next 12 bars. (At first it closed again as soon as a patch near it was green, but every kill on the way to the wall did that.) No marker and no hint.

## Not in this level

- Fire that hurts. The embers are only light.
- Building or planting by hand

## How to build it

Ways to colour the land:

1. **A coarse sheet of patches over the map, 6 units wide each, that only the twist knows.** The map's own ground never changes, so walking and chasing are untouched. **Chosen.**
2. Real change of each ground cell. Finer, but thousands of cells and new maps on every kill.
3. Only fields count, and the rest is scenery. Cheaper, but then the pace of the ground means nothing between fields.

**The twist, id `regrowth`.**

- **State:** `bar` in the 32, `patches` (one byte each: ash, green, bloomed), `fields` (centre, shape, its patches, `isBloomed`, `hasWithered`), `greenShare`.
- **Turning green:** as in "Bring it back". In the drop the reach is x 1.5, and so is what a leaf heals. Wall and deep water patches are never counted. Leaves to a patch, N: Ash Flats 6, Baobab Road 12, Termite City 28, River of Reeds 30, Hollow Tree 32.
- **Creep:** on each bar line of a creeping phase, every green patch with at least one ash neighbour (of four) turns to ash with a chance of 1 in 4, drawn from the seeded random numbers of the run. Bloomed patches never turn and do not count as ash. In realm 5 the chance is 1 in 9 with no field bloomed, then a third less for each one. (At 1 in 6 a hero who kills slowly could stall there for good.)
- **Creep is seen first:** patches that will turn are chosen one bar before and crackle white at the edge. A kill on one saves it.
- **Fields:** 3 landmarks. A field is every patch within 18 units, about 28 of them, so a step takes 20. In realm 2 it is a strip of 14 x 60 in three parts, and each part blooms by itself. All three make the step.
- **Bloom** is tested on each bar line: 70% green. It finishes the step, fills the field, drops one potion and pushes creatures out by 10 units. Fields may be done in any order.
- **Pace:** hero 1.15 on green, 0.9 on ash, 1 on wild ground at the start. On lily pads the slowing of shallow water is undone. Enemies 0.8 on green, 1 elsewhere. Flying things are not touched.
- **Crowd:** new creatures appear only on ash, at the usual distance. If the usual place is green, try the nearest unfinished field's side. Spawn pressure 1.15 within 25 units of an unfinished field, else 1.
- **Tally:** `Field 2 of 3: 45% green`. **Hints:** `Fight on the dead field`, `The ash is creeping back`, `The bloom: push out`. Targets: unfinished fields, nearest first.
- **Scene:** ash tiles are flat and grey, green ones carry small faceted grass and flowers that pop up within a beat, so shape as well as colour tells them apart. Field stones glow by share.

**Order:** the grey test with one field and amapiano, to tune creep against killing speed. Then the Ash Flats with its boss, the others in order, and Oda once the Termite City stands.
