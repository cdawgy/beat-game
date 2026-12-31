import { fading, hall } from '../../voiceTools'
import { organBass, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const lampTune = [4, 6, 7, 4, 9, 7, 6, 4]
const engineTune = [0, 0, 3, 0, 4, 3, 0, 6]
const shoving = (step: number) => (step % 8 ? 0 : 4)
const chopped = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(shoving(step), 2), gain: 1.3, ...fading(0.2) },
    { s: 'cellosShort', note: noteAt(shoving(step), 2), gain: 1.3, ...fading(0.18) },
    { s: 'brakeDrum', n: 0, speed: 1.3, gain: 0.45, ...fading(0.1) },
    { s: 'snareSoft', n: 0, gain: 0.9, ...fading(0.1) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(shoving(step), 2), gain: 1.15, ...fading(0.3), ...hall },
    { s: 'piano', note: noteAt(shoving(step), 3), gain: 1, ...fading(0.3), ...hall },
    { s: 'cellosShort', note: noteAt(shoving(step), 2), gain: 1.2, ...fading(0.26) },
    { s: 'brakeDrum', n: 0, gain: 0.55, ...fading(0.3) },
    { s: 'snarePop', n: 0, gain: 0.8, ...fading(0.22) },
    { s: 'tomLow', n: 0, gain: 0.9, ...fading(0.24) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(lampTune, step), 4), gain: 1.6, ...fading(0.18) },
    { s: 'fingerCymbal', n: 0, speed: 1.2, gain: 0.45, ...fading(0.12) },
    { s: 'rimClick', n: 0, speed: 1.2, gain: 1.1, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(lampTune, step), 4), gain: 1.4, ...fading(0.3), ...hall },
    { s: 'handChimes', note: noteAt(pickByEighth(lampTune, step), 4), gain: 1.1, ...fading(0.4), ...hall },
    { s: 'fingerCymbal', n: 0, gain: 0.55, ...fading(0.3) },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 1.25, ...fading(0.08) },
    { s: 'snareSoft', n: 1, speed: 1.4, gain: 0.7, ...fading(0.1) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.45, ...chopped(0.32) },
    { ...organBass(noteAt(0, 1), 0.28), gain: 0.9 },
    { s: 'kickHard', n: 0, speed: 0.8, gain: 0.75, ...fading(0.3) },
    { s: 'tomLow', n: 0, speed: 0.7, gain: 1.2, ...fading(0.32) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.2, ...chopped(0.45), ...hall },
    { ...warpedBass(noteAt(0, 2), 7, 0.36), gain: 0.4 },
    { s: 'warDrum', n: 0, speed: 0.85, gain: 1.05, ...fading(0.6) },
    { s: 'brakeDrum', n: 1, speed: 0.6, gain: 0.45, ...fading(0.5) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(engineTune, step), 3), gain: 1.7, ...chopped(0.24) },
    { s: 'organ', note: noteAt(pickByEighth(engineTune, step), 4), gain: 1.5, ...chopped(0.22) },
    { ...warpedBass(noteAt(pickByEighth(engineTune, step), 2), -5, 0.22), gain: 0.55 },
    { s: 'warDrum', n: 1, gain: 1.2, ...fading(0.4) },
    { s: 'brakeDrum', n: 0, gain: 0.45, ...fading(0.25) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(engineTune, step), 3), gain: 1.5, ...chopped(0.28), ...hall },
    { s: 'organ', note: noteAt(pickByEighth(engineTune, step), 4), gain: 1.35, ...chopped(0.26), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(engineTune, step), 4), gain: 1.2, ...fading(0.3) },
    { s: 'piano', note: noteAt(pickByEighth(engineTune, step), 2), gain: 1.2, ...fading(0.3) },
    { ...warpedBass(noteAt(pickByEighth(engineTune, step), 2), 12, 0.28), gain: 0.48 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
