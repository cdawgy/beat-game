import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const moundTune = [0, 0, -1, 0, 1, 0, -3, 0]
const queenTune = [0, 1, 0, 4, 3, 1, 0, -1]
const sung = (seconds: number) => ({ attack: 0.02, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'snareDub', n: 0, speed: 1.2, gain: 0.55, ...fading(0.09) },
    { s: 'brakeDrum', n: 0, speed: 1.2, gain: 0.25, ...fading(0.09) },
  ],
  chargerAnswer: () => [
    { s: 'snareDub', n: 1, gain: 1.2, ...fading(0.25), ...hall },
    { s: 'brakeDrum', n: 1, gain: 0.65, ...fading(0.3), ...hall },
    { s: 'snareDub', n: 0, speed: 0.85, wait: 0.07, gain: 0.7, ...fading(0.15) },
  ],
  shooterCall: () => [
    { s: 'fingerCymbal', speed: 1.3, gain: 0.3, ...fading(0.12) },
    { s: 'rimClick', n: 0, speed: 1.2, gain: 0.75, ...fading(0.06) },
  ],
  shooterAnswer: () => [
    { s: 'fingerCymbal', speed: 1, gain: 0.85, ...fading(0.4), ...hall },
    { s: 'rimClick', n: 1, gain: 1.4, ...fading(0.12) },
    { s: 'rimClick', n: 2, speed: 0.8, wait: 0.045, gain: 0.8, ...fading(0.08) },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'giantDrum', n: 0, speed: 1.2, gain: 0.55, ...fading(0.2) },
    { s: 'sine', note: noteAt(pickByEighth(moundTune, step), 2), gain: 0.65, ...fading(0.22) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'giantDrum', n: 1, speed: 0.8, gain: 1.45, ...fading(0.6), ...hall },
    { s: 'sine', note: noteAt(pickByEighth(moundTune, step), 2), gain: 1.2, ...fading(0.5) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(queenTune, step), 3), vowel: 'u', gain: 0.9, ...sung(0.2) },
    { s: 'whipCrack', n: 0, speed: 1.2, gain: 0.35, ...fading(0.08) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(queenTune, step), 3), vowel: 'a', gain: 1.7, ...sung(0.45), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(queenTune, step) - 4, 3), vowel: 'o', gain: 1.2, ...sung(0.45), ...hall },
    { s: 'whipCrack', n: 1, gain: 0.95, ...fading(0.2) },
    { s: 'giantDrum', n: 1, speed: 0.9, gain: 1.35, ...fading(0.55), ...hall },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
