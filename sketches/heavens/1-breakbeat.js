// 1. Leaving the ground. Breakbeat, 132, D dorian
// bars 1-8 quiet (ground holds), 9-16 build (it cracks), 17-32 drop (it falls)
samples('https://raw.githubusercontent.com/cdawgy/beat-game/main/public/samples/strudel.json', 'https://raw.githubusercontent.com/cdawgy/beat-game/main/public/samples/')
setcpm(132/4)
all(x => x.postgain(.45))
const climb = (quiet, build, drop) => arrange([8, quiet], [8, build.mask("<1!7 [1 1 1 0]>")], [16, drop])
const hit = (sound, steps) => s(sound).struct(steps)
const landing = stack(hit("crash", "<x ~!15>").gain(.5), hit("giantDrum", "<x ~!15>").gain(.9))

const root = "<0 2 -1 3>"
const breakKick = hit("kickBreak", "<[x ~ ~ ~ ~ ~ ~ x ~ ~ x ~ ~ ~ ~ ~] [x ~ ~ x ~ ~ ~ ~ ~ ~ x ~ ~ x ~ ~]>").duckorbit(2).duckattack(.14).duckdepth(.6)
const breakSnare = stack(
  hit("snareBreak", "~ x ~ x").gain(.85),
  hit("snareSoft", "<[~ ~ ~ ~ ~ ~ ~ x ~ x ~ ~ ~ ~ ~ x] [~ ~ x ~ ~ ~ ~ x ~ x ~ ~ ~ ~ x ~]>").gain(.4))
const hats = hit("hatTight", "x*8").gain("[.5 .3]*4").swingBy(1/6, 4)
const handDrums = stack(hit("conga", "~ ~ x ~ ~ x ~ x").gain(.4), hit("shaker", "x*16").gain("[.3 .12 .2 .12]*4"))

const riff = n("<[7 ~ 4 ~ ~ 7 ~ 9 ~ ~ 8 ~ 7 ~ 4 ~] [7 ~ 4 ~ ~ 7 ~ 11 ~ ~ 9 ~ 8 ~ 6 ~]>".add(root)).scale("D3:dorian").s("harp")
const song = n("<[7@6 8 9] [11@5 9@3] [8@6 6 4] [5@4 6@4] [7@6 8 9] [11@4 13@4] [12@3 11@3 9@2] [10@8]>").scale("D4:dorian")
const keys = n("[0,2,4,6]".add(root)).scale("D3:dorian").s("fmKeys").struct("<[~ ~ ~ x ~ ~ x ~] [~ x ~ ~ ~ x ~ ~]>").clip(.7)
const bassline = n("<[0 ~ ~ 0 ~ ~ ~ 0 ~ ~ 4 ~ 6 ~ 7 ~] [0 ~ ~ 0 ~ ~ 7 ~ ~ ~ 0 ~ 4 ~ 2 ~]>".add(root)).scale("D2:dorian")
const strings = n("[0,2,4]".add(root)).scale("D4:dorian").s("violinsLong").attack(.3).release(.4)

$: climb(silence, stack(breakKick, hit("snareRoll", "<~!6 x ~>").gain(.5)), stack(breakKick, breakSnare, landing))
$: climb(handDrums, stack(handDrums, hats), stack(hats, handDrums.gain(.25), hit("tambourine", "~ x ~ x").gain(.35)))
$: climb(silence, bassline.s("sine").gain(.5), stack(bassline.s("sine").decay(.3).sustain(.6).gain(.75), bassline.s("bassPluck").gain(.7))).orbit(2)
$: climb(riff.gain(.8), riff.gain(.8).lpf(saw.range(700, 6000).slow(8)), stack(riff.gain(.75), song.s("flute").attack(.02).release(.15).gain(.6))).room(.3).orbit(2)
$: climb(strings.gain(.35), stack(strings.gain(.4), keys.gain(.4)), keys.gain(.65)).room(.3).orbit(2)
