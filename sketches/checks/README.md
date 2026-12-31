# Checks (throwaway helpers; they need `node_modules`, the cached headless Chromium and `~/.cache/chrome-libs`)

Run each through the heavy lock, from the worktree it should check: `flock ~/.cache/beat-game-heavy.lock node sketches/checks/...`
`browser.mjs "level=dragonRoad&realm=2" ["level=dragonRoad&realm=3&boss" ...] [--seconds 15] [--shot file.png] [--phone]` plays each address. No port is opened: Vite runs in middleware mode and the tool answers the browser's requests for `https://game.test` itself.
One realm takes about 40 s; for several use `--seconds 5`. Software drawing is slow, so the game moves only a few seconds: the line says how many, and the frame time is not a phone's.
It exits 1 on a console error or warning (also Strudel's logged errors), a page or request error, a missing file, a run that never advances, or if the level or realm asked for is not the one shown (a prototype level cannot be opened). `--shot` with several queries writes `file-1.png`, `file-2.png`.
`music.mjs <genreFolder> ["<more>"] [--suggest]` checks the four tracks of a genre in `genreList.ts`, used by a realm or not, in about 20 s. `--suggest` prints `groove` lines to paste into `set.ts`.
It exits 1 on a score that does not compile, a groove that `checkGroove` rejects, an unknown sound or a page error. `silent`, `far from a recording` and `out of key` are for you to judge.
`busiest bar` counts the notes that start in one bar with every fury, moving and flow layer on. After the scores' loading changes, adjust `gameScores` at the top of `inPage.js`.
`node sketches/heavens/checks/run.mjs ../../checks/oda.ts 20 1 2 3` looks for Oda in The Green Return on purpose, and tests her ripening gems. The first number is how far from the wall the player waits.
`node sketches/heavens/checks/run.mjs ../../checks/revel.ts` proves what finishes The Endless Revel without a browser, in about 10 s: Tansy's bonus, her hidden wall, `neverCaught`, the two unlocks and a whole run won and recorded.
`node sketches/heavens/checks/run.mjs ../../checks/smugglers.ts` proves what finishes The Smugglers' Run without a browser, in about 20 s: Osric's cards and his hidden wall on five seeds, `fullSack`, the two unlocks and a whole run won and recorded.
`node sketches/heavens/checks/run.mjs ../../checks/midnight.ts` proves what finishes The Midnight Quarter without a browser, in about 15 s: Remy's near miss, his hidden wall, `cleanSolo`, the two unlocks, the Smoke Cat's last ring and where the boss chests fall.
`node sketches/heavens/checks/run.mjs ../../checks/stoneCarnival.ts` proves what finishes The Stone Carnival without a browser, in about 10 s: Ixa's bonus, her hidden wall on five seeds, `grandRing`, the two unlocks and a whole run won and recorded.
`node sketches/heavens/checks/run.mjs ../../checks/neve.ts` proves what finishes The Road of the North Wind without a browser, in about 11 s: Cold Comfort, her hidden wall, `longRide`, and where a chest falls.
