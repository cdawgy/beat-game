# Level 7: The Stone Carnival

*Proposed.* All of it was decided by an agent on 2026-12-31 while the owner was away. Shared rules and the way boss phrases are written: `../levels-3-to-8.md`.

## Why

For six levels you were alone. Now you have a tail. Where you walk becomes a shape, and the shape is the weapon. No other level makes you look at the line behind you.

It would have failed if the line feels like a chain that slows you, if a ring is hard to close on purpose, or if losing dancers feels like losing people. They only turn back to stone and can be woken again.

## Story

The Silent King could not dance, so he turned the carnival to stone on its brightest night. Every dancer still stands where the music stopped. Touch one and it remembers the step.

## Close the ring

Wake stone dancers and they fall in behind you, hand in hand.

| Bars of 32 | Music | Play |
|---|---|---|
| 1 to 8 | Quiet: one drum, one tune | Statues glow. Gather your line. |
| 9 to 16 | Build | The line strikes what it brushes, once a beat. Wind it round the horde. |
| 17 to 32 | Drop | The line strikes twice a beat, and rings hit half as hard again. |

- **The line** follows like a rope, in the footprints of the one before. The first dancer keeps 2.2 units behind you, each other one 2.2 behind the last. At most 18. A woken dancer takes the front.
- **A loop round a silent stone with too few dancers does not close.** The hint says how many more.
- **A ring:** cross your own line, and everything inside the loop or within 6 units of its line is struck at once. The loop flashes gold, a wave runs outward from the line and the dancers in it spin. A bigger ring strikes harder.
- **The task:** three silenced stones stand on the map. Close a ring round one and it sings again. They get thicker: a stone needs a ring of 7, then 10, then 13 dancers. The dancers of that ring stay and dance round the singing stone, so the next stone needs a new line.
- **The line can be cut.** A called attack turns only dancers who stand in its mark when it is called and still when it lands. In all realms but the first it turns that one and all behind it to stone, where they stand. Wake them again by touching them. Mere contact with creatures does not cut it.

**What failing costs.** Your line, and the time to gather it again. Never health.

**Creatures** still only hunt you. They walk through the dancers and get hit for it.

**Heroes.** Vesper may float over deep water but her dancers will not: the line waits at the shore, and past 12 units it is cut there. Orin is slow, so his loops are neat. Remy tempts attacks near him and pays with his line. Oda may leave gems lying inside a coming ring.

**Maps.** Streets and squares in a mountain town. The singing stones stand in open places with 9 units free all round. Statues are placed in groups along the streets. Noise shapes the hills, walls and water.

## Realms

| | Realm (`id`) | Music | Look and colours | The twist here | Boss (`id`) |
|---|---|---|---|---|---|
| 1 | The High Pastures (`highPastures`) | Cumbia, 104 to 110 | Grass steps on a mountain, woven flags, llamas of stone, thin clouds. Ground `#33502f`, hill `#5a7a3e`, rock `#3a3548`, glow `#ffb84d`, second glow `#7df0d0` | Many statues. The first ring needs only 5 dancers. An attack cuts only the one it hits | The Stone Condor (`stoneCondor`) |
| 2 | The Cobble Market (`cobbleMarket`) | Reggaeton, 110 to 116 | Steep lanes, awnings, fruit in heaps, painted doors. Ground `#4f4258`, hill `#6e5b74`, rock `#2b2438`, glow `#ff8f5a`, second glow `#6fd8ff` | Lanes are narrow: a loop must go round a house. Rings closed round a house count | The Toll Bull (`tollBull`) |
| 3 | The Feather Avenue (`featherAvenue`) | Samba, 128 to 134 | A wide road between stands, broken floats, plumes as tall as trees. Ground `#28406a`, hill `#3f5f94`, rock `#1a2444`, glow `#4affc4`, second glow `#ffd84a` | Statues stand in troupes of four and wake together | The Silent Float (`silentFloat`) |
| 4 | The Stacked Houses (`stackedHouses`) | Baile funk, 140 to 146 | Bright boxes piled up a hillside, stairs, cables, speaker walls. Ground `#443a66`, hill `#61548c`, rock `#231d3c`, glow `#c6ff4a`, second glow `#ff7ad8` | Woken dancers are wild: the line strikes twice as hard, but turns to stone by itself after 24 bars without a ring | The Obsidian Jaguar (`obsidianJaguar`) |
| 5 | The Sunstone Plaza (`sunstonePlaza`) | Salsa, 164 to 170 | A square of gold slabs round a great calendar stone, stepped towers, a sky about to turn. Ground `#5c4a34`, hill `#80673f`, rock `#33283a`, glow `#ffd23c`, second glow `#58e0ff` | The King's stare: every 8 bars a line 60 x 4 is called across the hero and turns every dancer it lands on to stone. It does not hurt you | The Silent King (`silentKing`) |

| Terrain | Deep | Shallow | Mountain | Hill | Terraces | Obstacles |
|---|---|---|---|---|---|---|
| High Pastures | 0.03 | 0.05 | 0.08 | 4.5 | 5 | 70 |
| Cobble Market | 0.02 | 0.03 | 0.20 | 2.6 | 3 | 60 |
| Feather Avenue | 0.02 | 0.03 | 0.10 | 1.0 | 1 | 70 |
| Stacked Houses | 0.02 | 0.03 | 0.19 | 5.0 | 5 | 60 |
| Sunstone Plaza | 0.03 | 0.04 | 0.12 | 2.0 | 2 | 60 |

## Music

| Realm | Genre | Key and mode | Start, end, boss | Travel tracks | Boss track |
|---|---|---|---|---|---|
| 1 | Cumbia | D natural | 104, 110, 112 | Coast cumbia, chicha, cumbia sonidera | Cumbia villera |
| 2 | Reggaeton | F# phrygian | 110, 116, 120 | Old-school perreo, romantic reggaeton, neoperreo | Dominican dembow |
| 3 | Samba | C dorian | 128, 134, 138 | Samba de roda, pagode, samba-enredo | Batucada |
| 4 | Baile funk | E phrygian | 140, 146, 150 | Funk melody, tamborzao, mandelao | Funk 150 |
| 5 | Salsa | A harmonic | 164, 170, 174 | Son montuno, mambo, salsa dura | Timba |

- Salsa is counted at twice its felt tempo.
- **Cumbia:** kick 0, 8, `cabasa` on 0, 4, 6, 8, 12, 14, `conga` 4, 12 and 14, `recorder` and `ocarina` for the reed flutes, `strumstick` with echo in chicha, `organ` in sonidera.
- **Reggaeton:** kick 0, 4, 8, 12, snare 3, 6, 11, 14, always. `strumstick`, `harp`, `marimba`, synth sub. Dembow is the same rhythm at its barest, with chopped `choir`. The one exception: old-school perreo leaves the kick out of the last bar of every eight in its drop.
- **Samba:** low drum `tomLow` strong on 4 and 12, soft on 0 and 8, `tambourine` on sixteenths, `cowbell` 0, 3, 6, 8, 11, 14, `fieldSnare`, `ballWhistle` to call the breaks. Batucada is drums alone but for one `choir` line.
- **Baile funk:** 0, 3, 6, 10, 12 on `kickHard` and `conga`, `handClap`, chopped `choir`, one short `trumpetsShort` hook. Mandelao is nearly only bass and voice.
- **Salsa:** clave on 0, 3, 6, 10, 12, `bassPluck` on 6 and 12, `piano` in octaves, `conga`, `bongo`, `cowbell`. Brass belongs in the boss track: `trumpets` and `trombonesShort`. Timba plays the rumba clave, on 0, 3, 7, 10 and 12.

## Bosses

Four things that kept the city still, and their master.

**The Stone Condor, `stoneCondor`.** A bird cut from one cliff, wings like doors. 4 notes. Health 1,800.
1. *Wingbeat:* beams 26 x 4 to hero, turned -0.5 on even n and 0.5 on odd n. The way straight ahead is open.
2. *Drop:* leap 5 at hero on the last note, circle 3 at hero on the others.

**The Toll Bull, `tollBull`.** An iron bull with a gate for a chest and coins for eyes. 4 notes.
1. *Pay:* dash 32 x 4 to hero on n 0 and 2, circle 6 at boss on n 1 and 3.
2. *Change:* starburst 8, turn 0.2 on each note: slow spokes you can walk with.

**The Silent Float, `silentFloat`.** A carnival wagon with a giant head whose mouth is nailed shut. Long and low. 5 notes. Guards: 3 footmen.
1. *Procession:* two rows of three circles 3.2, 5 units apart, on both sides of a lane 8 wide that leads from boss to hero. Each note moves both rows 5 units nearer. Stay in the lane.
2. *Streamers:* five shots 32 x 0.8 to hero, turned -0.6 to 0.6, turned a further 0.15 on odd n.
3. *Runaway* (below half): dash 38 x 7 to hero on the last note, circles 3 at hero on the rest.

**The Obsidian Jaguar, `obsidianJaguar`.** Black glass with gold cracks, always low to the ground. 5 notes.
1. *Pounce:* leap 4 at hero on n 0, 1 and 3 (the rhythm of the genre), circle 7 at boss on the last.
2. *Claws:* three beams 24 x 1.6 to hero, turned -0.2, 0 and 0.2 on even n. On odd n the same turned by 1.57 through hero.
3. *Night glass* (below half): starburst 14, turn 0.22.

**The Silent King, `silentKing`.** A stone giant on a stone throne with the calendar on his back and both hands over his ears. 6 notes. Health 36,000.
1. *Stare:* beam 42 x 3.4 to hero on n 0, then turned 0.3n: it sweeps away from you to one side. Next time to the other.
2. *Calendar:* eight circles 4 on a ring round boss of radius 8 on even n and 15 on odd n.
3. *Be still:* circle 4 at hero on each note, last note circle 13 at boss.
4. *He stands up* (below half; he rises from his throne, which stays behind with the calendar): dash 24 x 6 to hero on n 0 and 3, leap 6 at hero on n 5, starburst 10 on the rest.

**How bosses use the twist.** Ten statues stand in the arena, and one new one comes every 3 bars up to that number. A ring closed round the boss takes 5% of its full health and stops it for one bar, at most once in 8 bars. The boss's attacks cut the line as any do. The King turns the whole line to stone once at half health, called two bars before. From then on he is on his feet, with his hands off his ears.

## Creatures

| Role | High Pastures | Cobble Market | Feather Avenue | Stacked Houses | Sunstone Plaza |
|---|---|---|---|---|---|
| Swarmling | Pebble Chick | Fruit Thief | Dust Plume | Cable Bat | Sun Scarab |
| Footman | Flag Warden | Hush Guard | Grey Drummer | Roof Lookout | Temple Mute |
| Charger | Stone Llama | Handcart | Broken Float Wheel | Moto Goat | Gold Peccary |
| Shooter | Sling Shepherd | Orange Thrower | Quill Dancer | Kite Cutter | Blowpipe Priest |
| Crusher | Boulder Alpaca | Awning Ogre | Plaster Giant | Speaker Wall | Calendar Golem |

No new type.

## Sounds

| Realm | Shooter | Charger | Crusher | Boss |
|---|---|---|---|---|
| High Pastures | `ocarina`, `woodblock` | `bongo`, `cabasa` | `frameDrum`, `tomLow` | `recorder`, `cymbalScrape`, `giantDrum` |
| Cobble Market | `strumstick`, `sideStick` | `brakeDrum`, `snarePop` | Sub bass, `kickDeep` | `anvil`, `tubularBells`, `kickHard` |
| Feather Avenue | `ballWhistle` short, `tambourine` | `fieldSnare`, `tomHigh` | `tomLow`, `giantDrum` | `choir` hummed, `fieldSnare`, `giantDrum` |
| Stacked Houses | `glockenspiel`, `handClap` | `conga`, `snareDub` | Sub bass, `kickHard` | `didgeridoo`, `vibraslap`, `kickHard` |
| Sunstone Plaza | `danTranh`, `bongo` | `timpani`, `conga` | `gong`, `giantDrum` | `trombonesShort`, `gong`, `warDrum` |

## Breakables

Woven baskets, fruit crates, feather drums, painted pots, small sunstones.

## Unlocks

| Hero | Weapon and what to do | Relic and what to do |
|---|---|---|
| Ixa | Raven Flock: slay the Silent King | Hunter's Eye: slay 8 creatures with one ring |

The feat is `grandRing`. It is achieved when one ring, on the beat it strikes, kills 8 or more creatures.

## Ixa, the Hawk of the Heights

She hunted the King's messengers until he caught her in mid-leap. Lean, quick, in a cape of copper feathers with a bird's mask pushed up on her brow. Opposite of Oda: she goes to meet it, and strikes first.

- 85 health, 12% faster, starts with the Raven Flock, cannot hover. Id `ixa`.
- **Opening Note:** the first hit on an enemy that is still unhurt does double damage.

**Hidden in the Feather Avenue.** The level teaches you to keep your line whole. Lead 10 or more dancers and have the whole line turned to stone by one attack, from the first dancer on, within 25 units of her wall. All that silence at once cracks the rock: the wall shows its cracks and can be broken for 16 bars. No marker and no hint.

## Changed while building

- **Footprints, not a straight pull.** A dancer pulled straight toward the one before cuts every corner: in a circle of radius R, dancer k settles near the square root of R² - 4.84k, so the tail falls into the middle and no ring ever closes round a stone. In footprints, 7, 10 and 13 dancers reach round the three stones as this design meant.
- **Sung stones keep their ring, and statues come every third bar, not every bar.** With one line for all three steps a bot finished a realm in 50 s. With the two changes below a bot takes 2 to 3 minutes, weak or strong.
- **The stone's size sets how far you walk, its number sets who must be there.** The counts are a rule of their own, shown as diamonds round the stone.
- **The Condor has 1,800 health and the King 36,000** (1,100 and 24,000 before): both fell to the bot in under 30 s.
- **A ring round the boss** also takes back the blows it has called, and nothing calls for that bar.

- **After the review:** a ring reaches 6 units beyond its loop (before, it caught almost nothing); a short loop round a stone stays open; a dancer is caught only if it was in the mark at the call too (before, the tail could not get away); and the feat asks 12 kills, not 20: a bot that hunts for it got 10 to 16 in its best runs.

## Not in this level

- A recording of the player's path. Dancers follow like a rope and cut corners. The Valley of Echoes owns the recording.
- Dancers who can die

## How to build it

Ways to make the line:

1. **A rope: each dancer walks toward the one before when it is more than 2.2 away.** A few lines of rules, never gets stuck far behind, and loops keep their shape. **Chosen.**
2. Each dancer walks exactly where you walked. Tidy, but too close to level 11 and awkward at walls.
3. Dancers steer by themselves. Lively, but then a ring closes by luck.

**The twist, id `ringDance`.**

- **State:** `bar` in the 32, `line` (dancers: place, facing, look), `statues` (place, group, bar it turned), `stones` (landmark, size, `isSinging`), `lastRingBar`, `barsWithoutRing`, `wholeLineLostAt`.
- **Statues:** keep 8 within 20 to 50 units of the hero, on walkable ground with room 1.5, never within 12 of each other's group. A new one comes on the bar line of every third bar when fewer are left (a troupe of four every twelfth), out of view if it can. The hero wakes one within 2.2 units on the next beat. In the quiet from 4 units.
- **Following:** in each update a dancer further than 2.2 from the one before walks the footprints of the one before until it is 2.2 behind, at most 1.6 times the hero's pace, and is kept on land. Shallow water does not slow the line. If any gap grows past 12, the line is cut there.
- **Strike:** in build and drop, on each beat (on each half beat in the drop) every dancer deals 4 + 2 x the realm's place (1 to 5) to each creature within 1.5 units. In the quiet it does not strike.
- **Closing a ring:** tested in every update. The hero is within 2.4 units of dancer number k, k is 5 or more, the loop holds at least 10 square units, and no ring was closed in the last 2 bars. The loop is the hero and dancers 1 to k as a polygon. A loop that holds a silent stone needing more than k dancers does not close (the hint says how many more). It strikes on the next beat, whatever has happened since: damage 30 + 8k to each creature whose centre is inside the loop or within 6 units of it, x 1.5 in the drop, x 2 for a mini boss.
- **Singing stones:** three landmarks. A stone needs a ring of at least its number of dancers. The stones have radius 1.2, 2.2 and 3.2 for steps 1, 2 and 3, and the smallest loops are about 7, 10 and 13 dancers. In realm 1 the first has radius 0.6 and needs 5. Any unfinished stone can be taken next, and it takes the size of the step. A stone whose centre is inside a ring that strikes begins to sing, and the step is done.
- **Cutting:** a dancer is hit by a called attack only if it stood inside the shape when it was called and still does when it lands. The one nearest the front and all behind it become statues where they stand, and can be woken after 2 beats. A dancer is not hit in the 2 beats after waking.
- **Crowd:** spawn pressure 1.1, or 1.25 in the drop. Attacks aim at the hero only.
- **Tally:** `Stone 2 of 3: 4 more dancers`, then `Stone 2 of 3: close the ring`. **Hints:** the word of the phase first, `Quiet`, `Strike` or `Drop`, then what to do: `Quiet: wake the dancers`, `Strike: 2 more dancers for this stone`, `Drop: lead them round the stone`, `Strike: close the ring`. Targets: the nearest group of statues while the line is too short, else the nearest silent stone.
- **Boss:** as written above. The boss counts as inside if its centre is; only then does the ring take 5% and stop it. When the boss falls the line lets go, the ribbon goes and the dancers dance where they are.
- **Scene:** dancers in five looks, faceted, bright costumes over stone grey, a ribbon of light from hand to hand so the line can always be read. When the hero comes within 5 units of a dancer that would close a ring, that dancer lights up. The loop fills with gold for one beat.

**Order:** the grey test with cumbia, one stone and boxes for dancers, to learn whether rings close when people mean them to. Then the High Pastures with its boss, the others in order, and Ixa once the Feather Avenue stands.
