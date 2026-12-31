import { fading, hall } from '../../voiceTools'
import { growl, organBass, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const pebbleTune = [7, 4, 9, 7, 11, 9, 4, 2]
const chorusTune = [0, 3, 4, 3, 1, 0, 4, 7]
const hunting = (step: number) => (step % 8 ? 0 : 4)
const choked = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'marimba', note: noteAt(hunting(step), 3), gain: 1.7, ...fading(0.18) },
    { ...organBass(noteAt(hunting(step), 2), 0.1), gain: 1.5 },
    { s: 'logDrum', n: 0, gain: 0.9, ...fading(0.12) },
    { s: 'snarePop', n: 0, speed: 1.15, gain: 0.8, ...fading(0.1) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'marimba', note: noteAt(hunting(step), 3), gain: 1.6, ...fading(0.26), ...hall },
    { s: 'marimba', note: noteAt(hunting(step) + 2, 3), gain: 1.3, ...fading(0.26), ...hall },
    { ...organBass(noteAt(hunting(step), 2), 0.2), gain: 1.25 },
    { s: 'logDrum', n: 1, gain: 0.85, ...fading(0.2) },
    { s: 'snarePop', n: 0, gain: 0.9, ...fading(0.22) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'harp', note: noteAt(pickByEighth(pebbleTune, step), 4), gain: 2.1, ...fading(0.16) },
    { s: 'woodblock', n: 0, speed: 1.3, gain: 1, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'harp', note: noteAt(pickByEighth(pebbleTune, step), 4), gain: 1.8, ...fading(0.3), ...hall },
    { s: 'harp', note: noteAt(pickByEighth(pebbleTune, step), 4), gain: 0.8, wait: 0.11, ...fading(0.3), ...hall },
    { s: 'flute', note: noteAt(pickByEighth(pebbleTune, step), 4), gain: 0.9, ...choked(0.2) },
    { s: 'woodblock', n: 0, gain: 1.1, ...fading(0.1) },
    { s: 'rimClick', n: 0, speed: 1.2, gain: 1, ...fading(0.08) },
  ],
  crusherCall: (_, noteAt) => [
    { ...growl(noteAt(0, 2), 'o', 0.28), gain: 0.55 },
    { s: 'kickDeep', n: 0, speed: 0.85, gain: 0.85, ...fading(0.3) },
    { s: 'frameDrum', n: 0, speed: 0.75, gain: 1.3, ...fading(0.34) },
    { s: 'didgeridoo', note: noteAt(0, 2), gain: 0.8, ...choked(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { ...growl(noteAt(0, 2), 'a', 0.4), gain: 0.45 },
    { ...warpedBass(noteAt(0, 2), 12, 0.34), gain: 0.35 },
    { s: 'didgeridoo', note: noteAt(0, 2), gain: 0.7, ...choked(0.4), ...hall },
    { s: 'giantDrum', n: 0, speed: 0.85, gain: 1.05, ...fading(0.6) },
    { s: 'kickDeep', n: 0, speed: 0.75, gain: 0.75, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.02 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(chorusTune, step), 3), gain: 1.8, ...choked(0.24) },
    { s: 'choir', note: noteAt(pickByEighth(chorusTune, step), 4), gain: 1.3, ...choked(0.22) },
    { ...warpedBass(noteAt(pickByEighth(chorusTune, step), 2), -5, 0.22), gain: 0.55 },
    { s: 'warDrum', n: 1, gain: 1.2, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(chorusTune, step), 3), gain: 1.6, ...choked(0.3), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(chorusTune, step), 4), gain: 1.3, ...choked(0.3), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(chorusTune, step), 4), gain: 0.7, wait: 0.14, ...choked(0.24), ...hall },
    { s: 'marimba', note: noteAt(pickByEighth(chorusTune, step), 4), gain: 1.2, ...fading(0.3) },
    { ...growl(noteAt(pickByEighth(chorusTune, step), 2), 'a', 0.28), gain: 0.4 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
