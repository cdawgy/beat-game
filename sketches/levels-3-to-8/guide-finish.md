# Guide: finish one level

The music, the art and the twist of the level are merged. You make it whole. Read the level's `design.md`, "Add a hero" and "Add a level" in `README.md`.

- **Hero:** the rules of the bonus exactly as the design says, with the smallest hook in shared rules, working in every level. The file in `src/world/heroes/`, its list line, the workshop's hero list.
- **Hiding place:** `hiddenHero` in the level, the twist's `opensCell`, and any state it needs. No hint anywhere.
- **Unlocks:** `prizes`, the deeds in the weapon's and relic's `rules.ts` as the design says, and the feat if there is one.
- **The level:** take away `isUnfinished` so that it appears, in its place in the order of `src/world/levels.ts`.
- **Every list outside the rules** that names realms, bosses, creatures or genres: title scene, bestiary, workshop, music list. The type check finds some. Look for the rest.
- **Documents:** a short section for the level, its hero and its music in `DESIGN.md`, and the new unlocks in its tables.
- **Check:** `npm run build` passes. `browser.mjs` runs clean for all five realms and all five bosses at desktop size and for realm 1 with `--phone`. Level 1 is unchanged: `node sketches/heavens/checks/run.mjs ../../checks/levelOne.ts` (18 seconds, no lock) prints the same ten lines before and after your work.

Then read the whole level's design once more against the code and list everything that is missing or different. Fix what is small. Report the rest plainly.
