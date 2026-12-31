# Level 13: The Rune Engine

*Proposed.* Designed by an agent on 2026-12-31 while the owner was away, at the owner's request. Nothing here has been approved, listened to or played by the owner.

## Story

The dwarves built a machine that plays the world: tides, winds, sunrise, all of it written in runes on one floor. Someone has written a last bar into it, and after it there is nothing. You go down to change the tune.

## Twist: the floor is a step sequencer

A line of light sweeps the land once in every bar, and runes sound when it crosses them.

- Runes lie on the ground in rows, 9 units apart, near you: about 24 in view. Each is red or yours.
- The line runs from west to east across the 48 units round you in one bar, so a rune's place from left to right is its step in the bar. Only every second bar sounds, so you see the line pass once as a warning, then it fires: call, then answer.
- **Red runes** burst when the line fires them, radius 2.6, 12 damage to you. Creatures are not hurt.
- **Walk over a red rune and it turns gold: yours.** Gold runes burst with radius 3.6 and hurt creatures only.
- You keep at most 12 gold runes. The oldest turns red again. So you write a pattern and move it with you.
- On the drop the line fires on every bar.
- In a boss fight the arena holds 16 runes, and every phrase the boss turns four of yours red.

**Quest, Rewrite the bar** (realms 1, 3 and 5): three great dials of 8 runes each. Turn all 8 gold at the same time and hold them through one firing. Dial runes do not count toward the 12. Realms 2 and 4 use: light the beacons, sound the war drums.

### As built (proposed)

- Runes lie on a fixed world grid 9 units apart, shifted by the seed, on open ground only. None lie near the start, shrines, beacons, drums, dials, the way to the arena or the hidden wall (7 units). The arena holds a fixed 4 by 4 square.
- The line is fixed to the world, not to you: it repeats every 48 units, so a rune keeps its step for good. Its burst and its sound fall on the nearest of the 16 steps.
- Bars count from the realm's first line. The road cycle is 32 bars with the drop from bar 25; the boss cycle is 16 bars with the drop from bar 13. The first bar is silent.
- A red rune that will fire is called as the line passes it: the usual red circle for one bar, a red pointer dropping onto the stone, and a crusher call if it is within 16 units. Only runes within about 32 by 26 units fire.
- Touch is 1.7 units from the middle. Turning a rune gold takes back its warning at once.
- A gold rune turns red again 24 bars after you last touched it, and dims for the last 4. Without this you could never hold no gold rune for Brunna's wall.
- Gold bursts deal 22 damage plus 6 for each realm after the first, and 0.25% of a boss's full health.
- The boss turns your four oldest gold runes red every 8 bars.

### Dials (proposed)

Eight runes in a ring of radius 7.5 round each landmark. An untouched dial is red and fires like any other rune. Once one of its runes is gold the rest rest (pale blue) and do not burst. The dial is set when all eight are gold and each has burst once. Leave a started dial (16 units from its middle) for more than 8 bars and it turns red again. The hub shows eight pips; the compass leads to the dial, then round the ring.

### Brunna's wall (proposed)

Stand within 4.6 units of the wall, holding no gold rune, for the whole of one firing bar. The crack then shows and your weapons can break it.

## Realms

| | id | Realm | Music | Look | Quest | Boss |
|---|---|---|---|---|---|---|
| 1 | `longHall` | The Long Hall | Krautrock, 120 to 124 | A road of pillars and rails that never ends. Granite and orange. | Dials | The Old Locomotive (`oldLocomotive`) |
| 2 | `quietWorks` | The Quiet Works | Minimal, 126 to 128 | White tiles, thin pipes, small lamps. Bone and mint. | Beacons | The Regulator (`regulator`) |
| 3 | `toyVault` | The Toy Vault | Chiptune, 134 to 140 | Coloured blocks, coins, crystal screens. Primary colours on black. | Dials | The Block Dragon (`blockDragon`) |
| 4 | `hammerPits` | The Hammer Pits | Industrial, 138 to 142 | Presses, slag, chains, red smoke. Rust and red. | War drums | The Press (`thePress`) |
| 5 | `engineHeart` | The Engine Heart | Metal, 156 to 164 | Turning gears as big as hills, lightning, molten gold. Iron and white fire. | Dials | The Engine (`theEngine`) |

## Bosses

- **The Old Locomotive:** a dwarf-faced engine off its rails. Charges in straight lines, then steam to both sides.
- **The Regulator:** a thin clock with too many arms. One beam that moves like a second hand, a step for each note.
- **The Block Dragon:** made of cubes. Slams on a square grid, always leaving one square free.
- **The Press:** two great plates. Two rows of slams that close on you, with a way out at the ends.
- **The Engine:** a heart of gears with six pistons. Beams like spokes that turn on each note, piston slams, and starbursts.

## Creatures

| Role | Long Hall | Quiet Works | Toy Vault | Hammer Pits | Engine Heart |
|---|---|---|---|---|---|
| Swarmling | Rail Rat | Ball Bearing | Pixel Bug | Slag Tick | Loose Gear |
| Footman | Pick Dwarf | Lab Dwarf | Tin Soldier | Chain Thrall | Iron Dwarf |
| Charger | Mine Cart | Piston Hound | Racing Block | Furnace Bull | War Drill |
| Shooter | Lamp Dwarf | Needle Arm | Pop Gunner | Nail Gunner | Coil Mage |
| Crusher | Pillar Bearer | Counterweight | Stack Golem | Steam Hammer | Gear Titan |

## Unlocks and hero

- Weapon: Rune Mines, by slaying the Engine. Relic: Thorned Mail, by reaching the Toy Vault.
- **Brunna, the Runesmith** (`brunna`): as wide as she is tall, plaited beard-braids of copper, an anvil on her back. 135 health, 10% slower, starts with Rune Mines. *Well Made:* power-ups last half as long again.
- Hidden in the Hammer Pits. The level teaches you to turn runes gold. Her wall only cracks if you hold no gold rune at all and stand beside it through one firing.
