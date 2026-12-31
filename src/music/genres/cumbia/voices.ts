import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const slingTune = [4, 7, 6, 4, 2, 4, 0, 2]
const condorTune = [7, 4, 9, 7, 6, 4, 8, 7]
const blown = (seconds: number) => ({ attack: 0.015, release: 0.06, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'bongo', n: 1, speed: 0.95, gain: 0.75, ...fading(0.1) },
    { s: 'cabasa', n: 1, speed: 1.1, gain: 0.45, ...fading(0.07) },
  ],
  chargerAnswer: () => [
    { s: 'bongo', n: 0, speed: 0.85, gain: 1.35, ...fading(0.24), ...hall },
    { s: 'bongo', n: 1, wait: 0.06, gain: 0.95, ...fading(0.16) },
    { s: 'cabasa', n: 0, speed: 0.9, gain: 1.15, ...fading(0.22) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'ocarina', note: noteAt(pickByEighth(slingTune, step), 4), gain: 0.55, ...blown(0.11) },
    { s: 'woodblock', n: 1, speed: 1.2, gain: 0.6, ...fading(0.07) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'ocarina', note: noteAt(pickByEighth(slingTune, step), 4), gain: 1.3, ...blown(0.3), ...hall },
    { s: 'ocarina', note: noteAt(pickByEighth(slingTune, step) - 2, 4), gain: 0.75, wait: 0.03, ...blown(0.26), ...hall },
    { s: 'woodblock', n: 0, gain: 1.5, ...fading(0.13), ...hall },
  ],
  crusherCall: () => [
    { s: 'frameDrum', n: 0, speed: 0.95, gain: 0.8, ...fading(0.2) },
    { s: 'tomLow', n: 0, speed: 0.9, gain: 0.5, ...fading(0.18) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'frameDrum', n: 1, speed: 0.7, gain: 1.5, ...fading(0.45), ...hall },
    { s: 'tomLow', n: 1, speed: 0.65, gain: 1.35, ...fading(0.5), ...hall },
    { s: 'tomLow', n: 0, speed: 0.8, wait: 0.07, gain: 0.8, ...fading(0.3) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.9 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'recorder', note: noteAt(pickByEighth(condorTune, step), 4), gain: 0.65, ...blown(0.18) },
    { s: 'giantDrum', n: 1, speed: 1.3, gain: 0.4, ...fading(0.16) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'recorder', note: noteAt(pickByEighth(condorTune, step), 4), gain: 1.4, ...blown(0.42), ...hall },
    { s: 'recorder', note: noteAt(pickByEighth(condorTune, step), 3), gain: 0.9, ...blown(0.42), ...hall },
    { s: 'cymbalScrape', speed: 1.3, gain: 0.55, ...fading(0.5), ...hall },
    { s: 'giantDrum', n: 0, gain: 1.4, ...fading(0.6), ...hall },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
