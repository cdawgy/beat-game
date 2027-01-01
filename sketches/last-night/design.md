# Level 14: The Last Night

*Proposed.* Designed by an agent on 2026-12-31 while the owner was away, at the owner's request. Nothing here has been approved, listened to or played by the owner.

## Story

The end. The Dragon guarded a fire, the Seraph guarded a door, and all of them were keeping something in: the Night itself, older than music. It has swallowed the sun. One flame is left and you are carrying it. This level gathers what came before. Every realm lights a part of the world again, and at the end there is morning.

## Twist: the light you carry

It is truly dark. You see what your flame reaches.

- The flame has a strength from 0 to 1. It lights a circle from 6 to 20 units round you.
- It burns down over about 24 bars. A slain enemy gives a little back, a lit pyre fills it, a hit takes a tenth.
- **In your light creatures burn:** they take 30% more damage. In the dark you see only their eyes, and they take 30% less.
- At zero you are not dead, but the dark bites: 4 health on every bar line.
- **Pyres:** nine stand on every map. Stand by one for one bar and it takes a fifth of your flame and burns for good. A burning pyre keeps a circle of 14 units in daylight and fills your flame while you stand in it.
- Every called attack still glows at full brightness in the dark. The warning is never hidden.
- In a boss fight four pyres stand round the arena. The boss puts one out every 16 bars, and you light it again.
- The more pyres burn, the lighter the whole sky is. A realm you leave is brighter than the one you came into.

**Quest, Bring back the light** (realms 1, 3 and 5): light three great pyres, which need 4 bars each and draw a wave of creatures. Realms 2 and 4 use: guide the wisp, sound the war drums.

## Realms

| | id | Realm | Music | Look | Quest | Boss |
|---|---|---|---|---|---|---|
| 1 | `lightlessVillage` | The Lightless Village | Witch house, 104 to 110 | Shut houses, cold lamps, snow of ash. Charcoal and candle yellow. | Light | The Lamp Eater (`lampEater`) |
| 2 | `hollowWood` | The Hollow Wood | Darkwave, 122 to 126 | Bare trees, empty nests, thin fog. Midnight and violet. | Wisp | The Shepherd of Shades (`shadeShepherd`) |
| 3 | `sleepersField` | The Sleepers' Field | Shoegaze, 128 to 132 | A field of people asleep in glowing flowers. Indigo and soft rose. | Light | The Lullaby (`theLullaby`) |
| 4 | `drumOfTheDead` | The Watchers' Wall | Taiko, 140 to 146 | A long wall with cold signal fires and great drums. Black and ember. | War drums | The Last Watchman (`lastWatchman`) |
| 5 | `sunsGrave` | The Sun's Grave | Symphonic, 156 to 170 | The sun lies in a crater, black and cracked, gold inside. Black, then full gold. | Light | The Night (`theNight`) |

The Symphonic boss track quotes short pieces of the tunes of earlier bosses, so the whole journey comes back in it.

## Bosses

- **The Lamp Eater:** a wide mouth on thin legs with a glowing belly. Slams, then it spits light in a starburst.
- **The Shepherd of Shades:** a tall crook and an empty hood. Sends guards, beams in a slow fan, and a turning cross of beams.
- **The Lullaby:** a soft moth-like mother with closed eyes. Circles that open like petals round you, then in growing rings round her.
- **The Last Watchman:** a frozen giant who still guards the wall. Drum slams in the war drum rhythm, then a leap, then cracks through the ice in every direction.
- **The Night:** a cloak with no one in it, a crown of dead stars and one closed eye that opens. Its phrases are those of the Dragon, the Tide King, the World Serpent and the Star King in turn, then its own: the arena goes dark but for one gap. When it falls, daylight comes up over everything.

## Creatures

| Role | Lightless Village | Hollow Wood | Sleepers' Field | Watchers' Wall | Sun's Grave |
|---|---|---|---|---|---|
| Swarmling | Soot Sprite | Hollow Owl | Dream Moth | Ember Crow | Dead Spark |
| Footman | Faceless Neighbour | Bark Shade | Sleepwalker | Frozen Guard | Night Pilgrim |
| Charger | Black Dog | Hollow Stag | Night Mare | Siege Wolf | Eclipse Lion |
| Shooter | Candle Thief | Crow Caller | Sand Man | Signal Archer | Star Eater |
| Crusher | Chimney Giant | Dead Oak | Pillow Ogre | Gate Breaker | Sun Bearer |

## Unlocks and hero

- Weapon: Sun Lance, by slaying the Night. Relic: Phoenix Feather, by reaching the Sleepers' Field.
- **Aurel, Child of Dawn** (`aurel`): a small child of faceted gold with ember hair and a feather cloak. 65 health, 8% faster, starts with the Sun Lance. *First Light:* once in each run rises again with half health, beside anything a Phoenix Feather does.
- Held at the Watchers' Wall, asleep among cold fires. The level teaches you to keep the flame alive. Sit beside her for three bars while your flame is quite out.
- The win screen says: "It is morning".

## The twist as built (all proposed)

Settled while building `carriedLight` (`src/world/carriedLight/`, `src/scene/twists/carriedLight/`). Numbers come from the plain simulator, not from play.

- **Light.** Radius 6 at no flame to 20 at full, soft at the edge. Burning pyres light 14, a boss 7. Darkness is one flat layer over the world, drawn under everything that glows, so attack marks, enemy shots, pyres, health bars and eyes show at full strength.
- **Flame.** Burns out in 24 bars. A kill gives back 0.004, at most 0.02 a bar, so killing alone never keeps it alive. A hit takes 0.1. A burning pyre's circle refills it in 2 bars.
- **Out is out.** Kills do not relight a flame at nothing; only a pyre does. A flame at nothing can still light a cold pyre.
- **The bite.** 4 health on the bar line, the first one only after a full bar's warning: a call, and a red ring under the hero that fills.
- **Lighting.** One bar within 4.5 units of a small pyre, four bars within 10 of a great pyre. Charge drains slowly if you step away. A great pyre fills the flame and takes nothing; the flame does not burn down while you stand beside one that is still cold. It draws a wave.
- **Compass.** Below 0.4 flame, in every realm on the road, the first arrow points to the nearest pyre until the flame is back to 0.85.
- **Boss.** The four arena pyres are already burning when you arrive. One goes out every 16 bars, called a bar ahead by a flickering flame, its ring and a call.
- **Sky.** The darkness thins as more pyres burn and a little with each realm.
- **Morning.** `isMorning(battle)` in `src/world/carriedLight/daylight.ts` is true once the last realm's boss has fallen. The darkness lifts and a faint gold wash rises. The realm's own look should turn to day from the same test.
