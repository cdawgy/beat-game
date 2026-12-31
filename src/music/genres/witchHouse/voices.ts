import { fading, hall } from '../../voiceTools'
import { reese, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const flickerTune = [7, 4, 8, 7, 11, 9, 7, 4]
const hungerTune = [0, 1, 0, 3, 4, 3, 1, 0]
const snapping = (step: number) => (step % 8 ? 0 : 1)
const held = (seconds: number) => ({ attack: 0.004, release: 0.06, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(snapping(step), 2), penv: -3, pattack: 0.05, gain: 1.25 },
    { ...reese(noteAt(snapping(step), 2), 600, 0.14), gain: 0.55 },
    { s: 'snareDub', n: 0, speed: 1.1, gain: 0.9, ...fading(0.14) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(snapping(step), 2), gain: 1.3, ...hall },
    { s: 'organ', note: noteAt(snapping(step), 3), gain: 1.2, ...held(0.2) },
    { ...reese(noteAt(snapping(step), 2), 900, 0.22), gain: 0.55 },
    { s: 'snareDub', n: 1, gain: 1, ...fading(0.24) },
    { s: 'clapWide', n: 0, speed: 0.8, gain: 0.7, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'handChimes', note: noteAt(pickByEighth(flickerTune, step), 4), gain: 1.8, ...fading(0.2) },
    { s: 'rimClick', n: 0, speed: 1.4, gain: 1, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'handChimes', note: noteAt(pickByEighth(flickerTune, step), 4), gain: 1.8, ...fading(0.3), ...hall },
    { s: 'glockenspiel', note: noteAt(pickByEighth(flickerTune, step), 5), gain: 0.7, ...fading(0.3), ...hall },
    { s: 'rimClick', n: 1, speed: 1.3, gain: 1.2, ...fading(0.08) },
    { s: 'cabasa', n: 0, gain: 0.7, ...fading(0.14) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.4, ...held(0.32) },
    { ...warpedBass(noteAt(0, 2), -5, 0.28), gain: 0.5 },
    { s: 'kickDeep', n: 0, speed: 0.85, gain: 0.85, ...fading(0.32) },
    { s: 'brakeDrum', n: 0, speed: 0.6, gain: 0.45, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.2, ...held(0.45), ...hall },
    { s: 'kickDeep', n: 1, speed: 0.75, gain: 0.8, ...fading(0.4) },
    { s: 'warDrum', n: 0, speed: 0.8, gain: 1, ...fading(0.6) },
    { s: 'anvil', n: 1, speed: 0.5, gain: 0.45, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(hungerTune, step), 3), gain: 1.7, ...held(0.26) },
    { s: 'choir', note: noteAt(pickByEighth(hungerTune, step), 3), gain: 1.4, ...held(0.26) },
    { s: 'tubularBells', note: noteAt(pickByEighth(hungerTune, step), 4), gain: 0.9, ...fading(0.3) },
    { s: 'warDrum', n: 1, gain: 1.2, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(hungerTune, step), 3), gain: 1.6, ...held(0.32), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(hungerTune, step), 4), gain: 1.4, ...held(0.32), ...hall },
    { s: 'tubularBells', note: noteAt(pickByEighth(hungerTune, step), 4), gain: 1, ...fading(0.5) },
    { ...warpedBass(noteAt(pickByEighth(hungerTune, step), 2), 12, 0.3), gain: 0.5 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
