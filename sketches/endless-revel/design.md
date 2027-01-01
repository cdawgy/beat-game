# Level 3: The Endless Revel

*Proposed.* All of it was decided by an agent on 2026-12-31 while the owner was away. The world comes from the owner's list of ideas. Shared rules and the way boss phrases are written: `../levels-3-to-8.md`.

## Why

Levels 1 and 2 are journeys. This one stays in one place, and the place changes with every song. It is also the first level in which doing nothing is a skill: the whole horde stops with you, and your weapons do not.

It would have failed if the stop feels like a pause in the fun, if a wall ever shuts someone in without warning, or if the garage at the end sounds like the garage of the Crypt.

## Changed on 2027-01-01: one objective for each realm

The owner played the level and found it too long, and the lantern objective unclear until the last realm. Every realm had the same objective. Where this section and the rest of this file disagree, this section is right.

| Realm | Objective | What you do | What the hush is for |
|---|---|---|---|
| The Lantern Market | Stand in the lantern light until the crown drops | Stop in the right place | The crown comes down |
| The Silver Lawn | Light the whole dance floor before the music stops | Run over every tile | The deadline: an unfinished floor goes dark |
| The Hedge Masque | Catch the guest who moves when the music stops | Watch, then touch the right one | The clue |
| The Endless Table | Bring down three waiters. Their lids lift when the music stops | Fight, close by | The weak moment |
| The Queen's Court | Play back the Queen's tune on her glowing keys | Remember | She plays again |

- **All songs are 8 bars** in the realms. Last call is bars 6 and 7. The false stop of the Queen's Court is on bar 4. Boss songs are unchanged.
- **Gone:** the lantern's second move, the hedge swap in the middle of a song, and the lantern two halls away.
- **Places.** Each objective sits in a hall next to the hero, or the one after, where the fewest of its tiles, guests or keys would stand in rock, water or trees. Blocked tiles are left out.
- **Lantern Market:** circle of 11 units, crowns 1, 1 and 2. The crown counts on the first beat after the hush.
- **Silver Lawn:** tiles of 4.4 units in floors of 3 by 3, 4 by 4 and 5 by 4, one floor for each song. The first hush of the realm spares an unfinished floor.
- **Hedge Masque:** 3, 4 and 5 guests on a ring of 6.5 units. The hero must be within 17 units in the hush to see who moves. The first impostor keeps its sparks until it is caught. After a wrong touch another guest is chosen in the next hush.
- **Endless Table:** health is 0.32 of the realm's mini boss. Damage is 0.1 under the lid and 1, 1.5, then 3 on the first, second and third lifting. The third breaks the lid, so a weak build is never stuck.
- **Queen's Court:** five keys on a ring of 7 units. Notes on beats 2 to 4, 1 to 4, and 1, 2, 3, 3 and a half and 4 of the hush. The calls are the war drums of the Caldera.
- **Swift Boots:** at least three hushes must have passed without the eye catching the hero, counted until the third one even if the objective was finished before it.
- **Tansy's wall** stays open for two songs after her dance, which is the same 16 bars as before.
- **Gems are worth more** (1.9, 3.4, 4.8, 5.2 and 7), because there is less time to gather them and the bosses have not changed.

**Length,** played by a script that never errs and is never slain: 19.9 minutes before, about 11.5 after. The same script with mistakes needs about 13. A realm takes 110 to 160 seconds with its boss, where it took 200 to 260. Measure it with `sketches/checks/revelObjectives.ts`.

## Story

The fae Queen was promised she would live until her party ended, so she has never let it end. Her guests have danced for three hundred years and no longer remember their names. Nobody may leave before the last song, so you have to play it.

## Musical statues

A song lasts 16 bars.

| Bars | Music | Play |
|---|---|---|
| 1 to 8 | The song | Fight and collect as usual. |
| 9 to 12 | The song | The crown lantern lights up over one hall. Go there. |
| 13 to 15 | Last call: the drums thin out, a bell on each bar | Glowing lines on the grass show where the hedges will stand next. Choose your spot. |
| 16 | **The hush.** One held chord, no drums | Stand still. Everything else does too. |

- **In the hush** no creature moves, hurts by touch or calls an attack. Your weapons go on. So the best place to stop is in the thick of the horde, and the worst is just outside the lantern's hall.
- **The Queen's eye** opens over the place in the hush. The first beat is grace. On beats 2, 3 and 4 a hero who is moving takes 8 damage. It is shown as a great pale eye in the sky and a ring round the hero that turns from gold to white.
- **On the first beat of the next song** the hedges sink and rise in their new places, and everything wakes.

**What failing costs.** Moving in the hush costs up to 24 health. Being outside the lantern's hall costs a song, about half a minute, and the horde grows as it does whenever you linger.

**Creatures** obey the hush as well. A charger in the middle of a dash finishes it. Attacks called in bar 15 are dropped, so nothing lands on a hero who has to stand still.

**Heroes.** Vesper drifts, but the eye counts drifting as moving. Floating helps her nowhere else here, since there is little deep water. Orin is at his best: standing still halves his damage and the hush lets him start early. Knocks and slides do not count as moving, only the player's own steering does.

**Maps.** One place, five looks. All five realms take the same outline, start and corridor from the seed, so the owner of a seed knows the grounds by the third realm. The hedges are planned on a grid of halls. Noise shapes the hills, ponds and rim.

## Realms

| | Realm (`id`) | Music | Look and colours | The twist here | Boss (`id`) |
|---|---|---|---|---|---|
| 1 | The Lantern Market (`lanternMarket`) | Funk, 108 to 114 | Striped stalls on moss, paper lanterns on strings, steam from pots. Ground `#24352f`, hill `#3a5a48`, rock `#2a2438`, glow `#ffb347`, second glow `#5fe0b0` | Lantern one hall away. The eye only warns in the first song | The Barker (`stiltFox`) |
| 2 | The Silver Lawn (`silverLawn`) | Disco, 118 to 124 | A lawn of silver tiles under a huge turning ball of facets, spots of light sliding over the ground. Ground `#2b3050`, hill `#4a5488`, rock `#1b1d38`, glow `#e8ecff`, second glow `#ff8ad8` | The lantern moves once more, on bar 13, to a hall next to the first | The Glitter Swan (`glitterSwan`) |
| 3 | The Hedge Masque (`hedgeMasque`) | UK funky, 126 to 130 | Tall clipped hedges, masks hung in the leaves, white gravel. Ground `#1f3a3a`, hill `#2c5c50`, rock `#142628`, glow `#9affc8`, second glow `#c79bff` | Hedges also change on bar 9, called from bar 8 | The Thousand Masks (`thousandMask`) |
| 4 | The Endless Table (`endlessTable`) | Club, 132 to 136 | Giant plates, candles as tall as trees, spilled honey, a cloth for ground. Ground `#4a2f52`, hill `#6d4470`, rock `#2c1b38`, glow `#ffd76a`, second glow `#ff9f6b` | Short songs of 8 bars: lantern on bar 3, last call on 6 and 7, hush on 8 | The Head Cook (`headCook`) |
| 5 | The Queen's Court (`queensCourt`) | New-wave garage, 136 to 140 | Black glass floor, thrones grown from thorn, petals falling upward, a violet moon. Ground `#1c1634`, hill `#372a63`, rock `#120e22`, glow `#b57bff`, second glow `#7de8ff` | Lantern two halls away. On the last beat of bar 8 the track cuts out for one beat: a false stop. The eye stays shut, so keep dancing | The Mad Queen (`madQueen`) |

Terrain shares for all five: deep water 0.03, shallow 0.05, mountain 0.10 before hedges, tallest hill 1.6, one terrace, 90 obstacles.

## Music

Each realm has its own key and mode. All four tracks of a realm share them.

| Realm | Genre | Key and mode | Start, end, boss | Travel tracks | Boss track |
|---|---|---|---|---|---|
| 1 | Funk | E dorian | 108, 114, 116 | Deep funk, synth funk, go-go | P-funk |
| 2 | Disco | A natural | 118, 124, 126 | Philly soul disco, boogie, cosmic disco | Italo disco |
| 3 | UK funky | C harmonic | 126, 130, 131 | Soulful funky, tribal funky, log-bass funky | Dark funky |
| 4 | Club | D phrygian | 132, 136, 138 | Baltimore club, Jersey club, Jersey drill | Philly club |
| 5 | New-wave garage | F natural | 136, 140, 142 | Rhythm and garage, dark swing, Latin garage | Breakstep |

- **Funk:** kick 0, 6, 10, snare 4, 12 with ghost notes on 7, 9, 15. `strumstick` chops, `bassPluck`, `organ`, short `saxophone` riffs, `cowbell` and `conga` for go-go. Synth bass in synth funk and P-funk.
- **Disco:** kick 0, 4, 8, 12, open hat 2, 6, 10, 14, bass in octaves. `violinsShort` and `violinsLong` lead, `piano`, `strumstick`, `tambourine`. Short `trumpets` stabs belong here and stay rare.
- **UK funky:** four kicks, snare 3, 6, 12 and a different fourth hit every two bars. `conga`, `bongo`, `logDrum`, `marimba`, `violinsPluck`. It must never sound like house: the snare leads and the hats stay back.
- **Club:** Jersey kick 0, 4, 8, 11, 14. Baltimore is a heavy break, `kickBreak` and `snareBreak`. `handClap`, chopped `choir`, `ballWhistle`, `glockenspiel`, `siren` only in the Philly boss track.
- **New-wave garage:** the owner's favourite, so it closes the night. What makes it new next to the Crypt: sung `choir` hooks answered by `harp` and `vibraphone` in rhythm and garage (kick 0, 7, 10); almost empty dark swing led by `rimClick` and `sideStick` with one long sub note (kick 0, 11); clave, `conga`, `piano` and `strumstick` in Latin garage. The boss track rides a cut-up break, kick 0, 10 and snare 4, 12 with ghosts, under harpsichord. Swing 0.22 to 0.28.
- The hush plays the tonic chord of the realm on `choir` and `handChimes`, held for one bar.

## Bosses

Five hosts of one party. Each asks for one more dance, and the last one begs.

**The Barker, `stiltFox`.** A fox in a tailcoat on stilts twice his height, with a cane. Tall and thin. 4 notes a bar.
1. *Step right up:* each note, dash 18 x 2.4 to hero. The stilts stamp, so there is a circle 3 at the far end of the line on the last note.
2. *Cane and hat:* even n, circle 4 at hero. Odd n, shot 24 x 0.6 to hero, turned -0.3, 0 and 0.3.

Twist: in his fight a hush comes every 16 bars, and he bows, so he takes double damage in it.

**The Glitter Swan, `glitterSwan`.** A swan of mirror facets the size of a barge, neck like a question mark. 4 notes.
1. *Mirror ball:* starburst 8, turn 0.39, so each burst fills the gaps of the one before.
2. *Follow the spot:* n below last, circle 3.5 at hero. Last, circle 3.5 at hero and four circles 3.5 at 8 units from hero, north, east, south and west.
3. *Glide* (below half): dash 34 x 5 to hero on the last note only, beams 30 x 1.6 turned 1.57 and -1.57 on the others.

Twist: in a hush her mirror spots slide over the floor. A spot (radius 3, six of them) that rests on you burns for 6 unless you stopped between them. They are drawn from bar 13.

**The Thousand Masks, `thousandMask`.** A floating tower of masks that turns to show a new face on each phrase. 5 notes.
1. *Laughing face:* circles 3 at hero, and at two points 7 units from hero at angles n x 1.2 and n x 1.2 + 3.14.
2. *Weeping face:* beams 28 x 2 to hero, turned -0.5 + 0.25n: a fan that closes from one side to the other.
3. *Blank face* (below half): starburst 12, turn 0.26 on even n, circle 9 at boss on the last.

Twist: hedges rise in the arena, two bars of 16 x 3 units, in a new place after every hush. They stop her beams.

**The Head Cook, `headCook`.** An ogre as wide as he is tall with a ladle and a cauldron for a hat. 5 notes.
1. *Stir:* circle 4.5 at 9 units from boss, at angle n x 1.26 from north. Five circles round him in turn, then he is open in the middle.
2. *Serve:* circle 3.5 at hero on every note, following the five club kicks.
3. *Boil over* (below half): last note circle 13 at boss, other notes shot 26 x 0.8 to hero, turned -0.2 and 0.2.

Twist: hush every 8 bars. In it he tastes the soup and heals 2% unless he has been hit in that bar.

**The Mad Queen, `madQueen`.** Four metres of thorn gown with no feet under it, a crown of antlers, long hands that conduct. 6 notes.
1. *Curtsey:* n below last, circle 4 at hero. Last, circle 10 at boss.
2. *Thorn aisle:* beams 40 x 3 to hero, turned 0.45 and -0.45 on even n. On odd n one beam 40 x 3 straight at hero. Standing in the aisle is safe on even notes only.
3. *Petal waltz:* starburst 10, turn 0.31 on every note, and circle 3 at hero on the last.
4. *One more song* (below half): leap 5 at hero on n 0, 2 and 4, starburst 8 on n 1, 3 and 5.

Twist: she calls the hush herself, every 12 bars, with one bar's warning, never on a fixed bar line you can count from the song. At a quarter of her health she calls no more of them. The music does not stop again until she falls, and then it stops for good for one whole bar before the fanfare.

## Creatures

| Role | Lantern Market | Silver Lawn | Hedge Masque | Endless Table | Queen's Court |
|---|---|---|---|---|---|
| Swarmling | Will-o'-Wick | Glitter Moth | Leaf Sprite | Sugar Mouse | Thorn Pixie |
| Footman | Stall Goblin | Silver Dancer | Masked Guest | Gingerbread Guard | Petal Page |
| Charger | Tumbling Drum | Roller Faun | Topiary Boar | Runaway Trolley | Black Unicorn |
| Shooter | Firecracker Imp | Mirror Archer | Dart Poet | Cork Popper | Rose Archer |
| Crusher | Pot-Bellied Juggler | Platform Troll | Hedge Giant | Jelly Colossus | Throne Bearer |

No new type.

## Sounds

| Realm | Shooter | Charger | Crusher | Boss |
|---|---|---|---|---|
| Lantern Market | `strumstick`, `woodblock` | `conga`, `tomHigh` | `bassPluck` with `tomLow` | `saxophone` riff, `vibraslap`, `tomLow` |
| Silver Lawn | `glockenspiel`, `violinsPluck` | `cellosShort`, `handClap` | Synth octave bass, `kickHouse` | `violinsShort`, `handChimes`, `kickHouse` |
| Hedge Masque | `marimba`, `rimClick` | `bongo`, `snareSoft` | `logDrum`, `kickDeep` | `choir`, `ocarina`, `logDrum` |
| Endless Table | `triangle`, `woodblock` | `snareBreak`, `cellosPluck` | `brakeDrum`, `kickBreak` | `tubularBells`, `brakeDrum`, `giantDrum` |
| Queen's Court | `harpsichord`, `vibraphone` | `snareGarage`, `cellosShort` | Sub bass, `organPedal`, `kickGarage` | `choir`, `harpsichord`, `timpani` |

## Breakables

Paper lanterns, champagne towers of glass, plaster masks on posts, cream cakes, black rose bushes.

## Unlocks

| Hero | Weapon and what to do | Relic and what to do |
|---|---|---|
| Tansy | Moonblade: slay the Mad Queen | Swift Boots: finish a realm of the Revel without once moving in a hush |

The feat is `neverCaught`. It is achieved at the moment a realm's quest is finished if at least five hushes have passed in that realm and the eye has struck the hero in none of them.

## Tansy, the Last Dance

The one guest who never stopped, because she feared what she would remember if she did. A slim faceted faun with a copper ponytail, a ragged ribbon dress and bells on her ankles. Opposite of Orin, who wins by standing.

- 90 health, 8% faster, starts with the Moonblade, cannot hover. Id `tansy`.
- **Never Still:** each bar she keeps moving adds 4% damage, up to 32%. Standing still for a whole beat takes it all away.
- The hush costs her that bonus in this level. That is the joke, and a good player learns to stop late and start early.

**Hidden in the Hedge Masque.** The level teaches you to stop when the music does. Keep moving through all four beats of one hush within 20 units of her wall, and take the 24 damage. The cracks then show, and the wall can be broken, until the end of the next song. Then stand with her for two bars as usual. No marker and no hint.

## Not in this level

- Tides, falling ground, beacons to hold
- Any copy of the player, and any realm in full darkness
- A new creature type

## How to build it

Ways to change the place:

1. **Three hedge plans for each realm, worked out before it starts, and swapped in the hush.** Each is a whole map, so a swap costs nothing in play. **Chosen.**
2. Hedges that move one at a time. Alive, but measuring the map every bar costs too much, and nobody can plan.
3. Hedges as obstacles only. Cheap, but creatures would not find the way round.

**The twist, id `musicalStatues`.**

- **State:** `bar` in the song, `plan` 0 to 2, `nextPlan`, `lanternHall` or null, `crowns`, `eyeStrikes`, `hushes`, `movedBeats`, `danceUntilBar`.
- **Halls:** the map is cut into squares of 44 units with one corner at (0, 0). Between two halls a hedge can stand: 44 long, 3 thick, `mountain` cells, with an arch 10 wide in its middle that is always left open. A plan says for each hedge line whether it stands. Each plan lets about 55% stand. Arches keep every hall reachable, so no plan can trap anyone. No hedge stands within 16 units of the start, the corridor mouth or a shrine.
- **Swap:** on the first beat of bar 1, `ground` returns the map of `nextPlan`. Anyone inside a new hedge is put on the nearest free ground. Pickups there move the same way. `nextPlan` is drawn on bar 12 and is never the current one. In realm 3 there is a second swap on bar 9, drawn on bar 7.
- **Lantern:** on bar 9 choose a hall whose centre is walkable ground and whose way from the hero, counted in halls through arches, is exactly 1 (realms 1 to 4) or 2 (realm 5). If there is none, take the nearest other hall. It hangs over the hall and is the compass target.
- **Crown:** on the first beat of the hush, if the hero is inside the lantern's hall (within 21 units of its centre on both axes), `crowns` goes up. Two crowns finish a step, three steps finish the quest. In realm 1 the first step needs one. At the Endless Table every step needs three, because its songs are half as long.
- **Hush:** enemy pace is 0, touch damage is 0, no new calls and no spawning. Damage dealt by weapons is normal. The hero counts as moving on a beat if the steering input is above 0.2 at that beat. Each counted beat from 2 to 4 costs 8 health, which armour and cloak can lessen.
- **Tally:** `1 of 2 crowns`. **Hints:** `Dance`, `Find the crown lantern`, `Choose where to stop`, `Do not move`.
- **Crowd:** spawn pressure 1.1 in bars 1 to 12, 0.7 in last call, 0 in the hush.
- **Boss:** no hedges or lantern unless the boss says so. The hush comes on bar 16 of each 16, except where the boss changes it. The boss stands still in it too and does not call in the bar before.
- **Scene:** lines of light where hedges will rise, hedges that sink and grow within one beat, a crown lantern with a beam, the eye, a ring at the hero's feet. Reduced motion: hedges fade.

**Order:** the grey test with funk and one swap, to learn whether stopping is fun. Then the Lantern Market with its boss, the other four in order, and Tansy once the Hedge Masque stands.
