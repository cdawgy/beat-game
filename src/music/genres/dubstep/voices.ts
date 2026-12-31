import { fading, hall, pulsing } from '../../voiceTools'
import { growl, subDrop, wobble } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const icicleTune = [7, 8, 7, 4, 7, 11, 8, 7]
const summitTune = [0, 4, 2, 5, 4, 0, 2, 4]
const ramming = (step: number) => (step % 8 ? 1 : 0)
const wobbling = pulsing(16)

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(ramming(step), 2), gain: 1.15, ...fading(0.16) },
    { s: 'snareDub', n: 0, speed: 1.25, gain: 0.67, ...fading(0.12) },
    { s: 'anvil', n: 1, speed: 0.9, gain: 0.47, ...fading(0.08) },
    { ...growl(noteAt(ramming(step), 2), 'e', 0.15), gain: 0.9 },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(ramming(step), 2), gain: 1.16, ...fading(0.26), ...hall },
    { s: 'snareDub', n: 0, gain: 0.75, ...fading(0.28) },
    { s: 'tomLow', n: 0, speed: 1.1, gain: 1.35, ...fading(0.3) },
    { s: 'anvil', n: 1, speed: 0.75, gain: 0.46, ...fading(0.16) },
    { ...growl(noteAt(ramming(step), 2), 'a', 0.26), gain: 0.48 },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'danTranh', note: noteAt(pickByEighth(icicleTune, step), 4), gain: 1.28, ...fading(0.2) },
    { s: 'psaltery', note: noteAt(pickByEighth(icicleTune, step), 4), begin: 0.25, gain: 1.18, ...fading(0.16) },
    { s: 'glockenspiel', note: noteAt(pickByEighth(icicleTune, step), 5), gain: 0.62, ...fading(0.12) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'danTranh', note: noteAt(pickByEighth(icicleTune, step), 4), gain: 1.24, ...fading(0.3), ...hall },
    { s: 'psaltery', note: noteAt(pickByEighth(icicleTune, step), 4), begin: 0.25, gain: 1.14, ...fading(0.26), ...hall },
    { s: 'glockenspiel', note: noteAt(pickByEighth(icicleTune, step), 5), gain: 0.69, ...fading(0.3), ...hall },
    { s: 'snareDub', n: 1, speed: 1.7, gain: 0.66, ...fading(0.09) },
    { s: 'hatOpen', n: 0, gain: 0.34, ...fading(0.14) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'timpani', note: noteAt(0, 2), gain: 0.83, ...fading(0.4) },
    { s: 'kickDeep', n: 0, speed: 0.85, gain: 0.64, ...fading(0.3) },
    { s: 'giantDrum', n: 1, speed: 0.75, gain: 0.86, ...fading(0.35) },
    { ...wobble(noteAt(0, 2), 900, 0.32), gain: 2.34 },
    { ...subDrop(noteAt(0, 2), 0.32), gain: 1.03 },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'timpani', note: noteAt(0, 2), gain: 0.65, ...fading(0.6), ...hall },
    { s: 'kickDeep', n: 0, speed: 0.75, gain: 0.57, ...fading(0.4) },
    { s: 'warDrum', n: 0, speed: 0.8, gain: 0.87, ...fading(0.6) },
    { s: 'anvil', n: 0, speed: 0.45, gain: 0.33, ...fading(0.3) },
    { ...wobble(noteAt(0, 2), 1500, 0.36), gain: 2.81 },
    { ...subDrop(noteAt(0, 2), 0.55), gain: 0.98 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(pickByEighth(summitTune, step), 4), gain: 1.25, ...fading(0.22) },
    { s: 'cellosShort', note: noteAt(pickByEighth(summitTune, step), 3), gain: 1.31, ...fading(0.26) },
    { s: 'timpani', note: noteAt(0, 2), gain: 0.76, ...fading(0.5) },
    { ...growl(noteAt(pickByEighth(summitTune, step), 2), 'o', 0.24), gain: 0.45 },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(pickByEighth(summitTune, step), 4), gain: 1.31, ...fading(0.3), ...hall },
    { s: 'cellosShort', note: noteAt(pickByEighth(summitTune, step), 3), gain: 1.32, ...fading(0.34), ...hall },
    { ...growl(noteAt(pickByEighth(summitTune, step), 2), 'a', 0.4), ...wobbling, gain: 2.16 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.16, ...fading(0.6) },
    { s: 'snareDub', n: 0, speed: 0.8, gain: 0.44, ...fading(0.35) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.05 },
  ],
}
