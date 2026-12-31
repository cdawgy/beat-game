# Guide: the music of one level

You make five genre sets for one level: 15 travel tracks, 5 boss tracks, enemy voices and the breakables' sounds. Read the level's `design.md` (Realms, Music, Sounds, Breakables), "Add a music genre" in `README.md`, "Music" in `DESIGN.md` and "Taste" in `.claude/skills/create-level/music-sketches.md`.

**You own:** new folders `src/music/genres/<genre>/`, one line each in `genreList.ts`, the `set:` and `smash:` lines of the level's five realm files, and new sounds in `src/music/smashSounds.ts`. A new shared instrument goes in a new file in `src/music/instruments/` and only if two of your tracks need it. Leave `compileScores.ts` and `main.ts` alone.

**Learn the language first:** read all of `src/music/instruments/*.strudel`, then two finished genres that are nearest to yours (`house` and `garage` for warm four-on-the-floor and swing, `jungle` for breaks, `dubstep` for half-time). Use the same helpers and the same section names.

**What makes a track pass:**
- The genre is clear from its drums and bass alone. Use the kick and snare steps in the design. Four tracks of a set differ in drums, bass and hook, not only in chords.
- A tune worth remembering in the drop, carried by a real recording. Synths are for bass. Brass is rare, and only where the design names it.
- Something changes every 4 or 8 bars. Every track has all the sections the others have, and an own `second` and `switchUp`.
- Key, mode, tempo and swing are those in the design. Notes stay within 9 semitones of a recording.
- `groove` lists what the track really plays, loudest first: take it from `music.mjs --suggest`.
- `voices.ts` follows the design's Sounds table. Shooters are light, chargers snappy, crushers heavy, the boss fullest. Calls are clearly quieter than answers. Add `drifterCall` and `drifterAnswer` only if the design gives the level a Drifter.
- About 30 to 50 lines and 4 to 6 KB for each track, like the ones there. A track that is only a variation of another one in your set is not finished.

**Check:** `node sketches/checks/music.mjs <genre>` is clean for all five, and the type check passes. You cannot hear: say what you measured, never that it sounds good.

Work genre by genre and commit after each one.
