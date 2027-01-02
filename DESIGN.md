# Game design

A roguelike in a fantasy world where you steer, your weapons strike by themselves, and everything happens on the beat. It is fast and upbeat. You keep up because the music tells you what is about to happen.

All numbers are starting points to tune by playing.

## Rules that never break

1. **Everything lands on the beat:** enemy moves, attacks, weapons, bosses, animations and lights.
2. **Every big attack is called, then answered.** Its rhythm plays once as a warning, with light and sound, then hits on the same rhythm one bar later.
3. **One rhythm drives the sound, the flash and the attack**, so they cannot drift apart.
4. **Movement is free.** There is no penalty for moving off the beat.
5. **At most two called attack patterns at once**, on top of the swarm.
6. **Harder means bigger hordes, higher tempo and trickier rhythms.** The warning is always a full bar.

## The loop

Explore the realm, collect XP, level up, choose a weapon or passive, finish the realm's quest, beat the boss, evolve, step through the door into a harder realm.

- Enemies drop XP gems. Come within range and they fly after you, and your XP bar fills when they touch you. Colour shows value: pale blue, blue, green, gold, violet, pink.
- Your health is shown over your head: 100 for the first hero. Stronger enemies hit harder.
- Levelling up pauses the fight and offers three choices. The music keeps playing, muffled.
- You carry four weapons and four passives. The shop sells room for two more of each.
- Rerolls, skips and banishes, once bought, sit under the cards with the uses left: **R**, **X** and **B**. Reroll deals other cards, as far as there are any. Skip takes none and gives 15% of the XP the next level needs. Banish takes one card away for the rest of the run and deals another in its place. Chests can still upgrade something banished that you already carry. If no card is left, Rest heals a little.
- Weapons have 8 levels and passives have 5. Levelling a weapon can add notes to its part.
- Each hero starts with their own weapon.
- The game eases in: the first realm starts with few enemies, and a level comes about every 40 seconds, so each choice has time to matter.
- Health potions are rare: wardens and shrines always give one, and otherwise at most one drops every 45 seconds.
- Choices are large cards that show exactly which numbers change. **Tab** pauses the fight and opens your pack, which explains everything you carry.

## Weapons and evolutions

| Weapon | Sound | Attack | Pair | Evolves into |
|---|---|---|---|---|
| Runic Hammer | War drum | Slam in a ring around you | Giant's Belt | Worldbreaker: a quake across the screen on beat one |
| Elven Bow | Quick plucks | Fast arrows at the nearest enemy | Windrunner Quiver | Arrowstorm: an endless volley |
| Dragon Staff | Deep horn | Jet of fire ahead of you | Ember Heart | Wyrmfire: flame sweeps all around you |
| Storm Tome | Bright lead | Lightning that jumps between enemies | Mirror Rune | Tempest: every jump splits |
| Sacred Ward | Choir | Damaging circle of light | Everburning Candle | Hallowed Ground: leaves holy ground behind you |
| Spirit Axes | Ringing steel | Axes that circle you | Raven's Coin | Ravenstorm: axes fly out and return |

To evolve, a weapon must be at max level and you must own its pair at any level. Then open any chest. If nothing can evolve, a boss's chest gives 1 to 5 upgrades to things you own, and luck raises the number. A small chest gives one, always to the weapon closest to evolving.

## Passives

Each one affects every weapon.

| Passive | Effect |
|---|---|
| Giant's Belt | Everything is bigger and reaches further |
| Windrunner Quiver | Everything attacks more often, as extra hits on the rhythm |
| Ember Heart | More damage |
| Mirror Rune | One extra: arrow, axe, bolt, or an aftershock for the hammer |
| Everburning Candle | Effects last longer, and hits leave a short burn |
| Raven's Coin | Luck: critical hits, better choices, bigger boss drops |

## Earned weapons and relics

You start with the six weapons and six passives above. Fourteen more of each are the prizes of the levels: every level offers one weapon and one relic, and its card on the "Choose your level" screen shows both. Each is won by a deed, such as slaying a boss, surviving longer or finishing a climb without falling. The Codex says what to do for each one, and the results screen shows what a run unlocked. A weapon or relic whose level is not in the game yet waits, and the Codex says so. What you have already unlocked stays yours. You still carry four weapons and four passives, or up to six of each from the shop, so a run is about what you leave out. Once you hold one half of a pair, the other half turns up more often.

| Weapon | Attack | Pair | Evolves into |
|---|---|---|---|
| Moonblade | Cuts a wide crescent in front of you, one side and then the other. | Swift Boots | Eclipse: Every cut is a full circle that leaves a ring of dark moonlight. |
| Raven Flock | Ravens leave your shoulders and dive at enemies. | Hunter's Eye | Allfather's Wings: Each raven that kills dives again at once. |
| Moon Glaive | A spinning glaive that bounces from enemy to enemy. | Echo Stone | Lunar Cyclone: The glaive splits in two at its first bounce and flies home to you. |
| Thunder Spear | A heavy spear that flies through everything in a straight line. | Iron Skin | Heavenpiercer: Lightning falls along the whole path of the spear. |
| Serpent Whip | Lashes out to one side and leaves venom that keeps biting. | Vampire Fang | World Serpent: The lash circles you, and venom heals you when it kills. |
| Frost Orb | A slow orb of ice that drifts through the horde and chills it. | Frozen Tear | Absolute Zero: The orb bursts at the end of its path and freezes everything near. |
| Starfall | Calls down stars on the thickest part of the horde. | Cursed Crown | Meteor Shower: Every star breaks into three smaller ones when it lands. |
| Grasping Roots | Roots burst from the ground and hold enemies where they stand. | Troll Blood | World Tree: Roots spread from each patch to the next enemy, and hold for longer. |
| Bone Flute | Each note is a restless spirit that hunts down an enemy. | Scholar's Quill | Danse Macabre: Enemies killed by a spirit rise as new spirits. |
| Shadow Twin | Your shadow stays behind you and strikes at whatever follows. | Wanderer's Cloak | Night Court: Your shadows leap to the strongest enemies near you. |
| Rune Mines | Leaves runes on the ground that explode when an enemy steps near. | Thorned Mail | Ley Lines: One explosion sets off every rune close to it. |
| Sun Lance | A beam of daylight burns through the strongest enemy near you. | Phoenix Feather | Dawnbreaker: Four beams turn around you like the spokes of the sun. |
| Tidal Horn | One blast sends a wave that washes enemies away from you. | Lodestone | Maelstrom: The wave drags enemies together, then breaks over them. |
| Soul Lantern | Gathers the souls of the slain and sets them free in a burst. | Hourglass | Reaper's Light: Every soul in the burst hunts an enemy of its own. |

| Relic | Effect of each level |
|---|---|
| Swift Boots | You move 5% faster. |
| Hunter's Eye | Critical hits come more often and hit 20% harder. |
| Echo Stone | Attacks have a 6% chance to repeat right after. |
| Iron Skin | You take 6% less damage. |
| Vampire Fang | A slain enemy has a 2% chance to heal you a little. |
| Frozen Tear | Every hit slows an enemy by 7% for a moment. |
| Cursed Crown | 10% more enemies, worth 12% more XP and gold. |
| Troll Blood | You slowly heal all the time. |
| Scholar's Quill | Gems are worth 6% more XP. |
| Wanderer's Cloak | A 5% chance to slip away from any hit. |
| Thorned Mail | Enemies near you are hurt whenever you are hit. |
| Phoenix Feather | Once each run, rise again when you fall. Higher levels bring you back stronger. |
| Lodestone | Gems and gold come to you from 20% further away. |
| Hourglass | You stay safe for longer after every hit. |

## The journey

A level takes about 15 minutes and leads through five realms. Levels open in order: beat one to open the next.

### The Dragon's Road
 Each realm is an open map with hills, water and optional shrines, drawn fresh from a six-letter seed. The same seed always gives the same maps. Every realm has its own quest in three steps, shown on a scroll, and a compass points the way. Finishing the quest opens the corridor to the boss. Beating the boss drops an enhancement and opens a one-way door to the next realm. Pushing on quickly or staying to farm is your choice, but a zone gets harder if you linger.

| Realm | Tempo | Quest | Boss |
|---|---|---|---|
| The Goblin Plains | 118 to 126 | Thin the goblin horde, in three waves | The Goblin King |
| Stormpeak | 138 to 142 | Light the three beacons by holding their circles | The Stone Giant |
| The Sunken Crypt | 138 to 144 | Hunt the three wardens | The Lich |
| The Whispering Wood | 160 to 168 | Guide the lost wisp home | The Twin Wraiths |
| The Dragon's Caldera | 174 to 178 | Sound the three war drums in the order they call | The Dragon |

### The Stairway to Dawn

You climb out of the wreck of the volcano into the first daylight, and the ground falls away behind you. Every realm has the same quest, "Climb to the summit", over three islands and a summit in the open sky.

| Realm | Tempo | How the ground falls | Boss |
|---|---|---|---|
| The Broken Stair | 132 | Stone steps drop one by one | The Living Stair |
| The Cloud Harbour | 138 | The cloud thins under your feet | The Pale Widow |
| The Storm Temple | 146 | Lightning strikes it away | The Bellkeeper |
| The Shattered Moon | 150 | It breaks into drifting shards | The Moon Moth |
| The Gates of Dawn | 168 to 174 | It dissolves into light | The Seraph |

- **An island holds for 16 bars, cracks for 8 and falls for 8,** one wave on every bar line. The path to the next island is open the whole time and falls last. The third island opens the way to the summit.
- **Falling costs 20 health.** You land on solid ground ahead, safe for a moment. Aegis takes the pain away, but not the fall. Vesper floats, so the gaps are only deep water to her.
- **Enemies fall too,** except those that fly.
- **Some summits crumble during the boss fight.** The rim of the Cloud Harbour, the Storm Temple and the Gates of Dawn falls in waves as the boss weakens. Each wave is warned at least two bars ahead, and the middle always stands.

### The Endless Revel

A party that has never ended, because the fae Queen was promised she would live until it did. It stays in one place, and the place changes with every song. The music stops in every realm, and each realm asks you to use that stop in its own way.

| Realm | Genre | Travel tracks | Boss track | Quest | Boss |
|---|---|---|---|---|---|
| The Lantern Market | Funk | Deep funk, synth funk, go-go | P-funk | Stand in the lantern light until the crown drops | The Barker |
| The Silver Lawn | Disco | Philly soul, boogie, cosmic disco | Italo disco | Light the whole dance floor before the music stops | The Glitter Swan |
| The Hedge Masque | UK funky | Soulful, tribal, log-bass | Dark funky | Catch the guest who moves when the music stops | The Thousand Masks |
| The Endless Table | Club | Baltimore, Jersey club, Jersey drill | Philly club | Bring down three waiters whose lids lift when the music stops | The Head Cook |
| The Queen's Court | New-wave garage | Rhythm and garage, dark swing, Latin garage | Breakstep | Play back the Queen's tune on her glowing keys | The Mad Queen |

- **Musical statues.** A song is 8 bars. Lines on the grass show the next hedges from bar 6, and bar 8 is the hush: one held chord and no drums. Boss songs are 16 bars, and 8 for the Head Cook.
- **In the hush, stand still.** No creature moves, hurts by touch or calls an attack, but your weapons go on. After one beat of grace the Queen's eye takes 8 health for each beat you move.
- **The Lantern Market: stop in the right place.** The light on the ground fills up until the hush, then a crown comes down on whoever stands in it. Four crowns.
- **The Silver Lawn: run.** Every tile you step on lights up. An unfinished floor goes dark in the hush, except in the first hush of the realm. Floors of 9, 16 and 20 tiles, one for each song.
- **The Hedge Masque: watch.** Three, four, then five masked guests freeze in the hush, and one does not. Touch that one when the music returns. A wrong guess costs a song.
- **The Endless Table: fight.** A waiter walks his round under a silver lid that lets a tenth of the damage through. It lifts in the hush and for two bars after. Each lifting hurts him more, and the third breaks the lid.
- **The Queen's Court: remember.** The Queen plays three keys, then four, then five, always starting with the same ones. She plays once when you first arrive and again in every hush. A wrong key starts the tune over, with the next key shining.
- **The quest pane says what to do now,** and changes as you do it or get it wrong. On a phone the other levels hide that line after a few seconds; this one keeps it.
- **On the next song the hedges move.** Every hall always stays reachable.
- **The Queen calls her own hush,** with a bar's warning. After her fall the music stops for one bar.
- **Its prizes** are the Moonblade, for slaying the Mad Queen, and the Swift Boots, for finishing a realm of the Revel without the eye catching you once.

### The Smugglers' Run

The Collector taxed music until the hills fell silent, and locked what he took behind his gate. One night a year the smugglers carry the stolen songs back over the border. This year most of them were caught, so the sack is yours. It is the first level in which you decide how much to risk. Every realm has the same kind of quest: carry the songs to the lamp.

| Realm | Genre | Travel tracks | Boss track | The lamp here | Boss |
|---|---|---|---|---|---|
| The Zinc Yard | Dancehall | Rub-a-dub, ragga, bashment | Trap dancehall | Scattered songs lie longer | The Walking Stack |
| The Fern Terraces | Reggae | Lovers rock, roots one drop, nyabinghi | Rockers | Two at once, the far one pays half as much again | The Moss Tortoise |
| The Bass Caves | Dub | Roots dub, Far East dub, digital dub | Steppers dub | Burns twice, like an echo, in two places | The Deep Bat |
| The Painted Fort | Soca | Calypso, groovy soca, chutney soca | Power soca | A cart that rolls while it burns | The Cannon Rooster |
| The Chequered Gate | Ska | First-wave ska, ska jazz, two-tone | Skacore | Burns half as long, with searchers waiting | The Collector |

- **Carry the songs.** The slain drop songs, and they go in your sack, at most 20. Each one you carry gives 1% more damage, takes 1.25% of your pace and brings 2% more creatures.
- **The lamp.** A song is 32 bars. On bar 17 a horn sounds and the next lamp shows on the ground and by the compass. It burns from bar 21, and the whole sack goes into it when you step into its light. A lamp takes one delivery, and at least 4 songs. A full sack of 20 counts double, so waiting pays.
- **A hit scatters 3 songs** around you. **Magpies** take one and fly off; kill the bird and the song drops. Failing never costs health for the lamp, only songs and time.
- **Bosses.** One lamp burns at the arena's edge. Each boss note that misses you drops a song, and 6 or more delivered fire back at the boss. The Collector pockets your whole sack when he hits you, and heals.
- **Music.** Reggae and dub are counted at twice their felt tempo, so the game keeps its pace while the music leans back. Brass carries the tune in the ska of the Gate alone; before that only the boss track of the Fort has a few trumpets.
- **Its prizes** are the Bone Flute, for slaying the Collector, and the Scholar's Quill, for delivering a full sack of 20 songs at once.

### The Midnight Quarter

A town where it is always midnight, because the Bandleader bought its morning at cards. A spotlight falls from the sky and moves with the music, and everyone wants to be in it. Every realm has the same quest, "Win applause in the spotlight".

| Realm | Genre | Travel tracks | Boss track | Boss |
|---|---|---|---|---|
| The Lamplit Parade | Second line | Street parade, jazz funeral, brass-band funk | Brass-band bounce | The Grand Marshal |
| The Velvet Arcade | Electro swing | Swing hop, manouche electro swing, cabaret electro swing | Dirty electro swing | The Card Sharp |
| The Barrel Yards | Boogie-woogie | Barrelhouse, honky-tonk boogie, jump blues | Locomotive boogie | The Wild Upright |
| The Rooftop Club | Swing | Riff swing, manouche swing, lindy hop | Big-band stomp | The Smoke Cat |
| The Blue Cellar | Jazz | Cool jazz, modal jazz, bebop | Free bop | The Bandleader |

- **The light.** Creatures standing in it take 60% more damage, and 30% less outside. A third more of them come while you stand in it, from its side. Every eighth bar it moves to a new mark, shown two bars before by a dotted ring.
- **Applause.** A creature slain in the light is a clap while you stand in or beside one. Claps finish the quest's three steps, each with an encore. After 8 bars without one the crowd takes some back.
- **Each realm turns it:** one light that strolls like a parade; two, of which one counts at a time; one that runs across the canals; three in a chain, where two in one bar clap twice; one that jumps every four bars.
- **It stays for the boss,** who must be drawn into it. The Card Sharp shows a false silver light, the Smoke Cat puts the light out, and the Bandleader moves it away from himself.
- **Its prizes** are the Shadow Twin, for slaying the Bandleader, and the Wanderer's Cloak, for finishing a solo without being hit.

### The Green Return

A hunger under the ground drank the colour out of the land, and what it drank walks about as ash. Every realm has the same quest: bring three dead fields back.

| Realm | Genre | Travel tracks | Boss track | Boss |
|---|---|---|---|---|
| The Ash Flats | Amapiano | Private school, Afropiano, sgija | Quantum sound | The Dust Elephant |
| The Baobab Road | Afrobeat | Highlife, Afro-funk, Lagos afrobeat | Marathon afrobeat | The Hornbill Judge |
| The Termite City | Gqom | Core tribe, uThayela, sgubhu | Taxi kick | The Termite Mother |
| The River of Reeds | Soukous | Congolese rumba, sebene, kwassa kwassa | Ndombolo | The Locust King |
| The Hollow Tree | Kuduro | Classic kuduro, batida, tarraxinha | Progressive kuduro | The Withered One |

- **What you slay turns the ash green.** On open ground it greens the ground round it. In a dead field each creature sends a leaf to the nearest ash that is close to you, so you walk the field to finish it. A field that is 70% green blooms for good.
- **The ash creeps back** in the build of the song, bar by bar, from the edges of the green. Ground that is about to turn crackles white, and a kill on it saves it. In the drop every kill heals half as much again.
- **You are faster on green and slower on ash,** and creatures are slower on green. The ash never hurts you.
- **Green floor hurts a boss more,** from 60% on dead ground to 130% on a green floor. The boss's own circles turn it back to ash.
- **When the Withered One falls** the green runs out over all the land, and the result waits 4 seconds for it.
- **Attack marks have a pale rim** in this level, so that red on green can be told apart by lightness too.
- **Its prizes** are the Grasping Roots, for slaying the Withered One, and the Troll Blood, for bringing a field to bloom after the ash has reached for it, without losing any of it.

### The Stone Carnival

The Silent King could not dance, so he turned the carnival to stone on its brightest night. Every dancer still stands where the music stopped. Touch one and it remembers the step. It is the first level in which you have a tail: where you walk becomes a shape, and the shape is the weapon.

| Realm | Genre | Travel tracks | Boss track | The line here | Boss |
|---|---|---|---|---|---|
| The High Pastures | Cumbia | Coast cumbia, chicha, cumbia sonidera | Cumbia villera | Many statues, the first stone needs only 5, an attack cuts only what it hits | The Stone Condor |
| The Cobble Market | Reggaeton | Old-school perreo, romantic reggaeton, neoperreo | Dominican dembow | Narrow lanes, so loops go round houses | The Toll Bull |
| The Feather Avenue | Samba | Samba de roda, pagode, samba-enredo | Batucada | Statues stand in troupes of four and wake together | The Silent Float |
| The Stacked Houses | Baile funk | Funk melody, tamborzão, mandelão | Funk 150 | Dancers strike twice as hard, and turn to stone after 24 bars without a ring | The Obsidian Jaguar |
| The Sunstone Plaza | Salsa | Son montuno, mambo, salsa dura | Timba | Every 8 bars the King's stare turns to stone what it lands on | The Silent King |

- **Wake and lead.** Touch a stone dancer and it falls in behind you, each in the footprints of the one before, at most 18. A woken dancer takes the front.
- **A song is 32 bars.** For 8 bars it is quiet and you gather. For 8 the line strikes what it brushes, once a beat. In the drop it strikes twice a beat and rings hit half as hard again.
- **Close the ring.** Cross your own line with 5 dancers or more and everything inside the loop, or within 6 units of its line, is struck at once. A bigger ring strikes harder.
- **The task** is three silenced stones. A ring round one makes it sing, and they need 7, then 10, then 13 dancers. Those dancers stay and dance round it, so the next stone needs a new line.
- **The line can be cut.** A called attack turns the dancers it catches to stone, and in all realms but the first everyone behind them too. A dancer is caught only if it stood in the mark when the attack was called and still does when it lands. Failing costs the line and the time to gather it, never health.
- **Bosses.** Statues stand in the arena. A ring round the boss takes 5% of its full health and stops it for a bar, at most once in 8 bars. At half health the King calls for silence, turns the whole line to stone and stands up from his throne.
- **Music.** Salsa is counted at twice its felt tempo. The brass of the salsa waits for Timba, the boss track of the Plaza. Baile funk has one short trumpet hook.
- **Its prizes** are the Raven Flock, for slaying the Silent King, and the Hunter's Eye, for slaying 8 creatures with one ring.

### The Road of the North Wind

The Old North Wind lost his daughter to the thaw and has kept the world in winter ever since, so that nothing else may leave. The design is `sketches/north-wind/design.md`. Every realm has the same quest: open three wind gates by riding the wind through them.

| Realm | Genre | Travel tracks | Boss track | Boss |
|---|---|---|---|---|
| The Frozen Causeway | Synthwave | Dreamwave, outrun, spacewave | Darksynth | The White Elk |
| The Ice Works | Electro | Electro-funk, freestyle, Miami bass | Detroit electro | The Cold Smith |
| The Wolf Pines | Trap | Southern trap, cloud trap, drift phonk | Festival trap | The Wolf Mother |
| The Aurora Fields | Future bass | Wonky, chill future bass, kawaii future bass | Hardwave | The Aurora Whale |
| The Wind's Throne | Footwork | Juke, soul footwork, jazz footwork | Battle footwork | The Old North Wind |

- **The northern gale.** In every 32 bars the air is calm for 12, the aurora shows where the wind will blow for 4, and then it blows. It carries you and the horde. Stand behind a stone or a wall to be out of it.
- **The wind never hurts.** It carries you into what does. On ice it is stronger, and ice does not slow you.
- **Wind gates** open to a hero who goes through in the gale after an unbroken ride of 20, 30 and 40 units. In the Ice Works and the Wind's Throne the wind turns while it blows, and each turn is called.
- **In the boss fight** riding the wind strengthens your next hits, and the Old North Wind breaks the stones you hide behind.
- **Its prizes** are the Frost Orb, for slaying the Old North Wind, and the Frozen Tear, for riding one gale for 80 units without being hit.

### The Drowned Kingdom

The tide comes in twice in every song. At low tide the sea floor is dry; at high tide low ground is water, where you wade slowly and, after most of a bar, get stung. A bell tolls before it turns. Proposed, not yet approved: the design is `sketches/drowned-kingdom/design.md`.

| Realm | Tempo | Quest | Boss |
|---|---|---|---|
| The Tide Flats | 100 to 104 | Ring the drowned bells | The Hermit King |
| The Sunken Market | 110 to 114 | Hunt the three wardens | The Eel Bride |
| The Wreck Shoals | 122 to 128 | Ring the drowned bells | The Dead Crew's Captain |
| The Coral Cathedral | 134 to 140 | Light the three beacons | The Choir of Shells |
| The Drowned Throne | 144 to 148 | Ring the drowned bells | The Tide King |

### The Serpent's Back

The land lies in bands that carry you, the creatures and everything lying on them, and every 16 bars they stop for a bar and turn. In the boss arena the ground turns like a wheel. Proposed, not yet approved: the design is `sketches/serpents-back/design.md`.

| Realm | Tempo | Quest | Boss |
|---|---|---|---|
| The Dunes of Scale | 108 to 112 | Wake the three coils | The Caravan |
| The Shed Skin | 118 to 124 | Clear the dancers from the halls of skin | The Two Dancers |
| The Venom Gardens | 126 to 132 | Wake the three coils | The Rose Mantis |
| The Serpent's Gut | 134 to 138 | Sound the three war drums | The Swallowed God |
| The Serpent's Brow | 150 to 154 | Wake the three coils | The World Serpent |

### The Valley of Echoes

Your echo walks where you walked 8 bars ago. It strikes creatures near it on every beat, and it hurts you if you touch it. Bosses leave an echo too. Proposed, not yet approved: the design is `sketches/valley-of-echoes/design.md`.

| Realm | Tempo | Quest | Boss |
|---|---|---|---|
| The Whispering Moor | 104 to 110 | Stand in two places | The Stone Chorus |
| The Glass Canyon | 118 to 124 | Hunt the three wardens | The Splinter |
| The Mirror Halls | 126 to 130 | Stand in two places | The Vain Queen |
| The Bell Hollow | 138 to 142 | Guide the wisp home | The Ringing Colossus |
| The Last Word | 168 to 174 | Stand in two places | Your Echo |

### The Fallen Crown

Stars fall on the beat. Each is called in gold a bar ahead, hurts whatever stands under it, and leaves a glowing crater where creatures take a quarter more damage for 4 bars. Proposed, not yet approved: the design is `sketches/fallen-crown/design.md`.

| Realm | Tempo | Quest | Boss |
|---|---|---|---|
| The Cratered March | 104 to 108 | Bring down the thrones | The Siege Beast |
| The Gallows Fair | 122 to 128 | Thin the fairground crowd | The Puppet Master |
| The Star Works | 130 to 134 | Bring down the thrones | The Star Smith |
| The Burning Palace | 138 to 142 | Light the three braziers | The Royal Family |
| The Crater Throne | 172 to 180 | Bring down the thrones | The Star King |

### The Rune Engine

The floor is a sequencer. A line sweeps over it, red runes burst when it reaches them, and runes you walk over turn gold and fight for you. Proposed, not yet approved: the design is `sketches/rune-engine/design.md`.

| Realm | Tempo | Quest | Boss |
|---|---|---|---|
| The Long Hall | 120 to 124 | Rewrite the bar | The Old Locomotive |
| The Quiet Works | 126 to 128 | Light the three beacons | The Regulator |
| The Toy Vault | 134 to 140 | Rewrite the bar | The Block Dragon |
| The Hammer Pits | 138 to 142 | Sound the war drums | The Press |
| The Engine Heart | 156 to 164 | Rewrite the bar | The Engine |

### The Last Night

The sun is gone and you carry the last flame. It burns down as you walk, you relight it at pyres, and in the dark something bites on every bar. When the Night falls, the sun rises. Proposed, not yet approved: the design is `sketches/last-night/design.md`.

| Realm | Tempo | Quest | Boss |
|---|---|---|---|
| The Lightless Village | 104 to 110 | Bring back the light | The Lamp Eater |
| The Hollow Wood | 122 to 126 | Guide the wisp through the wood | The Shepherd of Shades |
| The Sleepers' Field | 128 to 132 | Bring back the light | The Lullaby |
| The Watchers' Wall | 140 to 146 | Sound the war drums | The Last Watchman |
| The Sun's Grave | 156 to 170 | Bring back the light | The Night |

## Enemies

Every realm has its own creatures, one for each role. The weaker the role, the more come at once and the less XP they drop. A realm can also have roles that live nowhere else.

| Role | Comes in | Follows | Move | Plains example |
|---|---|---|---|---|
| Swarmling | Packs of 7 | Beat | Rushes in, dies in one hit | Runt |
| Footman | Groups of 3 | Beat | Hops toward you | Goblin |
| Charger | Alone | Snare | Locks a line, then charges down it | Boar Rider |
| Shooter | Alone | Melody | One shot per note | Goblin Slinger |
| Crusher | Alone | Bass | Slams the ground in a big ring | Goblin Brute |
| Drifter | Pairs | Hats | Flies over every gap, then swoops down a line | None. An Ash Crow on the Broken Stair |

**Golden elites are the mini bosses.** One at a time, about every minute in every realm, a crowned golden charger, crusher or shooter comes for you. It has the health of a small boss, is hard to push back and attacks bigger. It always drops a small chest, pale and floating so nobody mistakes it for a boss's heavy gold one. The three wardens of the Crypt are just as tough and drop one each.

### Bosses

Bosses felt alike because their marks on the ground were the same few circles, lines and shots, and because every one of them did the same thing with its body: squash a little, shake, and spring back. Rules for a boss:

- **One signature attack nobody else has,** which comes from what the creature is and uses its arena.
- **A motion for every attack.** Parts of the body wind up during the call, strike on each answer and recover after. The marks say where, the body says what.
- **One clear change at half its health,** for good. The boss stops for one call and one answer, something breaks on the downbeat, and from then on it fights, moves or looks different. The fight does not get longer or harder for it.
- **The next note is always the clearest.** When an attack marks several places, the ones that come later are drawn fainter. This holds for shots too, and for two bosses that attack together.
- **A mark never lies.** A boss that dashes twice in one attack starts the second lane where the first one ends.
- **Anything in the air is hard to hurt.** The Dragon takes a tenth of the damage while it flies.

All 70 bosses work this way.

| Boss | Signature attack | At half its health |
|---|---|---|
| The Goblin King | Swings his mace all the way round, one half and then the other | His crown falls off, and he stamps on both beats |
| The Stone Giant | Pounds the summit until snow comes down in rows across the arena | His left arm breaks off, and the rows come from the far side |
| The Lich | His three skulls and his staff build a cage: two bars, two across, then the inside | Lets go of his staff, stops walking and appears somewhere else for each phrase |
| The Twin Wraiths | One twin's scythes cut a ring round you, the other's cut the middle | They circle you, always on opposite sides |
| The Dragon | Flies the length of its throne and burns the lane one wingbeat at a time | Never lands again, and its breath sweeps |
| The Living Stair | Lays itself out as a stair in which every other step gives way | Its tail breaks off, and the rest is quicker |
| The Pale Widow | The widow steps off the bow, lands on you and hauls her ship in | The masts come down, and the hulk sails round the harbour |
| The Bellkeeper | The bell rolls a wave outward in three rings | The bell cracks, the chains fall, and the wave comes inward |
| The Moon Moth | Its wings cover the moon, and only one wandering spot of moonlight is safe | The eyes on its wings, shut until then, open wide, and it darts from side to side |
| The Seraph | Its five eyes draw a star across the summit, then the heart burns | A ring breaks away, and the wheel of beams turns the other way |
| The Barker | Spins a wheel of fortune: every other slice, then the rest | A stilt snaps, and he lands hard at the end of every hop |
| The Glitter Swan | Skates once round you, then straight through the middle | Its mirrors fly around it, and it begins to glide |
| The Thousand Masks | Looks both ways at once and turns like a lighthouse | The laughing face falls off, and it turns the other way |
| The Head Cook | Lobs a dumpling that bounces after you, once on every note | The cauldron slides over his eyes, he boils over, and the dumpling comes twice as often |
| The Mad Queen | Conducts one note from each of the other four, then her own | Her crown falls, her gown opens, and she begs for one more song |
| The Walking Stack | One cone of sound that opens wider on every note | Its top box falls off and keeps blasting from the ground |
| The Moss Tortoise | Pulls in, spins, rolls at you and bounces off the wall | The village slides off its back, and it starts to charge |
| The Deep Bat | Its wings close on you like clapping hands, outside first | Its ears fold flat, it drops low and swoops |
| The Cannon Rooster | Turns his back and fires his tail; every shot kicks him a step away | His big barrel bursts off, and the rest fires confetti |
| The Collector | His scales tip to the side you stand on, then weigh the middle | A pan breaks off, the songs roll out, and he comes to take them |
| The Grand Marshal | Strolls with the crowd pressing in: stay in step beside him | His parasol is torn away, and he strolls at you |
| The Card Sharp | Lays four cards round you and turns them in a shuffled order | His deck scatters, he folds himself thin and dashes |
| The Wild Upright | Slides sideways across you, biting the ground before its keys | Its lid flies off, and it leaves the rails |
| The Smoke Cat | Runs through you, and its smoke burns the way back | Its collar snaps, it swells into loose smoke and lashes its tail |
| The Bandleader | Sweeps two red spots across the stage | The shadows of his band walk off, and he duels you alone |
| The Dust Elephant | Ears to the sides, trunk in front, then the foot | The dust blows off his bones, and you can stand against his legs |
| The Hornbill Judge | Points again and again; every beam stays, then the gavel | His wig falls off, and he hops down and pecks |
| The Termite Mother | Her soldiers march out in a widening square | Her litter breaks, and she fights from the floor where she lies |
| The Locust King | One cloud bursts, and every part bursts again | Half his locusts leave him, and what is left bows |
| The Withered One | Three roots come in from the wall and meet where you stood | Its dead crown breaks off, it pulls up its roots and comes |
| The Stone Condor | Glides over you, its swept wings a chevron on the ground | A wing cracks and folds, and it hops where it glided |
| The Toll Bull | Charges into the wall and sticks there by the horns | A horn stays in the wall: he stops short and stamps |
| The Silent Float | Marches its two rows down a street that turns a corner | The nails fly out, the mouth falls open, and it runs away |
| The Obsidian Jaguar | Lands, bursts into shards, and the shards come back | Its tail shatters for good and the gold cracks blaze |
| The Silent King | Counts the days round his calendar, and ends the year in the middle | He stands up; the calendar stays on the throne and is counted there |
| The White Elk | His antlers grow along the floor and close round you | An antler snaps and hangs: that side reaches half as far |
| The Cold Smith | Draws a blade out longer with every blow, then quenches it | His hammer head flies off, and he blasts with his bellows |
| The Wolf Mother | Snaps at your heels, so the only way is toward her, then bites | She goes on three legs, stops leaping and howls |
| The Aurora Whale | Lays one long wave of light across the ice | Her horn breaks off, she rolls belly up and breaches |
| The Old North Wind | Lays a hand of frost on the ground: palm, fingers, fist | He straightens and looks up, and leaves his ice behind |
| The Hermit King | Brings a claw down, then drags it through the sand after you | The top of his tower falls, and he sidles round you |
| The Eel Bride | Ties the knot: a loop each side of you, then pulls it tight | Her veil tears off, and her slams become lunges |
| The Dead Crew's Captain | Swings across on a rope and cuts where he passes | His peg leg snaps: he cannot leap, so he shoots |
| The Choir of Shells | The sound winds out of the shell in a spiral | One mouth cracks and falls silent |
| The Tide King | Calls the sea in over the whole hall, then strikes the last dry ground | His crown falls in the water, and he floods only your half |
| The Caravan | Throws its load behind you and charges you into it | The top of its tower slides off, and its flanks only kick |
| The Two Dancers | Take hold across you and turn, with you at the hub | The blade snaps and the cape is torn off, and both rush |
| The Rose Mantis | Reaps two crescents at arm's length: stand against her | Her petals fall, and her leaps become lunges |
| The Swallowed God | Lights lines through the shrine that do not turn with the floor | His head rolls off, and his steps wander |
| The World Serpent | A length of its back rises under you, along the turning floor | Its horns break off, its hood stays spread, and its head strikes |
| The Stone Chorus | Each stone sings to the next, and the notes draw a triangle | Their caps break off, and they stand round you |
| The Splinter | One beam goes in and splits into three where you stood | Three points break off, and its bursts are fewer and wider |
| The Vain Queen | The blow comes nearer from two mirrors, and the last one is real | Her hand mirror breaks, and she turns her back for good |
| The Ringing Colossus | Left fist, right fist, then his own head, which tolls | He takes his head off and swings it, and his rings open where it lands |
| Your Echo | Runs the way you ran, one note behind | The weapons fall from its back, and it stays on you |
| The Siege Beast | The throwing arm in front, then the weight behind | The arm snaps off, and the boar tosses and kicks |
| The Puppet Master | Lowers the cross of his strings on you, a plus and then a cross | The strings snap, the puppets drop, and he slaps with both palms |
| The Star Smith | Hammers stars into the floor and joins them up | His beard burns away, and his hot iron finds you exactly |
| The Royal Family | One lands where you stand, the other where you are going | Their capes burn off, and the second stays close to the first |
| The Star King | Four stars of his own fall around him, two near and then two far | Half his crown breaks off, and he walks at you |
| The Old Locomotive | Shunts onto the row of runes you stand in and runs it | Its chimney snaps off, and the steam comes out in one ring |
| The Regulator | Plays a bar of his own on the runes, column by column | His pendulum drops off, and he loses time |
| The Block Dragon | Throws its blocks in shapes of four squares | Its wings tumble apart, and the shapes have three |
| The Press | Two plates close on you in three steps and shut | The plates swing up like a lid, and it presses end on |
| The Engine | Two cogwheels on the floor turn against each other | Three pistons break off, and it limps round the middle |
| The Lamp Eater | Sets its lamp down in the dark, and bites what comes to it | The lamp breaks off, and it swallows the light |
| The Shepherd of Shades | Hooks you with his crook and pulls | The hook snaps off, and it is only a staff |
| The Lullaby | Sings a ring that spares you only if you lie still | What she was rocking falls, and she sings round herself |
| The Last Watchman | A web of cracks grows from his feet, spokes and rings | His drum splits and falls, and he beats the ground |
| The Night | The dark closes in stages until only the four fires are left | Its eye opens, and its crown of dead stars drops away |

## Breakables and power-ups

About eight breakables stand near you, and new ones appear out of view. Any attack you make close to one smashes it. They hop on the beat, so you can tell them from the scenery.

| Realm | Breakable |
|---|---|
| The Goblin Plains | Barrels |
| Stormpeak | Turquoise ice crystals |
| The Sunken Crypt | Clay urns |
| The Whispering Wood | Glowing orange mushrooms |
| The Dragon's Caldera | Lava pods |

Most hold nothing, and some hold a coin or two. The first one of a run always holds a power-up. After that one turns up about every 30 seconds if you smash what you pass, and never sooner than 16 seconds after the last. A power-up waits where it fell until you walk onto it, so you choose when to use it.

| Power-up | Shape | Effect | Lasts |
|---|---|---|---|
| Blast | Orange star | On the next beat, slays everything small in view, takes most of a crusher's health and clears enemy shots. Mini bosses lose 12% and bosses 5% | Once |
| Fury | Pink sword | 25% more damage | 10 seconds |
| Frenzy | Yellow lightning bolt | Two more attacks in every bar for each weapon | 10 seconds |
| Swiftness | Blue wing | 30% faster | 10 seconds |
| Aegis | Violet shield | Nothing can hurt you | 5 seconds |

A ring around you and a badge at the bottom of the screen show the time left. No power-up is red, because red always means an enemy attack.

## Music

A set is one genre: three travel tracks and a boss track, with their key, tempo and attack steps. The night starts as a calm warm-up and gets faster and harder in every realm. Each quest step moves you to the next travel track. Every track has its own arrangement, so it builds, drops and breaks down instead of looping.

| Realm | Genre | Travel tracks | Boss |
|---|---|---|---|
| The Goblin Plains | House | Organic, lo-fi, progressive | Tribal |
| Stormpeak | Dubstep | Deep, melodic, riddim | Brostep |
| The Sunken Crypt | UK garage | 2-step, future garage, speed garage | Bassline |
| The Whispering Wood | Jungle | Atmospheric, ragga, darkcore | Amen jungle |
| The Dragon's Caldera | Drum and bass | Liquid, jump-up, techstep | Neurofunk |
| The Broken Stair | Breakbeat | Progressive, nu skool, big beat | Acid breaks |
| The Cloud Harbour | Trance | Uplifting, balearic, progressive | Tech trance |
| The Storm Temple | Techno | Hypnotic, dub, peak time | Hard techno |
| The Shattered Moon | Psytrance | Full-on, progressive, forest | Night psytrance |
| The Gates of Dawn | Happy hardcore | Piano, breakbeat, trancecore | Freeform |

A run loads only the sets of its own level.

- **The warm-up is played by hand:** plucked strings, wooden flutes, hand drums, warm keys and an upright bass. It has no brass.
- **On a climb the track follows the ground.** It is calm while the island holds, builds while it cracks and drops as it falls.
- **Tracks are mixed like a DJ set.** The walk to a boss thins the track into a tense build, and the boss arrives on the drop. A wounded boss moves the track into its second half.
- **Your attacks play the track.** Each weapon follows one part of the current track, so it lands with that part: Hammer on the kick, Staff on the snare, Bow on the hats, Axes on the later hats, Ward on the bass, Tome on the hook. More attacks per bar fill in the less important notes of the same part.
- **Enemies play it too.** Chargers call on the snare, crushers on the bass, shooters and bosses on the hook.
- **Every realm's enemies sound like its music.** Each set has its own charger, shooter, crusher and boss sounds, made from that genre's drums, basses and hook instruments and always in the key and mode of the current track. In every realm shooters are light and high, chargers medium and snappy, crushers heavy and low, and the boss is the fullest of all. The answer uses the same lead sound and notes as its call, but lands harder. None of them use brass.

| Realm | Shooter | Charger | Crusher | Boss |
|---|---|---|---|---|
| The Goblin Plains | Plucked strings, log drum | Low cellos, toms, conga | Didgeridoo, timpani, giant drums | Goblin choir, ocarina, claps, war drum |
| Stormpeak | Zither, icy bells | Cellos, dub snare, growl | Wobble bass, deep kick | String stabs, growl, war drum |
| The Sunken Crypt | Vibraphone, harp, rim clicks | Electric piano stab, organ bass, garage snare | Pipe organ pedal, warped bass, house kick | Organ chant, warped bass, war drum |
| The Whispering Wood | Marimba, bongo, harpsichord | Piano and strummed strings, break snare | Low marimba, reese bass, break kick | Two voices in harmony, harpsichord, break snare |
| The Dragon's Caldera | Short violins, piano | Steel snare, cellos, neuro bass | Reese bass, giant drums, low cellos | Choir, short violins, neuro bass, crash |

- **Weapons never bury the track.** One weapon at a time plays its full sound for two bars and the rest only tick. Higher levels sound fuller, and an evolved weapon has a signature sound.
- **The music leads.** Weapons and effects start at 60% in Settings, and enemy calls and hits push the music down less. Each set has its own level for enemy sounds, so a full crowd stays under the music in every realm. At 100% it is about as loud as the music.
- **How you play changes the mix:** killing fast makes the drums busier, moving adds running hats, not getting hit adds a second melody, and low health brings a heartbeat and muffles the hook.

## Your character

Every item changes how you look. Evolved weapons are divine, and each evolution turns the hero closer to a god.

You choose a hero before each run. The game remembers the last one, and Go again keeps it.

| Hero | Health | Speed | Starts with | Special |
|---|---|---|---|---|
| The Wanderer (placeholder name) | 100 | Usual | Runic Hammer | None. The steady one |
| Vesper, the Unbound | 70 | 15% faster | Soul Lantern | Floats over water |
| Orin, the Deserter | 140 | 10% slower | Thunder Spear | Half damage after standing still for one bar |
| Tansy, the Last Dance | 90 | 8% faster | Moonblade | 4% more damage for each bar she keeps moving, up to 32% |
| Osric, the Song Keeper | 85 | 6% slower | Bone Flute | Four cards to choose from on every level up |
| Remy, the Stand-In | 75 | 8% faster | Shadow Twin | Half as much damage again for one bar after a near miss |
| Oda, the Seed Keeper | 125 | 5% slower | Grasping Roots | A gem that lies for 4 bars is worth half as much again |
| Ixa, the Hawk of the Heights | 85 | 12% faster | Raven Flock | The first hit on an unhurt enemy does double damage |
| Neve, the Quiet Winter | 105 | Usual | Frost Orb | When hurt, everything near freezes for a bar, once in 8 bars |
| Ysolde, the Red Thirst | 75 | 10% faster | Serpent Whip | Every 14 kills heal 3, potions give half |
| Twain, the Unfinished | 90 | Usual | Moon Glaive | Every fourth attack of each weapon happens twice. |
| Pim, the Last Jester | 90 | 5% faster | Starfall | Gold worth half as much again, 8% more critical hits. |
| Corrin, the Deep Diver | 125 | 8% slower | Tidal Horn | Water never slows him, and shallows heal him. |
| Brunna, the Runesmith | 135 | 10% slower | Rune Mines | Power-ups last half as long again |
| Aurel, Child of Dawn | 65 | 8% faster | Sun Lance | Rises once in each run with half health |

### Freeing a hero

Every hero but the Wanderer is held captive in a level. "Choose your hero" shows them as a dark shape named "???", and says in a sentence or two where they are held and what must be done. If a weapon is needed it shows that weapon, and if their level is still closed it says which level to beat first.

No two levels in a row free their hero in the same way.

| Level | Hero | Realm | How |
|---|---|---|---|
| 1 | Vesper | The Sunken Crypt | Break the cracked wall and stand beside her |
| 2 | Orin | The Storm Temple | Stay on the slab while the island falls |
| 3 | Tansy | The Hedge Masque | Dance around her for four bars without standing still |
| 4 | Osric | The Bass Caves | Find his three lost pages, 15 to 34 units away, and bring them back |
| 5 | Remy | The Rooftop Club | Beat the golden Doorman, then take Remy the key |
| 6 | Oda | The Termite City | Cut the dead roots: **Moonblade** |
| 7 | Ixa | The Feather Avenue | Break three stone masks. A thread of light runs from her to each |
| 8 | Neve | The Aurora Fields | Melt the ice: **Dragon Staff** |
| 9 | Corrin | The Coral Cathedral | Stand in the water beside his diving bell for two bars of high tide |
| 10 | Ysolde | The Serpent's Gut | Slay 20 enemies within 11 units of her coffin |
| 11 | Twain | The Bell Hollow | Hold two stones at once: **Shadow Twin**. Your shadow holds the one you leave |
| 12 | Pim | The Burning Palace | Of three boxes, stand by the one that jumps on every beat for a bar. A wrong one lets out a pack, and the key moves |
| 13 | Brunna | The Hammer Pits | Break the iron: **Runic Hammer** |
| 14 | Aurel | The Watchers' Wall | Let your flame go out and sit beside her for three bars |

- **A weapon that is needed** is one you can already have: open from the start, or the prize of an earlier level. It only has to be carried, at any level, evolved or not. Eight of its blows within 6.5 units open the roots, the ice or the iron. Levels 1 and 2 never ask for one.
- **Without it,** a message shows the weapon and where to get it whenever you come near. Pick it up later in the same run and the hero can still be freed.
- **In the realm** the place glows, and brighter when you come within 14 units. A small sign then says what to do and how far you are. The compass never points there, and Vesper and Orin have no sign.
- **The reward is the same for everyone:** the chains strain on the beat, they snap, the hero rises, the fanfare plays and the name appears. A hero is yours from that moment, even if the run is lost.

### Vesper, the Unbound

A wraith the Lich chained up. She is a slim hooded ghost with a cracked white mask, glowing teal eyes and broken chains on her wrists. Her torn robe fades to mist, and she has no legs. She is pale blue and teal, so nobody mistakes her for the purple Twin Wraiths. Weapons and relics show on her as on anyone.

- **Water does not slow her.** Over deep water a ring around her drains for 3 seconds. After that every beat costs 7 health, until she is over land or shallows again. Aegis protects her and a Phoenix Feather brings her back.
- **Walls stop her** like everyone else. Enemies wait for her on the shore.
- **Her Soul Lantern works from the start,** even if you have not unlocked it. Its pair, the Hourglass, can also turn up in her runs, so she can evolve it. Other heroes still have to earn both.

### Finding her

She is held in the Sunken Crypt. One wall at the edge of the map has faint teal cracks.

1. Attack beside the wall and it breaks. The rock behind it sinks into a small cell.
2. Stand with her for two bars. The chains strain on every beat.
3. The chains snap, she rises, and the longest fanfare in the game plays for three bars while everything but effects steps back.

She is yours from that moment, even if the run is lost, and her cell never appears again. The cell is in a new place for each map seed. Resetting progress locks her again.

### Orin, the Deserter

A gilded guard who would not shut the night out. The Seraph broke his wing and buried him for it. He is a broad bronze knight with a cracked mask and one wing. Stand still for one bar and a bronze ring closes around him: he takes half damage until he moves.

He is buried in the Storm Temple, on the second island. One stone slab does not fall with the ground around it. Stay on it while the rest of the island falls, and it breaks open. Stand with him for two bars to free him, and he carries you to the path ahead. The fall costs you nothing. As with Vesper, he is yours even if the run is lost.

### Aurel, Child of Dawn

A small child of faceted gold with ember hair and a feather cloak. She sleeps in the dark among four cold fires at the Watchers' Wall. **First Light:** once in each run she rises again with half health, beside anything a Phoenix Feather does.

### Tansy, the Last Dance

The one guest who never stopped, because she feared what she would remember if she did. She is a slim faun with a copper ponytail, a ragged ribbon dress and bells on her ankles. Each bar she keeps moving adds 4% damage, up to 32%, and a copper ring shows how much. Standing still for a beat takes it all away, so the hush costs her the bonus: stop late and start early.

She is bound to the dance in the Hedge Masque. Her bars only fill while you move inside her ring, 6.5 units wide, and run back while you stand still. A hush in between costs you either the bar or the eye's damage.

### Osric, the Song Keeper

He wrote down every song before the Collector came, and hid in the caves with the only copy. He is a small bent man of faceted parchment and brown wool, with a beard that is mostly ink and spectacles that glow. He is slow, and he thinks before he moves: every level gives him four cards to choose from, not three.

The Collector caught up with him in the Bass Caves, chained him there and threw the pages about. The pages you carry circle around you, and he takes one back on each beat.

### Remy, the Stand-In

He was told to wait in the wings and never go on. He is a quick, thin figure in a coat too big for him, half his face painted white, with a shadow that is always a little ahead. When a called attack lands within 2 units of him and misses, he does half as much damage again for one bar, and a teal ring shows it draining.

He is locked in a cage in the wings of the Rooftop Club. The Doorman is a golden crusher of the realm with the health of a mini boss. He stays near the cage and carries the key instead of a chest.

### Oda, the Seed Keeper

She walked ahead of the hunger for forty years, and picked up one seed of everything it was about to eat. She is broad and calm, in a cloak of dry leaves, with a basket on her back. A gem that lies on the ground for 4 bars is ripe: it grows, and is worth half as much again to her. So she waits and lets things come to her.

The dead roots under the Termite City have grown over her, and only the Moonblade, shaped like a sickle, can cut them.

### Ixa, the Hawk of the Heights

She hunted the King's messengers until he caught her in mid-leap. She is lean and quick, in a cape of copper feathers with a bird's mask pushed up on her brow. Where Oda waits, Ixa goes to meet it: the first hit on an enemy that is still unhurt does double damage.

She stands turned to stone in the Feather Avenue, held by the King's three masks. Each takes six blows of any weapon.

### Neve, the Quiet Winter

The Wind's lost daughter. She did not melt. She walked away, because his grief was colder than any winter, and hid in the one place he never looks: straight into his own face. She is small and still, in a coat of white facets with a tear of blue ice on a string. **Cold Comfort:** when an enemy hurts her, everything within 7 units freezes for one bar. Bosses are only chilled. A pale blue ring fills over the 8 bars it needs to come back.

She is frozen in a block of ice in the Aurora Fields, and only fire melts it.

## Look

A colourful low-poly fantasy world at night, lit like a rave. Models stay very simple for now. The effort goes into light beams, glowing runes, spell trails and particles, all moving with the beat.

The interface is stained glass lit from behind, cut into the same hexagons and sharp facets as the ground. Dark lead separates the panes, and each item's colour fills its glass. Amber marks the main action and cream lead the pane you are on. The glass brightens on the beat, as much as Flash strength allows and never with Reduced motion.

## Between runs

- **Main menu:** a living scene behind the title, showing the five realms of the Dragon's Road. Your chosen hero stands there, wearing what you had on your last run if that hero ran it. Each menu page moves the camera, and starting a run dives into the world.
- **How to play:** six pictures shown on the first visit: pick a hero, steer, choose cards, evolve, quest to boss, step out of red marks. Skip leaves it, and a link on the main menu opens it again.
- **Before a run:** Play opens "Choose your hero", then "Choose your level", then the run begins. Both remember your last choice, and Go again skips them. Each level shows its realms in order and its two prizes, and stays closed until the level before it is won. A new level appears there by itself.
- **Settings:** volumes for everything, music, weapons and effects, screen shake, flash strength, reduced motion, run timer.
- **The Codex:** a window for every weapon, item and evolution. Locked ones show as a dark silhouette named "???".
- **Bestiary:** every enemy and boss, with how many you have slain. Ones you have not met are silhouettes named "???".
- **Shop:** spend gold from runs. You can refund everything for free, except a resurrection you have used.

| In the shop | Each level gives | Levels | Price |
|---|---|---|---|
| Boosts | A little more damage, health, reach, speed, XP or gold | 5 or 10 | 40 to 310 |
| Reroll | One more use in every run | 5 | 90 to 185 |
| Skip | One more use in every run | 5 | 50 to 105 |
| Banish | One more use in every run | 5 | 80 to 165 |
| Bigger pack | One more weapon and one more relic | 2 | 4,000, then 10,000 |
| Resurrection | One held, used up when you rise | 3 held at most | 1,200 each |

All prices are in `src/profile/prices.ts`. A run that wins a level brings about 350 to 600 gold, and one that ends in the second realm about 90.

**Resurrections.** When you fall with one in hand, the game stops and asks: rise again, or end the run. You rise on the next beat with half your health, enemies near you are thrown back, and you have Aegis for about 3 seconds, until a beat. A Phoenix Feather and Aurel's First Light go first. If you fall with the ground on a climb, you rise on solid ground ahead.

Deeds unlock weapons and items. Gold never buys those. You keep your gold when you die.

## Workshop

A developer-only page at `/workshop.html` while the dev server runs. It shows every model in 3D, plays every sound, and has a track listener with sliders. Notes are saved to `workshop/notes.json`. It is never part of the published game.

## Parked for later

Design only. Build these once level one feels right.

- **More ways to unlock:** items hidden in levels to be found, and more kinds of guards for captives.
- **More levels with different game loops, not reskins.** Ideas: The Siege (defend a gate and build between songs), The Endless Descent (small rooms, choose the next door), The Great Hunt (one giant boss roams the map from the start).
- **More heroes**, each hidden in a level of their own.
- **Items that change the land**, such as freezing water to walk on it.
