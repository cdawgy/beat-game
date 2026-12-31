import { fading, hall } from '../../voiceTools'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const trumpeterTune = [7, 8, 7, 4, 3, 4, 1, 0]
const bassTune = [0, 1, 3, 4, 3, 1, 0, -1]
const pianoTune = [0, 0, 1, 0, -1, 0, 3, 1]
const leaderTune = [4, 7, 8, 7, 4, 3, 1, 0]
const short = (seconds: number) => ({ attack: 0.008, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(pickByEighth(bassTune, step), 1), gain: 1.1, ...fading(0.16) },
    { s: 'snare', n: 0, speed: 1.3, gain: 0.45, ...fading(0.08) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(pickByEighth(bassTune, step), 1), gain: 1.8, ...fading(0.4), ...hall },
    { s: 'bassPluck', note: noteAt(pickByEighth(bassTune, step) + 4, 1), gain: 1.2, wait: 0.06, ...fading(0.3) },
    { s: 'snare', n: 1, gain: 1.2, ...fading(0.26), ...hall },
    { s: 'snare', n: 2, speed: 0.85, wait: 0.05, gain: 0.7, ...fading(0.16) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'mutedTrumpet', note: noteAt(pickByEighth(trumpeterTune, step), 4), gain: 0.7, ...short(0.12) },
    { s: 'rimClick', n: 0, speed: 1.2, gain: 0.55, ...fading(0.05) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'mutedTrumpet', note: noteAt(pickByEighth(trumpeterTune, step), 4), gain: 1.55, ...short(0.3), ...hall },
    { s: 'mutedTrumpet', note: noteAt(pickByEighth(trumpeterTune, step) - 3, 4), gain: 0.95, ...short(0.26), ...hall },
    { s: 'rimClick', n: 1, gain: 1.2, ...fading(0.1) },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(pianoTune, step), 2), gain: 0.9, ...fading(0.22) },
    { s: 'warDrumMuted', n: 0, speed: 1.15, gain: 0.55, ...fading(0.18) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(pianoTune, step), 2), gain: 1.7, ...fading(0.6), ...hall },
    { s: 'piano', note: noteAt(pickByEighth(pianoTune, step) + 1, 2), gain: 1.1, ...fading(0.5) },
    { s: 'warDrumMuted', n: 1, speed: 0.8, gain: 1.45, ...fading(0.5), ...hall },
    { s: 'sine', note: noteAt(pickByEighth(pianoTune, step), 2), gain: 0.8, ...fading(0.4) },
  ],
  bossCall: (step, noteAt) => [
    { s: 'trumpets', note: noteAt(pickByEighth(leaderTune, step), 4), gain: 0.55, ...short(0.14) },
    { s: 'warDrum', n: 0, speed: 1.2, gain: 0.5, ...fading(0.18) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'trumpets', note: noteAt(pickByEighth(leaderTune, step), 4), gain: 1.3, ...short(0.45), ...hall },
    { s: 'saxophone', note: noteAt(pickByEighth(leaderTune, step) - 2, 3), gain: 1.5, ...short(0.45), ...hall },
    { s: 'trombonesShort', note: noteAt(pickByEighth(leaderTune, step) - 4, 3), gain: 1.3, ...short(0.4), ...hall },
    { s: 'warDrum', n: 1, speed: 0.85, gain: 1.45, ...fading(0.65), ...hall },
    { s: 'sine', note: noteAt(pickByEighth(leaderTune, step), 2), gain: 0.8, ...short(0.35) },
  ],
}
