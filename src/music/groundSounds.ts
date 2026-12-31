import { combatOrbits } from './layers'
import type { Sound, SoundStage } from './soundStage'
import { combatNoteIn } from './trackList'
import { around, either, fading } from './voiceTools'

const stepsToSmallCracks = [4, 7, 9.5, 11.5, 13, 14, 14.75]
const crackDegrees = [0, 2, 4]
const fallingRun = [11, 9, 7, 6, 4, 2, 0]
const stepsBetweenRunNotes = 0.5
const stepsOfRumble = 10
const hall = { room: 0.25 }

export const createGroundSounds = (stage: SoundStage) => {
  const noteAt = (degree: number, octave: number) => combatNoteIn(stage.trackPlaying())(degree, octave)

  const dryCrack = (): Sound[] => [
    { s: 'whipCrack', n: 0, speed: 0.8, hcutoff: 300, gain: 0.6, ...fading(0.16) },
    { s: 'drumRim', n: either(3), speed: 0.55, gain: 0.6, ...fading(0.14) },
    { s: 'woodblock', n: 0, speed: 0.5, gain: 0.45, ...fading(0.12) },
    { s: 'marimba', note: noteAt(0, 1), gain: 0.5, ...fading(0.25) },
    { s: 'white', hcutoff: 1800, gain: 0.25, ...fading(0.05) },
  ]

  const smallCrack = (order: number, wait: number): Sound[] => [
    { s: 'drumRim', n: either(3), speed: around(0.9 + order * 0.08), wait, gain: 0.32, ...fading(0.07) },
    { s: 'woodblock', n: 1, speed: around(0.8 + order * 0.1), wait, gain: 0.22, ...fading(0.05) },
    { s: 'marimba', note: noteAt(crackDegrees[order % crackDegrees.length], 3), wait, gain: 0.2, ...fading(0.08) },
  ]

  const rumble = (): Sound[] => {
    const seconds = stage.secondsOfSteps(stepsOfRumble)
    return [
      { s: 'brown', cutoff: 180, attack: 0.03, decay: seconds, sustain: 0, release: 0.05, gain: 0.45, lasts: seconds },
      { s: 'giantDrum', n: 2, speed: 0.5, cutoff: 300, attack: 0.01, gain: 0.4, lasts: seconds },
      { s: 'sine', note: noteAt(0, 1), penv: -3, pdecay: seconds * 0.6, attack: 0.02, decay: seconds, sustain: 0, release: 0.05, gain: 0.4, lasts: seconds },
    ]
  }

  const fall = (): Sound[] => {
    const gap = stage.secondsOfSteps(stepsBetweenRunNotes)
    const landing = fallingRun.length * gap
    return [
      ...fallingRun.map((degree, index): Sound => ({ s: 'harp', note: noteAt(degree, 3), wait: index * gap, gain: 0.75 - index * 0.04, ...hall })),
      ...fallingRun.map((degree, index): Sound => ({ s: 'psaltery', note: noteAt(degree, 4), wait: index * gap, gain: 0.3, ...hall })),
      { s: 'sine', note: noteAt(7, 3), penv: -19, pattack: landing, attack: 0.01, decay: landing, sustain: 0, release: 0.03, gain: 0.3, lasts: landing },
      { s: 'giantDrum', n: 0, speed: 0.8, wait: landing, gain: 0.9, lasts: 0.5 },
      { s: 'warDrumMuted', n: 0, speed: 0.75, wait: landing, gain: 0.8 },
      { s: 'timpani', note: noteAt(0, 1), wait: landing, gain: 0.7, lasts: 0.4 },
      { s: 'sbd', decay: 0.35, wait: landing, gain: 0.6, lasts: 0.4 },
    ]
  }

  return {
    playGroundCracked: () => stage.play(combatOrbits.effects, [...dryCrack(), ...stepsToSmallCracks.flatMap((steps, order) => smallCrack(order, stage.secondsOfSteps(steps)))], stage.soon()),
    playGroundFell: () => stage.play(combatOrbits.effects, rumble(), stage.soon()),
    playPlayerFell: () => stage.play(combatOrbits.effects, fall(), stage.soon()),
  }
}
