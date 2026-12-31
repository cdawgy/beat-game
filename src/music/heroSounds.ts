import { combatOrbits } from './layers'
import type { Sound, SoundStage } from './soundStage'
import { around, fading, rippling } from './voiceTools'

const risingRun = [57, 64, 69, 72, 76, 81, 84, 88]
const stepsBetweenNotes = 0.5
const stepsBeforeWingsOpen = risingRun.length * stepsBetweenNotes
const spacious = { room: 0.35 }

export const createHeroSounds = (stage: SoundStage) => ({
  playDodge: () =>
    stage.play(
      combatOrbits.effects,
      [
        { s: 'shakerSlap', n: 0, begin: 0.05, speed: around(0.8), hcutoff: 900, gain: 0.6, ...fading(0.16) },
        { s: 'pink', attack: 0.004, decay: 0.14, sustain: 0, bandf: 1400, bandq: 1, bpenv: 1.5, bpdecay: 0.12, gain: 1, lasts: 0.15 },
        { s: 'flute', note: 81, begin: 0.05, penv: -7, pdecay: 0.06, gain: 0.35, ...fading(0.14), room: 0.2 },
      ],
      stage.soon(),
    ),
  playRising() {
    const wingsOpen = stage.secondsOfSteps(stepsBeforeWingsOpen)
    const chord = (instrument: string, notes: number[], gain: number, seconds: number): Sound[] =>
      notes.map((note) => ({ s: instrument, note, begin: 0.05, wait: wingsOpen, gain, ...fading(seconds), ...spacious }))
    stage.play(
      combatOrbits.effects,
      [
        { s: 'timpani', note: 57, gain: 0.6, ...fading(0.5) },
        ...rippling(risingRun, stage.secondsOfSteps(stepsBetweenNotes), { s: 'harp', gain: 0.7, ...fading(0.7), ...spacious }),
        ...chord('cellosLong', [45, 52, 57], 0.5, 1.2),
        ...chord('violinsLong', [76, 81], 0.4, 1.3),
        ...chord('choir', [69, 76], 0.4, 1.4),
        { s: 'timpani', note: 45, wait: wingsOpen, gain: 0.8, ...fading(0.8) },
        { s: 'windChimes', begin: 0.05, wait: wingsOpen, gain: 0.3, ...fading(1.2) },
      ],
      stage.nextStepTime(),
    )
  },
})
