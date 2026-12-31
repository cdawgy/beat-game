import { fading, hall } from '../../voiceTools'
import { subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const prismTune = [0, 4, 2, 5, 4, 7, 5, 2]
const whaleTune = [4, 2, 5, 4, 0, 1, 2, 4]
const swelled = (seconds: number) => ({ attack: 0.04, release: 0.14, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(step % 8 ? 2 : 0, 3), gain: 0.6, ...fading(0.12) },
    { s: 'clapWide', n: 0, speed: 1.3, gain: 0.4, ...fading(0.08) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(step % 8 ? 2 : 0, 3), gain: 1.35, ...fading(0.3), ...hall },
    { s: 'violinsShort', note: noteAt(step % 8 ? 6 : 4, 3), gain: 0.9, ...fading(0.26) },
    { s: 'clapWide', n: 1, gain: 1.3, ...fading(0.3), ...hall },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(prismTune, step), 5), gain: 0.4, ...fading(0.12) },
    { s: 'harp', note: noteAt(pickByEighth(prismTune, step), 4), gain: 0.55, ...fading(0.14) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(prismTune, step), 5), gain: 0.85, ...fading(0.45), ...hall },
    { s: 'harp', note: noteAt(pickByEighth(prismTune, step), 4), gain: 1.35, ...fading(0.45), ...hall },
    { s: 'harp', note: noteAt(pickByEighth(prismTune, step) + 2, 4), gain: 0.9, wait: 0.05, ...fading(0.35) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'timpani', note: noteAt(0, 2), gain: 0.6, ...fading(0.25) },
    { ...warpedBass(noteAt(0, 1), -3, 0.2), gain: 0.65 },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'timpani', note: noteAt(0, 2), gain: 1.4, ...fading(0.6), ...hall },
    { ...warpedBass(noteAt(0, 1), -7, 0.45), gain: 1.3 },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 0.95 },
  ],
  drifterCall: () => [{ s: 'windChimes', speed: 1.5, gain: 0.25, ...fading(0.2) }],
  drifterAnswer: () => [
    { s: 'windChimes', gain: 0.85, ...fading(0.7), ...hall },
    { s: 'windChimes', speed: 0.75, wait: 0.1, gain: 0.45, ...fading(0.5) },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(whaleTune, step), 3), gain: 0.65, ...swelled(0.24) },
    { s: 'timpani', note: noteAt(0, 2), gain: 0.4, ...fading(0.2) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(whaleTune, step), 3), gain: 1.35, ...swelled(0.55), ...hall },
    { s: 'violinsLong', note: noteAt(pickByEighth(whaleTune, step), 4), gain: 1, ...swelled(0.55), ...hall },
    { s: 'violinsLong', note: noteAt(pickByEighth(whaleTune, step) - 3, 4), gain: 0.7, ...swelled(0.5) },
    { s: 'timpani', note: noteAt(0, 2), gain: 1.3, ...fading(0.7) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.9 },
  ],
}
