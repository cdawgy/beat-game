import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const cobraTune = [4, 2, 4, 0, 4, 6, 4, 2]
const skullTune = [0, 0, 2, 0, -1, 0, 4, 2]
const elephantTune = [0, 4, 0, 6, 0, 4, 1, 0]
const low = (seconds: number) => ({ attack: 0.008, release: 0.05, lasts: seconds })
const log = (note: number, seconds: number) => ({ s: 'sine', note, fmi: 2.2, fmh: 1, fmdecay: 0.09, fmsustain: 0.1, penv: 10, pdecay: 0.035, distort: 0.7, ...fading(seconds) })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'conga', n: 1, speed: 1.2, gain: 0.9, ...fading(0.12) },
    { s: 'tomHigh', n: 0, speed: 1.1, gain: 0.55, ...fading(0.12) },
  ],
  chargerAnswer: () => [
    { s: 'conga', n: 2, gain: 1.3, ...fading(0.24), ...hall },
    { s: 'conga', n: 0, wait: 0.06, gain: 0.9, ...fading(0.18) },
    { s: 'tomHigh', n: 1, gain: 1.25, ...fading(0.32), ...hall },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'marimba', note: noteAt(pickByEighth(cobraTune, step), 3), gain: 1.4, ...fading(0.14) },
    { s: 'shakerSlap', n: 0, speed: 1.3, gain: 0.45, ...fading(0.1) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'marimba', note: noteAt(pickByEighth(cobraTune, step), 3), gain: 2, ...fading(0.3), ...hall },
    { s: 'marimba', note: noteAt(pickByEighth(cobraTune, step) + 2, 3), gain: 1.3, wait: 0.03, ...fading(0.26), ...hall },
    { s: 'shakerSlap', n: 1, gain: 0.95, ...fading(0.28) },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'logDrum', n: 1, speed: 0.85, gain: 0.8, ...fading(0.18) },
    log(noteAt(pickByEighth(skullTune, step), 1), 0.22),
    { s: 'kickDeep', n: 0, gain: 0.55, ...fading(0.2) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'logDrum', n: 0, speed: 0.75, gain: 1.2, ...fading(0.4), ...hall },
    { ...log(noteAt(pickByEighth(skullTune, step), 1), 0.5), gain: 1.3 },
    { s: 'kickDeep', n: 1, speed: 0.85, gain: 1.4, ...fading(0.45) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.9 },
  ],
  bossCall: (step, noteAt) => [
    log(noteAt(pickByEighth(elephantTune, step), 2), 0.18),
    { s: 'logDrum', n: 0, gain: 0.5, ...fading(0.14) },
  ],
  bossAnswer: (step, noteAt) => [
    { ...log(noteAt(pickByEighth(elephantTune, step), 2), 0.45), gain: 1.3 },
    { s: 'logDrum', n: 0, speed: 0.8, gain: 1, ...fading(0.3), ...hall },
    ...(step % 16 < 2 ? [{ s: 'hornsShort', note: noteAt(pickByEighth(elephantTune, step), 3), gain: 1.3, ...low(0.4), ...hall }] : []),
    { s: 'giantDrum', n: 1, speed: 0.8, gain: 1.35, ...fading(0.6), ...hall },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
