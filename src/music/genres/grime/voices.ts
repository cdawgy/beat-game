import { fading, hall } from '../../voiceTools'
import { organBass, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const ringerTune = [4, 7, 8, 7, 11, 8, 7, 4]
const colossusTune = [0, 4, 1, 0, 3, 1, 4, 7]
const butting = (step: number) => (step % 8 ? 0 : 1)
const rung = (seconds: number) => ({ attack: 0.003, release: 0.08, lasts: seconds })
const square = (seconds: number) => ({ s: 'square', cutoff: 1500, attack: 0.003, decay: seconds, sustain: 0.5, release: 0.03, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(butting(step), 3), gain: 2, ...fading(0.18) },
    { ...organBass(noteAt(butting(step), 2), 0.1), gain: 1.5 },
    { s: 'cowbell', n: 0, speed: 0.8, gain: 0.55, ...fading(0.1) },
    { s: 'snareGarage', n: 0, speed: 1.15, gain: 0.8, ...fading(0.1) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(butting(step), 3), gain: 1.8, ...fading(0.28), ...hall },
    { ...square(0.2), note: noteAt(butting(step), 3), gain: 0.4 },
    { ...organBass(noteAt(butting(step), 2), 0.2), gain: 1.25 },
    { s: 'cowbell', n: 0, speed: 0.7, gain: 0.55, ...fading(0.2) },
    { s: 'snareGarage', n: 0, gain: 0.9, ...fading(0.22) },
    { s: 'clapWide', n: 0, gain: 0.6, ...fading(0.18) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'handChimes', note: noteAt(pickByEighth(ringerTune, step), 4), gain: 1.6, ...rung(0.14) },
    { s: 'danTranh', note: noteAt(pickByEighth(ringerTune, step), 4), gain: 1.2, ...fading(0.14) },
    { s: 'rimClick', n: 0, speed: 1.35, gain: 1.1, ...fading(0.05) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'handChimes', note: noteAt(pickByEighth(ringerTune, step), 4), gain: 1.5, ...rung(0.3), ...hall },
    { s: 'handChimes', note: noteAt(pickByEighth(ringerTune, step), 4), gain: 0.7, wait: 0.11, ...rung(0.22), ...hall },
    { s: 'danTranh', note: noteAt(pickByEighth(ringerTune, step), 4), gain: 1.5, ...fading(0.3), ...hall },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 1.25, ...fading(0.08) },
    { s: 'clapWide', n: 1, speed: 1.4, gain: 0.7, ...fading(0.12) },
  ],
  crusherCall: (_, noteAt) => [
    { ...square(0.28), note: noteAt(0, 2), cutoff: 600, gain: 0.55 },
    { s: 'cellosShort', note: noteAt(0, 2), gain: 1.3, ...fading(0.3) },
    { s: 'kickHard', n: 0, speed: 0.85, gain: 0.8, ...fading(0.3) },
    { s: 'brakeDrum', n: 0, speed: 0.6, gain: 0.6, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { ...warpedBass(noteAt(0, 2), 12, 0.38), gain: 0.4 },
    { s: 'cellosShort', note: noteAt(0, 2), gain: 1.15, ...fading(0.4), ...hall },
    { s: 'kickHard', n: 0, speed: 0.75, gain: 0.75, ...fading(0.4) },
    { s: 'giantDrum', n: 0, speed: 0.85, gain: 1, ...fading(0.6) },
    { s: 'brakeDrum', n: 0, speed: 0.5, gain: 0.55, ...fading(0.45) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.02 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'tubularBells', note: noteAt(pickByEighth(colossusTune, step), 3), gain: 1.4, ...rung(0.34) },
    { s: 'choir', note: noteAt(pickByEighth(colossusTune, step), 3), gain: 1.6, ...rung(0.22) },
    { ...square(0.2), note: noteAt(pickByEighth(colossusTune, step), 2), cutoff: 900, gain: 0.45 },
    { s: 'warDrum', n: 1, gain: 1.2, ...fading(0.4) },
    { s: 'kickHard', n: 0, gain: 0.7, ...fading(0.3) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'tubularBells', note: noteAt(pickByEighth(colossusTune, step), 3), gain: 1.4, ...rung(0.5), ...hall },
    { s: 'tubularBells', note: noteAt(pickByEighth(colossusTune, step), 3), gain: 0.65, wait: 0.14, ...rung(0.34), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(colossusTune, step), 3), gain: 1.4, ...rung(0.3), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(colossusTune, step), 4), gain: 1.1, ...rung(0.3), ...hall },
    { ...warpedBass(noteAt(pickByEighth(colossusTune, step), 2), 12, 0.28), gain: 0.42 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.07 },
  ],
}
