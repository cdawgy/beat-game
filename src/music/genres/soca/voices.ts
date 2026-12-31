import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const gunnerTune = [7, 4, 5, 7, 6, 4, 2, 4]
const roosterTune = [4, 4, 7, 4, 6, 5, 4, 2]
const stomping = (step: number) => (step % 8 ? 0 : -3)
const blast = (seconds: number) => ({ attack: 0.008, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'snareRoll', n: 0, speed: 1.2, gain: 0.55, ...fading(0.14) },
    { s: 'tomHigh', n: 0, gain: 0.8, ...fading(0.13) },
  ],
  chargerAnswer: () => [
    { s: 'snareRoll', n: 0, gain: 0.9, ...fading(0.35), ...hall },
    { s: 'tomHigh', n: 1, gain: 1.2, ...fading(0.26), ...hall },
    { s: 'tomHigh', n: 0, speed: 0.75, wait: 0.06, gain: 0.9, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'marimba', note: noteAt(pickByEighth(gunnerTune, step), 3), gain: 1.6, ...fading(0.15) },
    { s: 'cowbell', n: 1, speed: 1.2, gain: 0.45, ...fading(0.07) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'marimba', note: noteAt(pickByEighth(gunnerTune, step), 3), gain: 2, ...fading(0.3), ...hall },
    { s: 'marimba', note: noteAt(pickByEighth(gunnerTune, step) - 2, 3), gain: 1.3, wait: 0.03, ...fading(0.28), ...hall },
    { s: 'cowbell', n: 0, gain: 0.9, ...fading(0.18) },
  ],
  drifterCall: () => [{ s: 'ballWhistle', speed: 1.3, gain: 0.3, ...fading(0.12) }],
  drifterAnswer: () => [{ s: 'ballWhistle', speed: 1.1, gain: 0.6, ...fading(0.3), ...hall }],
  crusherCall: (step, noteAt) => [
    { s: 'timpani', note: noteAt(stomping(step), 2), gain: 1.1, ...fading(0.3) },
    { s: 'kickHard', n: 0, speed: 0.85, gain: 0.8, ...fading(0.25) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'timpani', note: noteAt(stomping(step), 2), gain: 1.6, ...fading(0.6), ...hall },
    { s: 'kickHard', n: 1, speed: 0.75, gain: 1.25, ...fading(0.45) },
    { s: 'tomLow', n: 1, speed: 0.7, gain: 0.8, ...fading(0.35) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'trumpetsShort', note: noteAt(pickByEighth(roosterTune, step), 3), gain: 1, ...blast(0.18) },
    { s: 'fieldSnare', n: 0, speed: 1.2, gain: 0.65, ...fading(0.12) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'trumpetsShort', note: noteAt(pickByEighth(roosterTune, step), 3), gain: 1.4, ...blast(0.34), ...hall },
    { s: 'trumpetsShort', note: noteAt(pickByEighth(roosterTune, step) + 2, 3), gain: 1, ...blast(0.34), ...hall },
    { s: 'fieldSnare', n: 1, gain: 1.2, ...fading(0.3), ...hall },
    { s: 'timpani', note: noteAt(0, 2), gain: 1.4, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
