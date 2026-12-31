// 4. The broken moon. Psytrance, 150, F sharp phrygian dominant
// bars 1-8 quiet, 9-16 build, 17-32 drop
samples('https://raw.githubusercontent.com/cdawgy/beat-game/main/public/samples/strudel.json', 'https://raw.githubusercontent.com/cdawgy/beat-game/main/public/samples/')
setcpm(150/4)
all(x => x.postgain(.5))
const climb = (quiet, build, drop) => arrange([8, quiet], [8, build.mask("<1!7 [1 1 1 0]>")], [16, drop])
const hit = (sound, steps) => s(sound).struct(steps)
const landing = stack(hit("crash", "<x ~!15>").gain(.5), hit("giantDrum", "<x ~!15>").gain(.9))

const kick = hit("kickHard", "x*4").duckorbit(2).duckattack(.07).duckdepth(.6)
const claps = hit("snarePop", "~ x ~ x").gain(.6)
const openHats = hit("hatOpen", "[~ x]*4").gain(.42)
const tight = hit("hatTight", "x*16").gain("[.35 .15 .25 .15]*4")
const darbukas = hit("darbuka", "<[x ~ ~ x ~ ~ x ~ ~ x ~ ~ x ~ x x] [x ~ ~ x ~ ~ x ~ x ~ x ~ x x x x]>").gain(.45)
const rising = hit("frameDrumSmall", "<x*4 x*4 x*8 x*8 x*12 x*12 x*16 x*16>").gain(saw.range(.2, .7).slow(8))

const bassNotes = n("<[~ 0 0 0]*4 [~ 0 0 0]*4 [~ 0 0 0]*4 [[~ 0 0 0]*2 [~ 1 1 1] [~ 3 1 0]]>").scale("F#1:phrygian:dominant")
const gallop = stack(
  bassNotes.s("sawtooth").lpf(260).lpenv(3).lpdecay(.07).lpq(3).decay(.09).sustain(.1).gain(.6),
  bassNotes.s("sine").decay(.1).sustain(.3).gain(.6))
const spiral = n("<{0 2 3 4 7 4 3}%16 {0 1 2 4 5 7 5 4 2}%16>/4").scale("F#3:phrygian:dominant").s("harpsichord").clip(.6)
const orbiting = n("{7 9 11 8 14 11}%16".add("<0 0 1 0>/2")).scale("F#3:phrygian:dominant").s("vibraphone").pan(sine.range(.15, .85).slow(3))
const tripping = n("<[0 4 7 4 3 2]*2 [1 5 8 5 4 3]*2>").scale("F#4:phrygian:dominant").s("danTranh")
const moonsong = n("<[4@6 5@2] [4@4 2@4] [1@6 2@2] [0@8] [7@6 8@2] [7@4 5@4] [4@3 5@3 4@2] [2@4 1@4]>").scale("F#4:phrygian:dominant").s("ocarina").attack(.05).release(.3)
const halo = n("<[0,4,7] [1,5,8]>/4").scale("F#3:phrygian:dominant").s("choir").attack(.6).release(.8).vowel("<a o>/4")

$: climb(silence, stack(kick, rising), stack(kick, claps, landing))
$: climb(darbukas.gain(.3), stack(darbukas, tight), stack(openHats, tight, darbukas))
$: climb(silence, gallop.lpf(saw.range(100, 700).slow(8)), gallop).orbit(2)
$: climb(orbiting.gain(.6), stack(orbiting.gain(.45), spiral.gain(saw.range(.1, .55).slow(8))), stack(spiral.gain(.5), tripping.gain(.4).mask("<0!8 1!8>"))).delay(.4).delaytime(.3).delayfeedback(.5).orbit(2)
$: climb(stack(moonsong.gain(.7), halo.gain(.4)), halo.gain(.5), stack(moonsong.gain(.6), halo.gain(.3))).room(.6).orbit(2)
