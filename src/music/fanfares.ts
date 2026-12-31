import { combatOrbits } from './layers'
import type { Sound, SoundStage } from './soundStage'

const potionRun = [69, 72, 76, 79, 81]
const levelUpRun = [69, 72, 76, 81, 84, 88]
const evolutionRun = [57, 60, 64, 69, 72, 76, 81, 84, 88, 93]
const spacious = { room: 0.45 }

export const createFanfares = (stage: SoundStage) => {
  const run = (instrument: string, notes: number[], stepLength: number, gain: number): Sound[] =>
    notes.map((note, index) => ({ s: instrument, note, gain, wait: stage.secondsOfSteps(index * stepLength), ...spacious }))
  const chord = (instrument: string, notes: number[], afterSteps: number, lasts: number, gain: number): Sound[] =>
    notes.map((note) => ({ s: instrument, note, attack: 0.02, release: 0.4, lasts, gain, wait: stage.secondsOfSteps(afterSteps), ...spacious }))
  const perform = (sounds: Sound[]) => stage.play(combatOrbits.effects, sounds, stage.nextStepTime())

  return {
    playPotion: () =>
      perform([...run('harp', potionRun, 0.5, 0.8), ...chord('choir', [69, 76], 1, 0.6, 0.5), { s: 'bellTree', gain: 0.22, lasts: 0.8, release: 0.3 }]),
    playLevelUp: () =>
      perform([
        ...run('harp', levelUpRun, 1, 0.8),
        ...run('glockenspiel', levelUpRun, 1, 0.34),
        ...chord('violinsShort', [57, 64, 69], 6, 0.5, 0.75),
        ...chord('choir', [72, 76], 6, 0.4, 0.5),
        { s: 'timpani', note: 45, gain: 0.8, wait: stage.secondsOfSteps(6) },
      ]),
    playEvolution: () =>
      perform([
        { s: 'cymbalSwell', gain: 0.35, release: 0.2, lasts: stage.secondsOfSteps(10) },
        ...run('harp', evolutionRun, 1, 0.75),
        ...run('handChimes', evolutionRun.map((note) => note + 12), 1, 0.35),
        ...chord('choir', [57, 64, 69, 72, 76], 10, 1.6, 0.62),
        ...chord('violinsLong', [69, 76, 81], 10, 1.3, 0.55),
        ...chord('cellosLong', [45, 52, 57], 10, 1.5, 0.6),
        { s: 'crash', n: 0, gain: 0.65, wait: stage.secondsOfSteps(10) },
        { s: 'warDrum', n: 0, gain: 1.1, wait: stage.secondsOfSteps(10) },
        { s: 'windChimes', gain: 0.36, wait: stage.secondsOfSteps(11) },
      ]),
    playBossEntrance: () =>
      stage.play(
        combatOrbits.effects,
        [
          { s: 'warDrum', n: 0, speed: 0.6, gain: 1.2, room: 0.5, lasts: 1.2 },
          { s: 'gong', speed: 0.8, gain: 0.7, room: 0.4 },
          { s: 'sine', note: 45, penv: 12, pdecay: 0.3, decay: 1, sustain: 0, gain: 1, lasts: 1 },
        ],
        stage.soon(),
      ),
    playGateOpening: () =>
      perform([
        { s: 'brown', attack: 0.15, decay: 1.7, sustain: 0, lpf: 260, gain: 1.8, lasts: 1.9 },
        { s: 'timpaniRoll', note: 45, gain: 0.7, lasts: 1.2, release: 0.4 },
        { s: 'giantDrum', n: 0, speed: 0.6, gain: 1 },
        ...chord('choir', [57, 64, 69], 4, 1.4, 0.62),
        { s: 'warDrum', n: 0, speed: 0.8, gain: 1.1, wait: stage.secondsOfSteps(12) },
        { s: 'windChimes', gain: 0.34, wait: stage.secondsOfSteps(12) },
      ]),
  }
}
