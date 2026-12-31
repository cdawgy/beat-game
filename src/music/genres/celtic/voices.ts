import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const conchTune = [4, 7, 9, 7, 6, 4, 7, 11]
const shellTune = [0, 4, 2, 0, 6, 4, 3, 1]
const charging = (step: number) => (step % 8 ? 0 : 4)
const sung = (seconds: number) => ({ attack: 0.006, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(charging(step), 2), gain: 1.4, ...sung(0.18) },
    { s: 'strumstick', note: noteAt(charging(step), 3), gain: 1.15, ...fading(0.16) },
    { s: 'frameDrum', n: 0, speed: 1.2, gain: 1.1, ...fading(0.14) },
    { s: 'fieldSnare', n: 0, speed: 1.2, gain: 0.65, ...fading(0.1) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(charging(step), 2), gain: 1.45, ...sung(0.28), ...hall },
    { s: 'strumstick', note: noteAt(charging(step), 3), gain: 1.2, ...fading(0.26) },
    { s: 'strumstick', note: noteAt(charging(step) + 4, 3), gain: 1, ...fading(0.26) },
    { s: 'frameDrum', n: 1, gain: 1.15, ...fading(0.24) },
    { s: 'fieldSnare', n: 1, gain: 0.85, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'ocarina', note: noteAt(pickByEighth(conchTune, step), 4), gain: 1.45, ...sung(0.16) },
    { s: 'harp', note: noteAt(pickByEighth(conchTune, step), 4), gain: 1.3, ...fading(0.18) },
    { s: 'woodblock', n: 1, speed: 1.5, gain: 0.8, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'ocarina', note: noteAt(pickByEighth(conchTune, step), 4), gain: 1.55, ...sung(0.28), ...hall },
    { s: 'harp', note: noteAt(pickByEighth(conchTune, step), 4), gain: 1.6, ...fading(0.3), ...hall },
    { s: 'recorder', note: noteAt(pickByEighth(conchTune, step), 4), gain: 1, ...sung(0.24) },
    { s: 'frameDrumSmall', n: 2, speed: 1.3, gain: 1.1, ...fading(0.1) },
    { s: 'fingerCymbal', gain: 0.6, ...fading(0.2) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'cellosTremolo', note: noteAt(0, 2), gain: 1.4, ...sung(0.3) },
    { s: 'timpani', note: noteAt(0, 2), gain: 1.15, ...fading(0.3) },
    { s: 'logDrum', n: 1, speed: 0.55, gain: 0.9, ...fading(0.28) },
    { s: 'warDrum', n: 1, speed: 0.8, gain: 0.95, ...fading(0.35) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'cellosTremolo', note: noteAt(0, 2), gain: 1.45, ...sung(0.45), ...hall },
    { s: 'timpani', note: noteAt(4, 1), gain: 1.15, ...fading(0.45) },
    { s: 'giantDrum', n: 0, speed: 0.75, gain: 0.95, ...fading(0.55) },
    { s: 'brakeDrum', n: 0, speed: 0.6, gain: 0.4, ...fading(0.35) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(shellTune, step), 3), gain: 1.6, ...sung(0.26) },
    { s: 'choir', note: noteAt(pickByEighth(shellTune, step) + 2, 3), gain: 1.15, ...sung(0.26) },
    { s: 'harp', note: noteAt(pickByEighth(shellTune, step), 4), gain: 1.3, ...fading(0.24) },
    { s: 'timpani', note: noteAt(0, 2), gain: 1.1, ...fading(0.3) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(shellTune, step), 3), gain: 1.65, ...sung(0.34), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(shellTune, step) + 2, 3), gain: 1.3, ...sung(0.34), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(shellTune, step) + 4, 3), gain: 1.1, ...sung(0.34) },
    { s: 'harp', note: noteAt(pickByEighth(shellTune, step), 4), gain: 1.4, ...fading(0.3), ...hall },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
