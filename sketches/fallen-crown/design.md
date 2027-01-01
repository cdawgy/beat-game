# Level 12: The Fallen Crown

*Proposed.* Designed by an agent on 2026-12-31 while the owner was away, at the owner's request. Nothing here has been approved, listened to or played by the owner.

## Story

A king pulled a star out of the sky to wear it. The sky has been throwing stars at his kingdom ever since, and it cannot tell a king from a traveller. It aims at whoever stands out. Tonight that is you.

## Twist: the sky aims at you

Stars fall where you stood, and you choose where that is.

- On the first beat of every second bar the sky marks the spot under your feet. One bar later a star lands there with a radius of 4.5. The mark is gold and rings in, with a falling whistle in key. This is a called attack like any other.
- A star does 18 damage to you and about 6 times that to creatures. So stand in the horde, let it close in, and step out.
- On the drop, for 8 bars, a star falls every bar.
- Craters glow for 4 bars. Creatures in one take a quarter more damage.
- In a boss fight stars fall every fourth bar and hurt the boss for 2% of its health. A good player leads them onto it.
- Stars are not counted as enemy patterns by the caller. The caller already names only one kind of creature in each bar, so no more than one crowd pattern ever comes with a star.

As built:

- No star falls in the first 3 bars of a realm, so the first is called on the fourth.
- "The drop" is counted from the start of the realm, in a cycle of 72 bars: a star every bar in bars 8 to 15 and 32 to 39. It is not read from the track, so it can drift from what is playing.
- In a boss fight the star is called on a bar the boss also attacks on, while it stands still.
- The call is a high note that slides down an octave, and the landing is a deep impact with a chime, both in the track's key (`src/music/genres/fallingStarVoice.ts`). Nobody has listened to them yet.
- The mark is the usual warning circle in gold, not red.
- Each throne is solid, and a star counts when it lands within 5 units of its middle.

**Quest, Bring down the thrones** (realms 1, 3 and 5): three false thrones, each guarded by a shell nothing can break but a star. Three stars bring one down. Stand by it, wait for the mark, step away. Realms 2 and 4 use: thin the horde, light the beacons.

## Realms

| | id | Realm | Music | Look | Quest | Boss |
|---|---|---|---|---|---|---|
| 1 | `crateredMarch` | The Cratered March | Midtempo, 104 to 108 | Scorched fields, glowing craters, broken banners. Umber and star gold. | Thrones | The Siege Beast (`siegeBeast`) |
| 2 | `gallowsFair` | The Gallows Fair | Polka, 122 to 128 | A fair nobody closed: striped tents, a wheel, bunting. Mustard and plum. | Horde | The Puppet Master (`puppetMaster`) |
| 3 | `starWorks` | The Star Works | Hi-NRG, 130 to 134 | Foundry of fallen stars, chains, moulds. Electric blue and copper. | Thrones | The Star Smith (`starSmith`) |
| 4 | `burningPalace` | The Burning Palace | Eurodance, 138 to 142 | Ballroom with no roof, burning curtains, marble. White and flame. | Beacons | The Royal Family (`royalFamily`) |
| 5 | `craterThrone` | The Crater Throne | Gabber, 172 to 180 | The rim of one huge crater, a throne of fused glass. Black and white gold. | Thrones | The Star King (`starKing`) |

## Bosses

- **The Siege Beast:** a boar with a trebuchet on its back. Lobbed slams near you, then a charge.
- **The Puppet Master:** long hands above a small stage. Rows of slams like steps, and puppets for guards.
- **The Star Smith:** an anvil for a chest. One hammer slam that throws a starburst.
- **The Royal Family:** two crowned dancers who swap places by leaping.
- **The Star King:** a small man under an enormous burning crown. Beams from every point of it, slams on the kick, and stars of his own.

## Creatures

| Role | Cratered March | Gallows Fair | Star Works | Burning Palace | Crater Throne |
|---|---|---|---|---|---|
| Swarmling | Cinder Hare | Wind-Up Mouse | Spark Bug | Burnt Page | Star Mite |
| Footman | Lost Conscript | Marionette | Foundry Hand | Footman in Ash | Crown Guard |
| Charger | War Pig | Hobby Horse | Ore Cart | Lion of State | Comet Rider |
| Shooter | Crossbowman | Knife Thrower | Rivet Gunner | Candle Bearer | Court Astrologer |
| Crusher | Ram Bearer | Strong Man | Crucible | Chandelier | Executioner |

## Unlocks and hero

- Weapon: Starfall, by slaying the Star King. Relic: Cursed Crown, by reaching the Star Works.
- **Pim, the Last Jester** (`pim`): small, bent, with a three-pointed cap and a mask that smiles on one side. 90 health, 5% faster, starts with Starfall. *Fool's Luck:* gold is worth half as much again, and critical hits come 8% more often.
- Held in the Burning Palace, in a cage. His key is in one of three boxes: the one that jumps on every beat. Stand by it for a bar. A wrong box lets out a pack, and the key moves.
