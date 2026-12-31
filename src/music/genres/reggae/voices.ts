import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const goatTune = [4, 2, 4, 6, 4, 3, 2, 0]
const tortoiseTune = [0, 0, 2, 4, 3, 2, 0, -1]
const trudging = (step: number) => (step % 8 ? 0 : -3)
const chord = (seconds: number) => ({ attack: 0.008, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'conga', n: 0, speed: 1.1, gain: 1, ...fading(0.13) },
    { s: 'tomLow', n: 0, speed: 1.3, gain: 0.7, ...fading(0.16) },
  ],
  chargerAnswer: () => [
    { s: 'conga', n: 2, gain: 1.2, ...fading(0.24), ...hall },
    { s: 'conga', n: 3, wait: 0.06, gain: 0.95, ...fading(0.2) },
    { s: 'tomLow', n: 1, gain: 1.2, ...fading(0.35), ...hall },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(pickByEighth(goatTune, step), 3), gain: 1.4, ...fading(0.16) },
    { s: 'rimClick', n: 0, gain: 0.8, ...fading(0.07) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(pickByEighth(goatTune, step), 3), gain: 1.8, ...fading(0.3), ...hall },
    { s: 'strumstick', note: noteAt(pickByEighth(goatTune, step) - 3, 3), gain: 1.2, wait: 0.025, ...fading(0.28), ...hall },
    { s: 'rimClick', n: 1, gain: 1.3, ...fading(0.1) },
  ],
  drifterCall: () => [{ s: 'shakerSlap', n: 0, speed: 1.3, gain: 0.7, ...fading(0.14) }],
  drifterAnswer: () => [
    { s: 'shakerSlap', n: 1, gain: 1.2, ...fading(0.35), ...hall },
    { s: 'shakerSlap', n: 0, speed: 0.85, wait: 0.07, gain: 0.8, ...fading(0.25) },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(trudging(step), 2), gain: 1.5, ...fading(0.3) },
    { s: 'frameDrum', n: 0, speed: 0.8, gain: 0.9, ...fading(0.3) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(trudging(step), 2), gain: 1.8, ...fading(0.5), ...hall },
    { s: 'bassPluck', note: noteAt(trudging(step) - 3, 2), gain: 1, ...fading(0.4) },
    { s: 'frameDrum', n: 1, speed: 0.65, gain: 1.3, ...fading(0.5), ...hall },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(tortoiseTune, step), 3), gain: 1.1, ...chord(0.2) },
    { s: 'giantDrum', n: 0, speed: 1.15, gain: 0.7, ...fading(0.25) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(tortoiseTune, step), 3), gain: 1.4, ...chord(0.38), ...hall },
    { s: 'organ', note: noteAt(pickByEighth(tortoiseTune, step) + 2, 3), gain: 1, ...chord(0.38), ...hall },
    { s: 'bassPluck', note: noteAt(pickByEighth(tortoiseTune, step), 1), gain: 1.5, ...fading(0.45) },
    { s: 'giantDrum', n: 1, speed: 0.8, gain: 1.3, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
