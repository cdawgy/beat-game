// 2. Among the clouds. Trance, 138, A minor
// bars 1-8 quiet, 9-16 build, 17-32 drop
samples('https://raw.githubusercontent.com/cdawgy/beat-game/main/public/samples/strudel.json', 'https://raw.githubusercontent.com/cdawgy/beat-game/main/public/samples/')
setcpm(138/4)
all(x => x.postgain(.48))
const climb = (quiet, build, drop) => arrange([8, quiet], [8, build.mask("<1!7 [1 1 1 0]>")], [16, drop])
const hit = (sound, steps) => s(sound).struct(steps)
const landing = stack(hit("crash", "<x ~!15>").gain(.5), hit("giantDrum", "<x ~!15>").gain(.9))

const root = "<0 -2 2 -1>"
const kick = hit("kickHouse", "x*4").duckorbit(2).duckattack(.2).duckdepth(.75)
const claps = hit("clapWide", "~ x ~ x").gain(.55)
const openHats = hit("hatOpen", "[~ x]*4").gain(.45)
const shimmer = hit("shaker", "x*16").gain("[.25 .1 .2 .1]*4")
const rising = hit("snareSoft", "<x*4 x*4 x*4 x*4 x*8 x*8 x*16 x*16>").gain(saw.range(.15, .6).slow(8))

const arp = n("[0 2 4 7 2 4 7 9 4 7 9 11 9 7 4 2]".add(root)).scale("A3:minor")
const arpHarp = arp.s("harp").gain(.75)
const arpPsaltery = arp.add(n(7)).s("psaltery").gain(.32)
const gatedChoir = n("[0,2,4]".add(root)).scale("A3:minor").s("choir").struct("x ~ x x ~ x x ~ x ~ x x ~ x x ~").clip(.7).gain(.55)
const cloud = n("[0,2,4,7]".add(root)).scale("A3:minor").s("violinsLong").attack(.4).release(.5)
const rolling = n("[~ 0 0 0]*4".add(root)).scale("A1:minor").s("sawtooth").lpf(320).lpenv(2).lpdecay(.1).decay(.12).sustain(.2).gain(.55)
const under = n("[~ 0]*4".add(root)).scale("A1:minor").s("sine").decay(.18).sustain(.4).gain(.7)
const anthem = n("<[7@3 6@3 4@2] [5@6 4 5] [6@3 7@3 9@2] [8@8] [7@3 9@3 11@2] [12@6 11 9] [11@3 9@3 8@2] [8@4 6@4]>").scale("A4:minor")

$: climb(silence, stack(kick, rising), stack(kick, claps, landing))
$: climb(shimmer, stack(shimmer, openHats), stack(openHats, shimmer))
$: climb(silence, rolling.lpf(saw.range(120, 400).slow(8)), stack(rolling, under)).orbit(2)
$: climb(arpHarp.gain(.55), stack(arpHarp, arpPsaltery).lpf(saw.range(600, 9000).slow(8)), stack(arpHarp.gain(.5), arpPsaltery)).delay(.25).delaytime(.326).delayfeedback(.35).room(.4).orbit(2)
$: climb(cloud.gain(.4), stack(cloud.gain(.4), gatedChoir.gain(saw.range(.15, .5).slow(8))), gatedChoir).room(.4).orbit(2)
$: climb(silence, silence, stack(anthem.s("violinsLong").attack(.03).release(.2).gain(.75), anthem.s("handChimes").gain(.4))).room(.4).orbit(2)
