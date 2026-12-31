import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const owlTune = [7, 4, 8, 7, 4, 6, 7, 11]
const motherTune = [0, 1, 0, -3, 0, 4, 3, 1]
const bowed = (seconds: number) => ({ attack: 0.008, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(step % 8 ? 1 : 0, 2), gain: 0.65, ...fading(0.13) },
    { s: 'snarePop', n: 0, speed: 1.3, gain: 0.4, ...fading(0.08) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(step % 8 ? 1 : 0, 2), gain: 1.35, ...fading(0.3), ...hall },
    { s: 'cellosShort', note: noteAt(step % 8 ? 5 : 4, 2), gain: 0.9, wait: 0.02, ...fading(0.25) },
    { s: 'snarePop', n: 0, speed: 0.9, gain: 1.25, ...fading(0.25), ...hall },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'ocarina', note: noteAt(pickByEighth(owlTune, step), 3), gain: 0.45, ...bowed(0.11) },
    { s: 'woodblock', n: 0, speed: 1.2, gain: 0.45, ...fading(0.05) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'ocarina', note: noteAt(pickByEighth(owlTune, step), 3), gain: 1.2, ...bowed(0.34), ...hall },
    { s: 'ocarina', note: noteAt(pickByEighth(owlTune, step) - 2, 3), gain: 0.7, wait: 0.1, ...bowed(0.24), ...hall },
    { s: 'woodblock', n: 1, gain: 1.35, ...fading(0.12), ...hall },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'frameDrum', n: 0, speed: 0.9, gain: 0.55, ...fading(0.2) },
    { ...subDrop(noteAt(0, 2), 0.24), gain: 0.65 },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'frameDrum', n: 0, speed: 0.65, gain: 1.45, ...fading(0.45), ...hall },
    { s: 'frameDrum', n: 1, speed: 0.8, wait: 0.07, gain: 0.8, ...fading(0.3) },
    { ...subDrop(noteAt(0, 2), 0.6), gain: 1.05 },
  ],
  drifterCall: () => [{ s: 'cymbalScrape', speed: 1.8, gain: 0.18, ...fading(0.12) }],
  drifterAnswer: () => [
    { s: 'cymbalScrape', speed: 1.2, gain: 0.6, ...fading(0.45), ...hall },
    { s: 'cymbalScrape', speed: 0.9, wait: 0.08, gain: 0.35, ...fading(0.35) },
  ],
  bossCall: (step, noteAt) => [
    { s: 'cellosLong', note: noteAt(pickByEighth(motherTune, step), 2), gain: 0.65, ...bowed(0.22) },
    { s: 'snareRoll', gain: 0.3, ...fading(0.18) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'cellosLong', note: noteAt(pickByEighth(motherTune, step), 2), gain: 1.4, ...bowed(0.5), ...hall },
    { s: 'cellosLong', note: noteAt(pickByEighth(motherTune, step) - 3, 2), gain: 0.9, ...bowed(0.45) },
    { s: 'snareRoll', gain: 0.8, ...fading(0.4) },
    { s: 'giantDrum', n: 0, speed: 0.85, gain: 1.35, ...fading(0.55), ...hall },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
