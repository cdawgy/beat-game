# Level 10: The Serpent's Back

*Proposed.* Designed by an agent on 2026-12-31 while the owner was away, at the owner's request. Nothing here has been approved, listened to or played by the owner.

## Story

The desert has no floor. What people took for dunes is a serpent wound round the edge of the world, and it has begun to turn over in its sleep. You cross it from tail to head.

## Twist: the ground carries you

The land lies in long bands, the coils. Each band slides along its own length, and its neighbour slides the other way.

- Bands are 16 units wide and run west to east with a slow bend. Speeds are a third of the hero's own, so you can always walk against one.
- **The phrase turns them.** Every 16 bars all bands stop for one bar with a hiss, and scales light up in the new direction. On the next bar line they slide the other way.
- On the drop bands run at one and a half times the speed for 8 bars.
- Everything on a band is carried: you, creatures, gems, breakables' coins. Shots, beams and flying things are not. Called circles stay where they were called, so a slide can carry you out of a slam or into one.
- Walls still stop you. A band never pushes you into deep water: the edge holds as it does for walking.
- In a boss fight the arena turns like a wheel instead: the inside one way and the outside the other.

**Quest, Wake the coils** (realms 1, 3 and 5): three great scales, each on its own band. Stand on one while the ground tries to carry you off, for 8 bars in all. While you hold a scale its band runs faster. Realms 2 and 4 use: thin the horde, sound the war drums.

### As built (proposed)

Choices made while building, where the text above was silent or did not work.

- Bands stop for the last bar of each 16. The first 16 bars slide one way, the next 16 the other, and so on, counted from the moment the realm began.
- The rules cannot hear where the music is, so "the drop" is the first 8 bars of every second turn.
- The push is a third of the walking speed of the hero who is pushed, and water slows it as much as it slows walking. It is never more than half of that speed (the drop).
- A creature that is calling an attack, or dashing, digs in and is not carried. So a marked dash starts where it was marked.
- Everything lying on the ground is carried, breakables too. Placed weapons, holy ground and marked attacks stay where they are.
- The ground is still in the passage to the boss, after the boss has fallen, and in a hidden hero's cell. A hero who hovers is not pushed out over deep water.
- A great scale is a circle 9 units in radius. All of it moves with the band under its middle. Its band runs a quarter faster while you hold it (on the drop, no faster than the drop). The 8 bars do not have to be in one go.
- In the arena the wheel turns one way out to 13.5 units from the middle and the other way beyond, and slows near the middle.
- Ysolde's wall: a stopped bar neither counts nor breaks the run of 4 bars. Walking breaks it. The 8 bars start again for as long as you are still being carried.

## Realms

| | id | Realm | Music | Look | Quest | Boss |
|---|---|---|---|---|---|---|
| 1 | `scaleDunes` | The Dunes of Scale | Moombahton, 108 to 112 | Ochre dunes with scales showing, bleached palms, tents. Saffron and turquoise. | Coils | The Caravan (`caravan`) |
| 2 | `shedSkin` | The Shed Skin | Tango, 118 to 124 | Halls of old, see-through skin, hanging silk. Ivory and crimson. | Horde | The Two Dancers (`twoDancers`) |
| 3 | `venomGardens` | The Venom Gardens | Flamenco, 126 to 132 | Black earth, thorn roses, poison pools. Lime and magenta. | Coils | The Rose Mantis (`roseMantis`) |
| 4 | `serpentsGut` | The Serpent's Gut | EBM, 134 to 138 | Ribs for pillars, wet walls, swallowed statues. Dark red and sulphur. | War drums | The Swallowed God (`swallowedGod`) |
| 5 | `serpentsBrow` | The Serpent's Brow | Hardstyle, 150 to 154 | Jade plates, gold horns, storm sky. Jade and gold. | Coils | The World Serpent (`worldSerpent`) |

## Bosses

- **The Caravan:** a walking tower on six camel legs. Drops slams behind it and fires sideways.
- **The Two Dancers:** two at once, a blade and a cape, always opposite each other. Their dashes cross where you stand.
- **The Rose Mantis:** scythe arms, petals for wings. Beams in a cross, then a leap.
- **The Swallowed God:** a stone idol half eaten. Heavy slams in a line that walks toward you on every note.
- **The World Serpent:** the head itself, risen from the ground. Fans of beams, venom circles underfoot, and a starburst from the crown.

## Creatures

| Role | Dunes of Scale | Shed Skin | Venom Gardens | Serpent's Gut | Serpent's Brow |
|---|---|---|---|---|---|
| Swarmling | Sand Skink | Silk Moth | Thorn Beetle | Gut Worm | Jade Hatchling |
| Footman | Dune Nomad | Skin Dancer | Gardener | Half-Eaten Knight | Scale Guard |
| Charger | Sand Jackal | Red Bull | Rose Stag | Rib Hound | Horned Viper |
| Shooter | Scorpion | Fan Thrower | Spitting Lily | Bile Toad | Cobra Priest |
| Crusher | Camel Giant | Veiled Matron | Root Ogre | Bone Eater | Temple Colossus |

## Unlocks and hero

- Weapon: Serpent Whip, by slaying the World Serpent. Relic: Vampire Fang, by reaching the Venom Gardens.
- **Ysolde, the Red Thirst** (`ysolde`): a slim vampire in a high red collar and half a cape. 75 health, 10% faster, starts with the Serpent Whip. *Thirst:* every 14 kills heal her 3 health, but potions give her half.
- Hidden in the Serpent's Gut. The level teaches you to walk against the slide. Her wall only cracks if you have let the ground carry you, without walking, for 4 bars in a row and are then beside it, within 8 bars.
