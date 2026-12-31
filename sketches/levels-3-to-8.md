# Levels 3 to 8 at a glance

*Proposed.* Designed together on 2026-12-31 while the owner was away. Nothing here has been heard, played or approved by the owner.

| | Id | Name | The twist in one sentence | Five genres, in order | Weapon and relic | Hero | Final boss |
|---|---|---|---|---|---|---|---|
| 3 | `endlessRevel` | The Endless Revel | When the music stops, stand still, and the party is rebuilt around you. | Funk, disco, UK funky, club, new-wave garage | Moonblade, Swift Boots | Tansy: hits harder the longer she keeps moving | The Mad Queen |
| 4 | `smugglersRun` | The Smugglers' Run | The slain drop songs: carry as many as you dare to the signal lamp before it goes out. | Dancehall, reggae, dub, soca, ska | Bone Flute, Scholar's Quill | Osric: chooses from four cards at each level | The Collector |
| 5 | `midnightQuarter` | The Midnight Quarter | Fight inside the moving spotlight, where your blows count most and everyone comes for you. | Second line, electro swing, boogie-woogie, swing, jazz | Shadow Twin, Wanderer's Cloak | Remy: a near miss makes him hit half as hard again for one bar | The Bandleader |
| 6 | `greenReturn` | The Green Return | What you slay turns the ash around it green, and the ash creeps back. | Amapiano, Afrobeat, gqom, soukous, kuduro | Grasping Roots, Troll Blood | Oda: gems she leaves lying ripen and are worth more | The Withered One |
| 7 | `stoneCarnival` | The Stone Carnival | Wake stone dancers, lead them in a line, and close the line in a ring round what you want to break. | Cumbia, reggaeton, samba, baile funk, salsa | Raven Flock, Hunter's Eye | Ixa: the first hit on an unhurt enemy counts double | The Silent King |
| 8 | `northWindRoad` | The Road of the North Wind | On the drop a gale blows one way over the whole map: get upwind before it, then ride it or shelter from it. | Synthwave, electro, trap, future bass, footwork | Frost Orb, Frozen Tear | Neve: when she is hurt, everything near her freezes | The Old North Wind |

What the feet do: 3 stop in the right place, 4 out and back, 5 stay with a moving light, 6 go where the land is dead, 7 draw loops, 8 wait upwind, then run.

Designs: `endless-revel`, `smugglers-run`, `midnight-quarter`, `green-return`, `stone-carnival` and `north-wind`, each with a `design.md`.

## Rules all six share

- **Units and pace.** The hero walks 12 units a second. Bars are bars of the song clock. A twist's clock starts at the first bar line that is a multiple of 8 after the realm begins, so its phases fall on the phrases of the tracks. Before that it is in its first phase. Bar 1 is the first bar of a cycle.
- **The twist clock runs by itself.** It does not read the audio. At each change of phase the twist sends a `phase` event with `quiet`, `build` or `drop`. The mixer answers for as long as the phase lasts: quiet takes the drums to 40%, build opens a filter from low to full, drop is the full track. It stops in a pause like everything else.
- **It keeps running in the boss fight,** where the clock starts again on the bar the boss arrives. Each design says what changes there. It rests once the boss is dead.
- **Numbers not written here** (how many creatures, gem worth, gold, when each role appears) are those of level 1's realm in the same place. Mini boss health is level 1's in the same place plus a tenth. Every realm's quest is `twist` with three steps, so each step moves on to the next travel track.
- **Boss health** by place: 1,100, 2,700, 7,000, 12,500, 24,000. Touch and strike damage as level 1's boss in the same place.
- **Calls.** A twist's own hazards are called one bar ahead. While one is called, the crowd calls at most one pattern, so there are never more than two.
- **No cue by sound or colour alone.** Every phase also has a shape on the ground and a word in the hint.
- **Red means an attack**, from an enemy or a called hazard. Lamps, songs, lanterns, green ground and wind use their own colours.

## How boss phrases are written

`hero` is where the hero stands when the note is called, `boss` where the boss stands. `n` counts the notes of the bar from 0, and `last` is the final one. All sizes are in units and all angles in radians.

- **circle r at P**: a slam of radius r. **leap r at P**: the same, and the boss lands there.
- **beam**, **dash** or **shot L x W to A**: a line from the boss, L long and W wide, toward A. "Turned a" adds an angle.
- **starburst k, turn t**: k shots all round the boss, turned by t for each note.
- A phrase lasts one bar of calls and one of answers. A boss takes its phrases in the order written. "Below half" phrases join the round when half its health is gone.
