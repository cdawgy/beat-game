import type { DrumBeat } from '../world/state'
import { combatOrbits } from './layers'
import type { Sound, SoundStage } from './soundStage'

const drumPitches = [45, 52, 48, 55, 50, 57, 60]
const stepRun = [69, 72, 76, 81]
const finishedRun = [57, 64, 69, 72, 76, 81, 84]
const secondsBetweenClinks = 0.07
const mostWaitingClinks = 3
const hall = { room: 0.3 }

const calledDrum = (pitch: number): Sound[] => [
  { s: 'timpani', note: pitch, gain: 0.8, lasts: 0.5, release: 0.3, ...hall },
  { s: 'marimba', note: pitch + 24, gain: 0.9, lasts: 0.5, ...hall },
  { s: 'conga', n: 0, speed: 1.1, gain: 0.5 },
]

const struckDrum = (pitch: number): Sound[] => [
  { s: 'timpani', note: pitch, gain: 1.1, lasts: 1, release: 0.4, ...hall },
  { s: 'marimba', note: pitch + 12, gain: 0.8, lasts: 0.5, ...hall },
  { s: 'warDrum', n: 0, speed: 1.1, gain: 0.9, lasts: 0.6 },
  { s: 'giantDrum', n: 0, gain: 0.6 },
]

const missedDrum: Sound[] = [
  { s: 'cellosShort', note: 46, gain: 0.9, lpf: 1600 },
  { s: 'cellosShort', note: 45, gain: 0.9, lpf: 1600 },
  { s: 'cellosShort', note: 40, wait: 0.12, gain: 0.9, lpf: 1300 },
  { s: 'warDrumMuted', n: 0, speed: 0.7, gain: 1 },
  { s: 'drumRim', n: 1, speed: 0.6, gain: 0.7 },
]

const drumSounds = ({ kind, order }: DrumBeat) => {
  if (kind === 'missed') return missedDrum
  const pitch = drumPitches[order % drumPitches.length]
  return kind === 'called' ? calledDrum(pitch) : struckDrum(pitch)
}

const clink = (): Sound[] => [
  { s: 'triangle', n: 1, speed: 1.35 + Math.random() * 0.25, hpf: 2500, release: 0.06, lasts: 0.07, gain: 0.42 },
  { s: 'anvil', n: 1, speed: 2.6 + Math.random() * 0.4, hpf: 2200, release: 0.05, lasts: 0.05, gain: 0.3 },
]

export const createQuestSounds = (stage: SoundStage) => {
  let lastClink = 0
  const run = (instrument: string, notes: number[], gain: number, stepLength = 1): Sound[] =>
    notes.map((note, index) => ({ s: instrument, note, gain, wait: stage.secondsOfSteps(index * stepLength), ...hall }))
  const chord = (instrument: string, notes: number[], afterSteps: number, lasts: number, gain: number): Sound[] =>
    notes.map((note) => ({ s: instrument, note, attack: 0.01, release: 0.25, lasts, gain, wait: stage.secondsOfSteps(afterSteps), ...hall }))
  const perform = (sounds: Sound[]) => stage.play(combatOrbits.effects, sounds, stage.nextStepTime())

  return {
    playDrumBeats: (beats: DrumBeat[]) => beats.forEach((beat) => stage.play(combatOrbits.effects, drumSounds(beat), stage.soon())),
    playQuestStep: () => perform([...run('harp', stepRun, 0.75), ...chord('cellosShort', [45, 52], 3, 0.35, 0.75), ...chord('choir', [69, 76], 4, 0.35, 0.5)]),
    playQuestFinished: () =>
      perform([
        ...run('harp', finishedRun, 0.7),
        ...run('handChimes', finishedRun, 0.35),
        ...chord('cellosLong', [45, 52, 57], 7, 0.9, 0.7),
        ...chord('choir', [69, 76], 7, 0.9, 0.55),
        { s: 'timpani', note: 45, gain: 0.9, wait: stage.secondsOfSteps(7) },
        { s: 'crash', n: 1, gain: 0.35, wait: stage.secondsOfSteps(7) },
      ]),
    playCoins(amount: number) {
      const now = stage.soon()
      if (!amount || lastClink > now + secondsBetweenClinks * mostWaitingClinks) return
      lastClink = Math.max(now, lastClink + secondsBetweenClinks)
      stage.play(combatOrbits.impacts, clink(), lastClink)
    },
  }
}
