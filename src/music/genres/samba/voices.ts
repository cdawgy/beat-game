import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const plumeTune = [1.2, 1.2, 1.35, 1.2, 1.5, 1.35, 1.2, 1]
const floatTune = [0, 0, 2, 0, 3, 2, 0, -1]
const hummed = (seconds: number) => ({ s: 'choir', vowel: 'o', cutoff: 1400, attack: 0.03, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'fieldSnare', n: 1, speed: 1.25, gain: 0.45, ...fading(0.08) },
    { s: 'tomHigh', n: 1, speed: 1.2, gain: 0.55, ...fading(0.09) },
  ],
  chargerAnswer: () => [
    { s: 'fieldSnare', n: 0, gain: 1.25, ...fading(0.25), ...hall },
    { s: 'tomHigh', n: 0, speed: 0.9, gain: 1.3, ...fading(0.24), ...hall },
    { s: 'fieldSnare', n: 2, wait: 0.05, gain: 0.8, ...fading(0.12) },
  ],
  shooterCall: (step) => [
    { s: 'ballWhistle', speed: pickByEighth(plumeTune, step), gain: 0.35, ...fading(0.08) },
    { s: 'tambourine', n: 1, speed: 1.2, gain: 0.45, ...fading(0.07) },
  ],
  shooterAnswer: (step) => [
    { s: 'ballWhistle', speed: pickByEighth(plumeTune, step), gain: 0.85, ...fading(0.14), ...hall },
    { s: 'ballWhistle', speed: pickByEighth(plumeTune, step), wait: 0.07, gain: 0.65, ...fading(0.1) },
    { s: 'tambourine', n: 0, gain: 1.4, ...fading(0.25), ...hall },
  ],
  crusherCall: () => [
    { s: 'tomLow', n: 0, speed: 0.9, gain: 0.75, ...fading(0.2) },
    { s: 'giantDrum', n: 1, speed: 1.2, gain: 0.45, ...fading(0.2) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'tomLow', n: 1, speed: 0.7, gain: 1.45, ...fading(0.45), ...hall },
    { s: 'giantDrum', n: 0, speed: 0.9, gain: 1.4, ...fading(0.6), ...hall },
    { s: 'giantDrum', n: 2, wait: 0.09, gain: 0.65, ...fading(0.3) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.9 },
  ],
  bossCall: (step, noteAt) => [
    { ...hummed(0.2), note: noteAt(pickByEighth(floatTune, step), 3), gain: 0.6 },
    { s: 'fieldSnare', n: 1, gain: 0.35, ...fading(0.1) },
  ],
  bossAnswer: (step, noteAt) => [
    { ...hummed(0.5), note: noteAt(pickByEighth(floatTune, step), 3), gain: 1.35, ...hall },
    { ...hummed(0.5), note: noteAt(pickByEighth(floatTune, step) + 4, 3), gain: 0.9, ...hall },
    { s: 'fieldSnare', n: 0, gain: 1, ...fading(0.3), ...hall },
    { s: 'fieldSnare', n: 2, wait: 0.05, gain: 0.7, ...fading(0.2) },
    { s: 'giantDrum', n: 0, gain: 1.35, ...fading(0.55), ...hall },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
