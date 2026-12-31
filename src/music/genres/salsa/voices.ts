import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const dartTune = [7, 4, 6, 4, 9, 7, 11, 6]
const golemTune = [0, 0, -1, 0, 3, 0, -3, -1]
const kingTune = [0, 0, 4, 0, 5, 4, 2, -1]
const plucked = (seconds: number) => ({ attack: 0.002, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'timpani', note: noteAt(pickByEighth(golemTune, step), 2), gain: 0.65, ...fading(0.15) },
    { s: 'conga', n: 0, speed: 1.2, gain: 0.55, ...fading(0.08) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'timpani', note: noteAt(pickByEighth(golemTune, step), 2), gain: 1.45, ...fading(0.4), ...hall },
    { s: 'conga', n: 2, gain: 1.3, ...fading(0.22), ...hall },
    { s: 'conga', n: 0, wait: 0.06, gain: 0.85, ...fading(0.12) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'danTranh', note: noteAt(pickByEighth(dartTune, step), 3), gain: 0.55, ...plucked(0.11) },
    { s: 'bongo', n: 1, speed: 1.3, gain: 0.45, ...fading(0.07) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'danTranh', note: noteAt(pickByEighth(dartTune, step), 3), gain: 1.35, ...plucked(0.35), ...hall },
    { s: 'danTranh', note: noteAt(pickByEighth(dartTune, step) - 2, 3), gain: 0.85, wait: 0.025, ...plucked(0.3) },
    { s: 'bongo', n: 0, gain: 1.4, ...fading(0.16), ...hall },
  ],
  crusherCall: () => [
    { s: 'gong', speed: 2, gain: 0.35, ...fading(0.2) },
    { s: 'giantDrum', n: 1, speed: 1.1, gain: 0.7, ...fading(0.22) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'gong', speed: 1.2, gain: 0.75, ...fading(0.8), ...hall },
    { s: 'giantDrum', n: 0, speed: 0.75, gain: 1.5, ...fading(0.6), ...hall },
    { s: 'giantDrum', n: 2, wait: 0.08, gain: 0.7, ...fading(0.3) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'trombonesShort', note: noteAt(pickByEighth(kingTune, step), 3), gain: 0.55, attack: 0.01, release: 0.05, lasts: 0.18 },
    { s: 'warDrum', n: 1, gain: 0.45, ...fading(0.16) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'trombonesShort', note: noteAt(pickByEighth(kingTune, step), 3), gain: 1.3, attack: 0.01, release: 0.08, lasts: 0.4, ...hall },
    { s: 'trombonesShort', note: noteAt(pickByEighth(kingTune, step), 2), gain: 1.1, attack: 0.01, release: 0.08, lasts: 0.4 },
    { s: 'gong', gain: 0.65, ...fading(1), ...hall },
    { s: 'warDrum', n: 0, gain: 1.4, ...fading(0.55), ...hall },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
