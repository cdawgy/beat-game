import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const spitterTune = [4, 7, 4, 5, 4, 2, 1, 2]
const rootTune = [0, 0, 1, 0, 4, 0, -1, 0]
const witheredTune = [0, 1, 0, 4, 0, 5, 4, -1]
const droned = (seconds: number) => ({ attack: 0.012, release: 0.07, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'tomHigh', n: 1, speed: 1.3, gain: 0.7, ...fading(0.09) },
    { s: 'snarePop', n: 0, speed: 1.15, gain: 0.5, ...fading(0.08) },
  ],
  chargerAnswer: () => [
    { s: 'tomHigh', n: 0, gain: 1.35, ...fading(0.24), ...hall },
    { s: 'tomHigh', n: 1, speed: 0.8, wait: 0.06, gain: 0.95, ...fading(0.18) },
    { s: 'snarePop', n: 1, gain: 1.2, ...fading(0.22), ...hall },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'danTranh', note: noteAt(pickByEighth(spitterTune, step), 3), gain: 1.2, ...fading(0.13) },
    { s: 'vibraslap', speed: 2, gain: 0.2, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'danTranh', note: noteAt(pickByEighth(spitterTune, step), 3), gain: 1.9, ...fading(0.34), ...hall },
    { s: 'danTranh', note: noteAt(pickByEighth(spitterTune, step) + 2, 3), gain: 1.2, wait: 0.03, ...fading(0.3), ...hall },
    { s: 'vibraslap', speed: 1.3, gain: 0.6, ...fading(0.3) },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'didgeridoo', note: noteAt(pickByEighth(rootTune, step), 1), gain: 0.85, ...droned(0.2) },
    { s: 'kickHard', n: 0, speed: 0.9, gain: 0.6, ...fading(0.18) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'didgeridoo', note: noteAt(pickByEighth(rootTune, step), 1), gain: 1.7, ...droned(0.5), ...hall },
    { s: 'kickHard', n: 1, speed: 0.7, gain: 1.45, ...fading(0.5), ...hall },
    { s: 'kickHard', n: 0, speed: 0.85, wait: 0.08, gain: 0.75, ...fading(0.2) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(witheredTune, step), 3), vowel: 'o', gain: 0.85, ...droned(0.18) },
    { s: 'warDrum', n: 0, speed: 1.2, gain: 0.55, ...fading(0.2) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(witheredTune, step), 3), vowel: 'a', gain: 1.7, ...droned(0.5), ...hall },
    { s: 'didgeridoo', note: noteAt(pickByEighth(rootTune, step), 1), gain: 1.2, ...droned(0.5) },
    { s: 'warDrum', n: 1, speed: 0.85, gain: 1.4, ...fading(0.6), ...hall },
    { s: 'cymbalScrape', gain: 0.45, ...fading(0.5) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
