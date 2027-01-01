# Play notes, January 2027

What the owner asked for after playing about four levels, and where it stands.

| Note | State |
|---|---|
| Level 3: clear, shorter, five different objectives | Done, on `main` |
| Reroll, skip, banish, two slot upgrades, resurrections | Done, on `main` |
| Hints for hidden heroes, different rescues, weapon locks | Done, on `main` |
| Bosses: more attack animation, more unlike each other | Levels 1 to 3 on this branch, see `boss-signatures/handover.md`. Later levels not started |
| Level 4, The Smugglers' Run: the owner could not tell how to make the lamps appear | Not started. They come on a 32-bar timer and the game never says so. Show when the next lamp comes, and give its five realms different objectives |
| Each realm of a level has its own objective | Done for level 3. Still one objective five times: The Stairway to Dawn, The Smugglers' Run, The Midnight Quarter, The Green Return, The Stone Carnival, The Road of the North Wind. The owner's verdict on level 3 decides the pattern |

Small things left:

- `sketches/checks/revel.ts`, `smugglers.ts` and the other finish checks that break a cracked wall import `breakCellWall`, which the new rescues removed. Bring them up to date.
- The workshop page does not start: "Cannot access 'everyWeapon' before initialization". It was so before this work.
- The new rescues and objectives have been played by scripts only. Nobody has listened to their sounds.
