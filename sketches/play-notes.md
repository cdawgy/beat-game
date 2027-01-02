# Play notes, January 2027

What the owner asked for after playing about four levels, and where it stands.

| Note | State |
|---|---|
| Level 3: clear, shorter, five different objectives | Done, on `main` |
| Reroll, skip, banish, two slot upgrades, resurrections | Done, on `main` |
| Hints for hidden heroes, different rescues, weapon locks | Done, on `main` |
| Bosses: more attack animation, more unlike each other | Levels 1 to 3 finished, see `boss-signatures/handover.md`. Later levels not started |
| Level 4, The Smugglers' Run: the owner could not tell how to make the lamps appear | Not started. They come on a 32-bar timer and the game never says so. Show when the next lamp comes, and give its five realms different objectives |
| Orin and Vesper are too hard to find, even with the hint on the hero screen | Parked on 2 January, to be designed with the owner. See "Finding Orin and Vesper" below |
| Each realm of a level has its own objective | Done for level 3. Still one objective five times: The Stairway to Dawn, The Smugglers' Run, The Midnight Quarter, The Green Return, The Stone Carnival, The Road of the North Wind. The owner's verdict on level 3 decides the pattern |

Small things left:

- `sketches/checks/revel.ts`, `smugglers.ts` and the other finish checks that break a cracked wall import `breakCellWall`, which the new rescues removed. Bring them up to date.
- The workshop page does not start: "Cannot access 'everyWeapon' before initialization". It was so before this work.
- The new rescues and objectives have been played by scripts only. Nobody has listened to their sounds.

## Finding Orin and Vesper

The owner looked for Orin and could not find him, and says the same of Vesper. Both should be a little more obvious. How to show it in the game is not decided.

What the game shows today:

- Neither has a sign in the realm. Every other captive hero has one.
- **Orin:** nothing marks the slab for the first 16 bars on the second island. Then it is only the patch without cracks. The lit path leads the player away from it, and the ground around it falls about halfway through, which cuts it off.
- **Vesper:** one wall at the edge of the Sunken Crypt has faint teal cracks. It breaks when the hero attacks within 4.6 units of it.

Ideas to talk about, none chosen:

- Chains or a faint bronze glow on Orin's slab from the moment the player reaches the island.
- Brighter cracks on Vesper's wall, which pulse on the beat when the player is near.
- The small sign the other heroes have, shown within 14 units.
- A sound from the captive that grows louder as the player comes closer.
