# Level 9: The Drowned Kingdom

*Proposed.* Designed by an agent on 2026-12-31 while the owner was away, at the owner's request. Nothing here has been approved, listened to or played by the owner.

## Story

A king sold the sea a promise and did not keep it. Now the sea comes to collect, twice in every song. You walk out over the sea floor to ring the bells that once told the tide when to turn.

## Twist: the tide

The sea rises and falls with the song. A tide lasts 32 bars.

| Bars | Tide | Play |
|---|---|---|
| 1 to 12 | Low | The sea floor is dry. Everything worth having lies on it. |
| 13 to 16 | Turning | Foam creeps over the ground that will flood, and a bell tolls on each bar. |
| 17 to 28 | High | Low ground is water. You wade at half speed there. Stay on the hills, or pay for it. |
| 29 to 32 | Falling | The water drains, highest ground first. |

- The lowest third of the land floods. It becomes shallow water, never deep, so nobody is ever trapped. The ground to flood comes from the map's own heights, in four steps, one on each bar of the turn.
- Creatures wade slowly too, so a horde caught on low ground is easy prey. In flooded water you also lose 3 health on every bar line, after one bar of grace.
- In a boss fight the outer ring of the arena floods, so the floor shrinks and grows.
- Vesper floats and is not slowed. The bar line sting still reaches her, so it is not a free pass.

**Quest, Ring the drowned bells** (realms 1, 3 and 5): three bells on the sea floor. Each can only be rung at low tide, by standing at it for 8 bars in all. At high tide it is under water and loses nothing. Realms 2 and 4 use older quests with the tide running: hunt the wardens, light the beacons.

## Realms

| | id | Realm | Music | Look | Quest | Boss |
|---|---|---|---|---|---|---|
| 1 | `tideFlats` | The Tide Flats | Trip hop, 100 to 104 | Wet sand, ribs of boats, reeds. Pewter and peach. | Bells | The Hermit King (`hermitKing`) |
| 2 | `sunkenMarket` | The Sunken Market | Downtempo, 110 to 114 | Roofs, stalls, stairs with weed, lanterns under water. Teal and amber. | Wardens | The Eel Bride (`eelBride`) |
| 3 | `wreckShoals` | The Wreck Shoals | Sea shanty, 122 to 128 | Broken ships, masts, rope, barrels. Rust and sea green. | Bells | The Dead Crew's Captain (`deadCaptain`) |
| 4 | `coralCathedral` | The Coral Cathedral | Celtic, 134 to 140 | Coral arches, organ pipes of shell, stained light. Pink and turquoise. | Beacons | The Choir of Shells (`shellChoir`) |
| 5 | `drownedThrone` | The Drowned Throne | Acid, 144 to 148 | Black palace, glowing weed, gold under water. Ink and acid green. | Bells | The Tide King (`tideKing`) |

## Bosses

- **The Hermit King:** a crab with a whole tower for a shell. Claw slams on the beat, then a charge sideways.
- **The Eel Bride:** a long eel in a torn veil. Beams in fans that turn a little on each note.
- **The Dead Crew's Captain:** half man, half figurehead. Broadsides of shots in rows with one gap, then a leap.
- **The Choir of Shells:** a tall shell with three singing mouths. Rings of slams that close in from the edge.
- **The Tide King:** a crowned giant of water and bones. Slams that follow you, starbursts, and one great beam. He calls swarmlings.

## Creatures

| Role | Tide Flats | Sunken Market | Wreck Shoals | Coral Cathedral | Drowned Throne |
|---|---|---|---|---|---|
| Swarmling | Sand Flea | Cutpurse Crab | Bilge Rat | Sea Sprite | Glass Shrimp |
| Footman | Mudwalker | Drowned Trader | Rope Hand | Pearl Monk | Palace Guard |
| Charger | Skate | Pike | Ship's Boar | Seahorse Knight | Shark Page |
| Shooter | Spitting Clam | Lamp Seller | Gunner | Conch Piper | Urchin Archer |
| Crusher | Driftwood Hulk | Stall Giant | Anchor Bearer | Coral Golem | Whale Priest |

## Unlocks and hero

- Weapon: Tidal Horn, by slaying the Tide King. Relic: Lodestone, by reaching the Wreck Shoals.
- **Corrin, the Deep Diver** (`corrin`): a big round figure in a brass diving helmet with one lit window. 125 health, 8% slower, starts with the Tidal Horn. *Sea Legs:* water never slows him, and standing in shallows heals 1 health each second, but not while the tide is stinging him.
- Held in the Coral Cathedral, in his diving bell. The level teaches you to leave low ground when the bell tolls. Stand in the water beside him for two bars of high tide and the bell floats free.

## The tide as built

*Proposed.* Choices made while building, where the design above was silent. Nothing here has been heard or played by the owner.

- **Clock:** the tide runs on the shared song clock. Its 32 bars start on the next multiple of 8 after a realm begins, and start again when the boss arrives, so a boss fight opens with 12 dry bars. The music is quiet at low tide, builds as it turns, drops at high tide and hushes as it falls.
- **Rising:** during the turn, foam covers a quarter of the flood ground each bar, lowest first, and that quarter is water one bar later. The last quarter floods on bar 17.
- **What floods:** the lowest third of the open land by height. The corridor to the boss never floods, so there is always a dry way in. Every flooded place is wadeable, and on 100 maps a realm the furthest flooded spot was about 41 paces from dry ground.
- **Sting:** the first 3 health is lost on the first bar line after about a bar in the water. Stepping onto dry ground starts the grace again. It stops when the boss falls.
- **Boss fights:** the water comes in from the edge of the arena by 2.5 paces for each step, leaving a dry middle of radius 17 at high tide. Bosses are never slowed.
- **Bells:** a bell's ground always floods with the first step, so it can be rung for 14 of every 32 bars. A circle of radius 9 marks where to stand. A bell chimes on each bar it is being rung. While the bells are under water the compass does not point at them.
- **Corrin:** flooded ground counts as shallows, so it heals him during the grace bar and stops healing him once the tide stings.
- **The diving bell:** the ground beside it floods at high tide whatever its height.
- **Cues:** a tolling bell on each bar of the turn, a surge as each quarter floods, and chimes as the water starts to fall.
