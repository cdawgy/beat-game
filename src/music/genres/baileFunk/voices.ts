import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const kiteTune = [7, 8, 7, 4, 11, 8, 7, 5]
const wallTune = [0, 0, 1, 0, 0, -1, 0, -2]
const jaguarTune = [0, 0, 1, 0, 4, 1, 0, 0]
const rung = (seconds: number) => ({ attack: 0.002, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'conga', n: 1, speed: 1.3, gain: 0.7, ...fading(0.08) },
    { s: 'snareDub', n: 0, speed: 1.2, gain: 0.45, ...fading(0.07) },
  ],
  chargerAnswer: () => [
    { s: 'conga', n: 0, speed: 0.9, gain: 1.4, ...fading(0.24), ...hall },
    { s: 'conga', n: 2, wait: 0.05, gain: 0.9, ...fading(0.14) },
    { s: 'snareDub', n: 1, gain: 1.25, ...fading(0.3), ...hall },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(kiteTune, step), 5), gain: 0.4, ...rung(0.1) },
    { s: 'handClap', n: 1, speed: 1.3, gain: 0.45, ...fading(0.07) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(kiteTune, step), 5), gain: 1.1, ...rung(0.35), ...hall },
    { s: 'glockenspiel', note: noteAt(pickByEighth(kiteTune, step) - 3, 5), gain: 0.7, wait: 0.04, ...rung(0.3) },
    { s: 'handClap', n: 0, gain: 1.45, ...fading(0.2), ...hall },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'sine', note: noteAt(pickByEighth(wallTune, step), 2), gain: 0.8, attack: 0.003, release: 0.05, lasts: 0.2 },
    { s: 'kickHard', n: 0, speed: 0.85, gain: 0.7, ...fading(0.2) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'sine', note: noteAt(pickByEighth(wallTune, step), 2), fmi: 1.5, fmh: 1, distort: 0.8, gain: 1, attack: 0.003, release: 0.08, lasts: 0.5 },
    { s: 'kickHard', n: 1, speed: 0.7, gain: 1.35, ...fading(0.45), ...hall },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'didgeridoo', note: noteAt(pickByEighth(jaguarTune, step), 1), gain: 0.85, ...rung(0.22) },
    { s: 'vibraslap', n: 0, speed: 1.5, gain: 0.35, ...fading(0.15) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'didgeridoo', note: noteAt(pickByEighth(jaguarTune, step), 1), gain: 1.8, ...rung(0.55), ...hall },
    { s: 'vibraslap', n: 0, gain: 1.1, ...fading(0.6), ...hall },
    { s: 'kickHard', n: 0, gain: 1.4, ...fading(0.4) },
    { s: 'kickHard', n: 1, speed: 0.8, wait: 0.08, gain: 0.8, ...fading(0.3) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
