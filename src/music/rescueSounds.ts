import { combatOrbits } from './layers'
import type { Mixer } from './mixer'
import type { Sound, SoundStage } from './soundStage'
import { around, either, fading, rippling } from './voiceTools'

type Phrase = { bar: number; sounds: Sound[] }

const stepsPerBeat = 4
const stepsPerBar = 16
const barsAhead = 0.15
const fanfareBars = 3
const quietShare = 0.32
const strainRun = [57, 60, 64, 69, 72, 76, 81, 84]
const gatheringRun = [57, 60, 64, 69, 72, 76, 79, 81]
const spacious = { room: 0.45 }

const together = (instrument: string, notes: number[], gain: number, seconds: number, wait = 0): Sound[] =>
  notes.map((note) => ({ s: instrument, note, wait, gain, attack: 0.015, release: Math.min(0.5, seconds * 0.3), lasts: seconds, ...spacious }))

const wallCrack = (): Sound[] => [
  { s: 'giantDrum', n: 0, speed: 0.7, gain: 1.1, ...fading(0.9), room: 0.35 },
  { s: 'warDrum', n: 1, speed: 0.75, gain: 0.8, ...fading(0.6) },
  { s: 'brown', cutoff: 1300, gain: 1.2, ...fading(0.8) },
  { s: 'brakeDrum', n: either(2), speed: around(0.5), gain: 0.25, ...fading(0.2) },
  ...[0.09, 0.17, 0.26, 0.38, 0.52].map((wait) => ({ s: 'conga', n: either(4), speed: around(0.62, 0.2), wait, gain: 0.4, ...fading(0.14) })),
  { s: 'cabasa', n: 0, speed: 0.5, wait: 0.12, gain: 0.5, ...fading(0.5) },
  ...together('choir', [57, 64], 0.4, 1.5, 0.3),
  ...together('vibraphone', [69, 76], 0.35, 1.2, 0.3),
]

const strainedChain = (beat: number): Sound[] => [
  { s: 'anvil', n: 1, speed: around(1.5 + beat * 0.08), gain: 0.22 + beat * 0.02, ...fading(0.12) },
  { s: 'triangle', n: 1, speed: around(1.1), hcutoff: 2200, gain: 0.24, ...fading(0.09) },
  { s: 'harp', note: strainRun[Math.min(beat, strainRun.length - 1)], gain: 0.55 + beat * 0.03, ...fading(0.6), ...spacious },
]

const snappingChains = (): Sound[] => [
  ...[0, 0.05, 0.11, 0.2].map((wait, link) => ({ s: 'anvil', n: link % 2, speed: around(1.2 + link * 0.25), wait, gain: 0.55 - link * 0.07, ...fading(0.25), room: 0.25 })),
  { s: 'whipCrack', n: 0, speed: 0.8, gain: 0.6, ...fading(0.2) },
  { s: 'giantDrum', n: 0, speed: 0.8, gain: 1, ...fading(0.7) },
  ...[0.14, 0.24, 0.33].map((wait) => ({ s: 'triangle', n: 1, speed: around(1.5, 0.15), hcutoff: 2200, wait, gain: 0.3, ...fading(0.07) })),
]

const gathering = (step: number): Sound[] => [
  ...rippling(gatheringRun, step * 2, { s: 'harp', gain: 0.85, ...fading(0.8), ...spacious }),
  ...rippling(gatheringRun.map((note) => note + 12), step * 2, { s: 'handChimes', gain: 0.34, ...fading(0.7), ...spacious }),
  ...together('choir', [57, 64], 0.5, step * stepsPerBar),
  ...together('cellosLong', [45, 52], 0.5, step * stepsPerBar),
  { s: 'cymbalSwell', gain: 0.4, release: 0.15, lasts: step * stepsPerBar },
  { s: 'timpaniRoll', note: 45, wait: step * 8, gain: 0.6, release: 0.1, lasts: step * 8 },
]

const lifting = (step: number): Sound[] => {
  const half = step * 8
  const lead = [[76, 0], [79, 4], [84, 6], [79, 8], [74, 12], [79, 14]]
  return [
    { s: 'warDrum', n: 0, gain: 1.2, ...fading(0.9) },
    { s: 'crash', n: 0, gain: 0.6, ...fading(1.4) },
    { s: 'timpani', note: 48, gain: 0.9, ...fading(0.7) },
    { s: 'timpani', note: 43, wait: half, gain: 0.9, ...fading(0.7) },
    { s: 'warDrum', n: 1, wait: half, gain: 0.9, ...fading(0.6) },
    ...together('choir', [60, 64, 67, 72, 76], 0.62, half),
    ...together('choir', [62, 67, 74], 0.62, half, half),
    ...together('cellosLong', [48, 55], 0.65, half),
    ...together('cellosLong', [43, 50], 0.65, half, half),
    ...lead.flatMap(([note, at]) => [
      { s: 'violinsShort', note, wait: at * step, gain: 0.8, ...fading(0.4), ...spacious },
      { s: 'glockenspiel', note, wait: at * step, gain: 0.4, ...fading(0.6), ...spacious },
      { s: 'flute', note, begin: 0.05, wait: at * step, gain: 0.8, ...fading(0.4), ...spacious },
    ]),
  ]
}

const freedom = (step: number): Sound[] => {
  const long = step * stepsPerBar * 1.5
  return [
    { s: 'warDrum', n: 0, speed: 0.85, gain: 1.4, ...fading(1.2), room: 0.4 },
    { s: 'giantDrum', n: 0, speed: 0.75, gain: 0.9, ...fading(1) },
    { s: 'timpani', note: 45, gain: 1, ...fading(1.1) },
    { s: 'crash', n: 1, gain: 0.7, ...fading(2) },
    ...together('choir', [57, 64, 69, 72, 76, 81], 0.7, long),
    ...together('violinsLong', [69, 76, 81, 84], 0.55, long),
    ...together('cellosLong', [45, 52, 57], 0.7, long),
    ...together('tubularBells', [69], 0.6, 2.2),
    ...rippling([81, 84, 88, 93], step, { s: 'harp', gain: 0.75, ...fading(1), ...spacious }),
    ...rippling([93, 96, 100], step, { s: 'glockenspiel', gain: 0.35, ...fading(0.9), ...spacious }),
    { s: 'windChimes', begin: 0.05, wait: step * 4, gain: 0.36, ...fading(1.8) },
  ]
}

export const createRescueSounds = (stage: SoundStage, mixer: Mixer) => {
  let waiting: Phrase[] = []
  const performNow = (sounds: Sound[]) => stage.play(combatOrbits.effects, sounds, stage.soon())

  return {
    performRescue() {
      const horizon = stage.currentStep() / stepsPerBar + barsAhead
      waiting.filter(({ bar }) => bar <= horizon).forEach(({ bar, sounds }) => stage.play(combatOrbits.effects, sounds, stage.timeOfBar(bar)))
      waiting = waiting.filter(({ bar }) => bar > horizon)
    },
    playWallBreak: () => performNow(wallCrack()),
    playChainStrain: (beat: number) => performNow(strainedChain(beat)),
    playRescue() {
      const step = stage.secondsOfSteps(1)
      const firstBar = (Math.floor(stage.currentStep() / stepsPerBeat) + 1) / (stepsPerBar / stepsPerBeat)
      performNow(snappingChains())
      mixer.standAside(quietShare, step * stepsPerBar * (fanfareBars + 1))
      waiting = [gathering, lifting, freedom].map((phrase, order) => ({ bar: firstBar + order, sounds: phrase(step) }))
    },
  }
}
