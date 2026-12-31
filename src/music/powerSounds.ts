import type { PowerId } from '../world/powers'
import { combatOrbits } from './layers'
import type { Sound, SoundStage } from './soundStage'
import { fading, rippling } from './voiceTools'

const spacious = { room: 0.3 }

const together = (instrument: string, notes: number[], gain: number, seconds: number, wait = 0): Sound[] =>
  notes.map((note) => ({ s: instrument, note, wait, gain, ...fading(seconds), ...spacious }))

const cues: Record<PowerId, (step: number) => Sound[]> = {
  blast: (step) => [
    ...rippling([57, 64, 69, 76, 81], step / 2, { s: 'harp', gain: 0.6, ...fading(0.4), ...spacious }),
    { s: 'timpaniRoll', note: 45, begin: 0.1, gain: 0.45, ...fading(0.5) },
  ],
  fury: (step) => [
    { s: 'warDrum', n: 0, gain: 0.6, ...fading(0.4) },
    ...together('cellosShort', [45, 52, 57], 0.6, 0.25),
    { s: 'warDrum', n: 1, wait: step * 2, gain: 0.7, ...fading(0.5) },
    ...together('cellosShort', [45, 57, 60], 0.65, 0.4, step * 2),
    ...together('violinsShort', [64, 69], 0.45, 0.4, step * 2),
  ],
  frenzy: (step) => [
    ...rippling([69, 76, 81, 76, 81, 88, 81, 88], step / 2, { s: 'marimba', gain: 0.65, ...fading(0.16) }),
    ...[0, 1, 2, 3].map((beat) => ({ s: 'bongo', n: beat % 3, speed: 1 + beat * 0.12, wait: beat * step, gain: 0.45, ...fading(0.12) })),
  ],
  swiftness: (step) => [
    ...rippling([69, 72, 76, 81, 84, 88], step / 2, { s: 'flute', begin: 0.05, gain: 0.95, ...fading(0.2), ...spacious }),
    { s: 'windChimes', begin: 0.05, wait: step, gain: 0.25, ...fading(0.9) },
    { s: 'pink', attack: 0.12, decay: 0.2, sustain: 0, bandf: 2200, bandq: 1, gain: 0.35, lasts: 0.32 },
  ],
  aegis: (step) => [
    ...together('tubularBells', [69], 0.45, 1),
    ...together('handChimes', [69, 76, 81], 0.4, 0.8),
    ...together('choir', [57, 64, 69], 0.5, 1.1, step),
  ],
}

const blastSounds: Sound[] = [
  { s: 'warDrum', n: 0, speed: 0.7, gain: 1.4, ...fading(0.9), room: 0.4 },
  { s: 'giantDrum', n: 0, speed: 0.75, gain: 1, ...fading(0.8) },
  { s: 'sine', note: 33, penv: 26, pdecay: 0.12, gain: 1.1, ...fading(0.75) },
  { s: 'brown', cutoff: 1600, gain: 1.1, ...fading(0.55) },
  { s: 'crash', n: 0, gain: 0.5, ...fading(1.2) },
  ...together('cellosShort', [45, 52], 0.6, 0.5),
  ...together('violinsShort', [69, 76, 81], 0.4, 0.45),
]

export const createPowerSounds = (stage: SoundStage) => ({
  playPower: (power: PowerId) => stage.play(combatOrbits.effects, cues[power](stage.secondsOfSteps(1)), stage.nextStepTime()),
  playBlast: (bar: number) => stage.play(combatOrbits.effects, blastSounds, stage.timeOfBar(bar)),
})
