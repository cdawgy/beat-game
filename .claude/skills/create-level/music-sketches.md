# Music sketches the owner can hear

One short piece for each genre, pasted by the owner into https://strudel.cc. Give the code in your message, one block each, ready to copy. Save them in `sketches/<level>/` as `1-<genre>.js` and so on.

Working examples: `sketches/heavens/`.

## Shape

About a minute: 8 quiet bars, 8 bars of build with a breath on the last beat, then a 16-bar drop. Someone who hears only this should know which part of the game they are in.

```js
samples('https://raw.githubusercontent.com/cdawgy/beat-game/main/public/samples/strudel.json', 'https://raw.githubusercontent.com/cdawgy/beat-game/main/public/samples/')
setcpm(132/4)
all(x => x.postgain(.45))
const climb = (quiet, build, drop) => arrange([8, quiet], [8, build.mask("<1!7 [1 1 1 0]>")], [16, drop])
const hit = (sound, steps) => s(sound).struct(steps)

$: climb(silence, hit("kickBreak", "x*4"), hit("kickBreak", "x ~ ~ ~ ~ ~ ~ x ~ ~ x ~ ~ ~ ~ ~"))
```

- The second address in `samples` ends with a slash. Without it no recording loads.
- One `$:` line for each part: drums, hats, bass, hook, chords, lead.
- Duck the music under the kick: put the music on `.orbit(2)` and the kick on `.duckorbit(2).duckattack(.15).duckdepth(.6)`.

## Taste

- The genre must be clear from its drums and bass alone.
- Tunes and chords on real instruments: harp, psaltery, choir, strings, bells, piano, flute. Keep notes near the recorded range in `strudel.json`.
- A tune worth remembering in the drop, not only a pattern.
- Each realm in its own key and mode.
- Something changes every 4 or 8 bars. The owner's first complaint about the music was that it was repetitive.

## Before you send them

Play each one in a headless browser on strudel.cc with a meter on the output. Expect no errors in the console, no missing recordings, no silent section and peaks under 1. Turn the whole piece down with `postgain` if it goes over. Tell the owner that you could not hear them.

Ask for one line on each: keep, change or bin, and what bothered them.

## Into the game

An approved sketch becomes the first travel track of its genre. The set still needs two more travel tracks and a boss track in sub-genres of the same genre. Follow "Add a music genre" in `README.md`.
