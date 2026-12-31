import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const gunnerTune = [7, 7, 4, 7, 9, 7, 4, 2]
const captainTune = [0, 0, 4, 4, 2, 3, 1, 0]
const butting = (step: number) => (step % 8 ? 0 : 4)
const sung = (seconds: number) => ({ attack: 0.006, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(butting(step), 3), gain: 1.3, ...fading(0.18) },
    { s: 'bassPluck', note: noteAt(butting(step), 2), gain: 1.2, ...fading(0.18) },
    { s: 'fieldSnare', n: 0, speed: 1.15, gain: 0.8, ...fading(0.1) },
    { s: 'frameDrum', n: 0, gain: 1, ...fading(0.16) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(butting(step), 3), gain: 1.3, ...fading(0.28), ...hall },
    { s: 'strumstick', note: noteAt(butting(step) + 4, 3), gain: 1, ...fading(0.26) },
    { s: 'bassPluck', note: noteAt(butting(step), 2), gain: 1.25, ...fading(0.26) },
    { s: 'fieldSnare', n: 1, gain: 0.9, ...fading(0.2) },
    { s: 'handClap', n: 0, gain: 0.8, ...fading(0.18) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'recorder', note: noteAt(pickByEighth(gunnerTune, step), 4), gain: 1.5, ...sung(0.16) },
    { s: 'woodblock', n: 0, speed: 1.4, gain: 1, ...fading(0.06) },
    { s: 'drumRim', n: 0, speed: 1.3, gain: 0.7, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'recorder', note: noteAt(pickByEighth(gunnerTune, step), 4), gain: 1.55, ...sung(0.26), ...hall },
    { s: 'marimba', note: noteAt(pickByEighth(gunnerTune, step), 4), gain: 1.5, ...fading(0.26) },
    { s: 'whipCrack', n: 1, speed: 1.2, gain: 0.8, ...fading(0.18) },
    { s: 'woodblock', n: 1, speed: 1.3, gain: 1, ...fading(0.08) },
    { s: 'handClap', n: 1, speed: 1.3, gain: 0.7, ...fading(0.12) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'cellosShort', note: noteAt(0, 2), gain: 1.45, ...sung(0.3) },
    { s: 'anvil', n: 0, speed: 0.55, gain: 0.55, ...fading(0.3) },
    { s: 'warDrum', n: 1, speed: 0.8, gain: 0.95, ...fading(0.35) },
    { s: 'kickDeep', n: 0, speed: 0.85, gain: 0.8, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'cellosShort', note: noteAt(0, 2), gain: 1.45, ...sung(0.45), ...hall },
    { s: 'brakeDrum', n: 1, speed: 0.55, gain: 0.55, ...fading(0.4) },
    { s: 'anvil', n: 2, speed: 0.45, gain: 0.45, ...fading(0.4) },
    { s: 'giantDrum', n: 0, speed: 0.75, gain: 0.95, ...fading(0.55) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(captainTune, step), 3), gain: 1.6, ...sung(0.26) },
    { s: 'choir', note: noteAt(pickByEighth(captainTune, step) + 4, 3), gain: 1.2, ...sung(0.26) },
    { s: 'cellosShort', note: noteAt(pickByEighth(captainTune, step), 2), gain: 1.3, ...sung(0.24) },
    { s: 'warDrum', n: 1, gain: 1.15, ...fading(0.35) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(captainTune, step), 3), gain: 1.65, ...sung(0.34), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(captainTune, step) + 4, 3), gain: 1.35, ...sung(0.34), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(captainTune, step), 4), gain: 1.2, ...fading(0.3) },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { s: 'anvil', n: 1, speed: 0.7, gain: 0.45, ...fading(0.35) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
