import { fading, hall, rippling } from '../../voiceTools'
import { organBass, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const petals = [4, 5, 4, 2, 7, 5, 4, 1]
const mantis = [0, 1, 0, 4, 3, 2, 1, 0]
const chopped = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(step % 8 ? 0 : 1, 3), gain: 1.8, ...fading(0.2) },
    { ...organBass(noteAt(0, 2), 0.1), gain: 1.1 },
    { s: 'handClap', n: 0, gain: 1, ...fading(0.1) },
  ],
  chargerAnswer: (step, noteAt) => [
    ...rippling([noteAt(step % 8 ? 0 : 1, 3), noteAt(step % 8 ? 2 : 3, 3), noteAt(step % 8 ? 4 : 5, 3)], 0.025, { s: 'strumstick', gain: 1.5, ...fading(0.32), ...hall }),
    { ...organBass(noteAt(0, 2), 0.22), gain: 1.2 },
    { s: 'handClap', n: 0, gain: 1.1, ...fading(0.2) },
    { s: 'snarePop', n: 0, gain: 0.7, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'danTranh', note: noteAt(pickByEighth(petals, step), 4), gain: 2, ...fading(0.2) },
    { s: 'woodblock', n: 0, speed: 1.5, gain: 1, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'danTranh', note: noteAt(pickByEighth(petals, step), 4), gain: 1.8, ...fading(0.32), ...hall },
    { s: 'harpsichord', note: noteAt(pickByEighth(petals, step), 4), gain: 1.2, ...fading(0.3), ...hall },
    { s: 'woodblock', n: 0, speed: 1.5, gain: 1.1, ...fading(0.08) },
    { s: 'handClap', n: 0, speed: 1.3, gain: 0.7, ...fading(0.12) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'cellosPluck', note: noteAt(0, 2), gain: 1.8, ...fading(0.35) },
    { ...warpedBass(noteAt(0, 2), -5, 0.26), gain: 0.5 },
    { s: 'frameDrum', n: 0, speed: 0.75, gain: 1.3, ...fading(0.35) },
    { s: 'kickDeep', n: 0, gain: 0.75, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'cellosPluck', note: noteAt(0, 2), gain: 1.6, ...fading(0.45), ...hall },
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.1, ...chopped(0.42), ...hall },
    { ...warpedBass(noteAt(1, 2), -7, 0.3), gain: 0.42 },
    { s: 'warDrum', n: 0, speed: 0.85, gain: 1.05, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(pickByEighth(mantis, step), 3), gain: 1.7, ...fading(0.3) },
    { s: 'violinsShort', note: noteAt(pickByEighth(mantis, step), 4), gain: 1.3, ...chopped(0.24) },
    { ...warpedBass(noteAt(pickByEighth(mantis, step), 2), -5, 0.22), gain: 0.55 },
    { s: 'warDrum', n: 1, gain: 1.2, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    ...rippling([noteAt(pickByEighth(mantis, step), 3), noteAt(pickByEighth(mantis, step) + 4, 3), noteAt(pickByEighth(mantis, step), 4)], 0.025, { s: 'strumstick', gain: 1.5, ...fading(0.4), ...hall }),
    { s: 'violinsShort', note: noteAt(pickByEighth(mantis, step), 4), gain: 1.3, ...chopped(0.3), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(mantis, step), 3), gain: 1.2, ...chopped(0.34), ...hall },
    { ...warpedBass(noteAt(pickByEighth(mantis, step), 2), 12, 0.3), gain: 0.45 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1 },
  ],
}
