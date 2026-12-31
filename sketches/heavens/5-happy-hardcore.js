// 5. Dawn. Happy hardcore, 170, D major
// bars 1-8 quiet, 9-16 build, 17-32 drop
samples('https://raw.githubusercontent.com/cdawgy/beat-game/main/public/samples/strudel.json', 'https://raw.githubusercontent.com/cdawgy/beat-game/main/public/samples/')
setcpm(170/4)
all(x => x.postgain(.42))
const climb = (quiet, build, drop) => arrange([8, quiet], [8, build.mask("<1!7 [1 1 1 0]>")], [16, drop])
const hit = (sound, steps) => s(sound).struct(steps)
const landing = stack(hit("crash", "<x ~!15>").gain(.5), hit("giantDrum", "<x ~!15>").gain(.9))

const root = "<0 -3 -2 3 0 -3 3 4>"
const kick = hit("kickHard", "x*4").duckorbit(2).duckattack(.13).duckdepth(.6)
const breakbeat = stack(
  hit("snareBreak", "~ x ~ x").gain(.75),
  hit("snareGarage", "<[~ ~ ~ ~ ~ ~ ~ x ~ x ~ ~ ~ ~ ~ x] [~ ~ x ~ ~ ~ ~ x ~ x ~ ~ ~ x x x]>").gain(.4))
const openHats = hit("hatOpen", "[~ x]*4").gain(.5)
const tambourines = hit("tambourine", "x*16").gain("[.35 .12 .25 .12]*4")
const clapRoll = hit("clapWide", "<x*4 x*4 x*4 x*4 x*8 x*8 x*16 x*16>").gain(saw.range(.2, .65).slow(8))

const chord = n("[0,2,4,7]".add(root)).scale("D4:major")
const pianoBounce = chord.s("piano").struct("<[x ~ ~ x ~ ~ x ~] [x ~ ~ x ~ x ~ x]>").clip(.8)
const pianoSlow = chord.s("piano")
const offbeatBass = n("[~ 0]*4".add(root)).scale("D2:major")
const bounce = stack(offbeatBass.s("sawtooth").lpf(420).lpenv(2).lpdecay(.09).decay(.16).sustain(.35).gain(.5), offbeatBass.s("sine").decay(.16).sustain(.4).gain(.7))
const euphoria = n("<[7 ~ 7 8 9 ~ 11 ~] [11 ~ 9 8 8@2 6 ~] [7 ~ 7 8 9 ~ 12 ~] [11@2 9@2 8@2 9@2] [7 ~ 7 8 9 ~ 11 ~] [13 ~ 12 11 11@2 9 ~] [10 ~ 10 11 12 ~ 14 ~] [13@4 11@4]>").scale("D4:major")
const voices = euphoria.s("choir").vowel("<a e o i>").clip(.8)
const sunrise = n("[0,4,7]".add(root)).scale("D4:major").s("violinsLong").attack(.25).release(.4)

$: climb(silence, stack(kick, clapRoll), stack(kick, breakbeat, landing))
$: climb(silence, tambourines, stack(openHats, tambourines))
$: climb(silence, offbeatBass.s("sine").gain(.5), bounce).orbit(2)
$: climb(pianoSlow.gain(.6), pianoBounce.gain(.6).lpf(saw.range(800, 9000).slow(8)), pianoBounce.gain(.6)).room(.25).orbit(2)
$: climb(voices.gain(.55), stack(voices.gain(.4), sunrise.gain(saw.range(.1, .5).slow(8))), stack(euphoria.s("violinsShort").gain(.7), euphoria.add(n(7)).s("glockenspiel").gain(.3), voices.gain(.45).mask("<0!8 1!8>"))).room(.3).orbit(2)
$: climb(silence, silence, sunrise.gain(.3)).room(.4).orbit(2)
