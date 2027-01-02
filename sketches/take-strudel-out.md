# Beatwalker: take Strudel out of the shipped game

Status: for discussion, nothing started. Written 2027-01-02 against `main` at `1ebd652`.

## Why
- Strudel is AGPL, so the whole game is too. That likely rules out a PS5 or closed-source release.
- For the web or an open-source PC release, this work is not needed.

## What Strudel does today
- **Scores:** 300 `.strudel` files (~11k lines), including 18 shared instrument files. `compileScores.ts` evaluates them while the game runs.
- **Clock:** `studio.ts`, `musicPlayer.ts` and `segments.ts` use its scheduler, tempo and `Pattern`.
- **Sound:** `superdough()` is called in `performer.ts`, `soundStage.ts`, `mixer.ts` and `hushChord.ts`. `mixer.ts` and `decks.ts` use its channels, and `sampleLibrary.ts` its sample loader.
- **Workshop:** `src/workshop/sound/desk.ts` starts Strudel separately.
- The director, sections, mix and layers are our own code and should mostly stay.

## Stage 1: one-track test, in a new worktree
1. Export `techno/peakTechno` as note data: time, length, sound, pitch, filters and role.
2. Keep what makes it react: hook, bass and harmony choices, and the `needs`, `near`, `gone`, `pump` and `rises` marks.
3. Write a small clock and synth on Web Audio, with only the sounds this track needs.
4. Add a workshop switch between old and new, at the same volume.
5. **Stop here:** the owner listens and decides whether to go on.

## Stage 2: the full change, only if the test sounds right
6. Put all Strudel calls behind our own interface, with no change in sound.
7. Export every track, and check note counts and timing against Strudel.
8. Finish the synth: supersaw, noise, synth kick, FM, distortion, vowels, reverb, echo. Leave reese, growl, wobble and acid until last.
9. Move over combat, weapon and menu sounds, which also use `superdough()`.
10. The owner compares by ear, genre by genre. Check speed on a phone.
11. Remove the packages from the game, update the credits and README, then change the licence.

## Rules
- Do not copy or translate Strudel or superdough code, which is AGPL. Work from public audio techniques and by ear.
- No pre-recorded tracks: they lose the live reaction and make the download much bigger.
- Pushing `main` releases the game, so nothing merges without the owner's yes.

## To decide
- Is PS5 a real goal? If so, build the synth in the new engine and do only the export here.
- Plain Web Audio, or Tone.js (MIT)? I suggest plain Web Audio, for control and fewer dependencies.
- Keep writing music in Strudel as a private tool? If so, where do the scores and exporter live?
- Git shows two author names, Conor and cdawgy. Are both the owner? Every author must agree to a new licence.
- Get legal advice on the exported notes before selling. Versions already published stay AGPL.
