import { fading, hall } from '../voiceTools'
import { subDrop } from './basses'
import type { EnemyVoices } from './enemyVoice'

const fallSeconds = 0.5
const octaveDown = -12

export const fallingStarVoice: Required<Pick<EnemyVoices, 'drifterCall' | 'drifterAnswer'>> = {
  drifterCall: (_, noteAt) => [
    { s: 'sine', note: noteAt(0, 6), penv: octaveDown, pattack: fallSeconds, attack: 0.01, decay: fallSeconds, sustain: 0, release: 0.03, gain: 0.45, lasts: fallSeconds },
    { s: 'windChimes', speed: 1.3, attack: 0.01, release: 0.15, lasts: 0.25, gain: 0.6 },
  ],
  drifterAnswer: (_, noteAt) => [
    { s: 'giantDrum', n: 0, speed: 0.85, gain: 0.9, ...fading(0.5) },
    { s: 'handChimes', note: noteAt(0, 5), gain: 0.9, ...fading(0.35), ...hall },
    { ...subDrop(noteAt(0, 2), 0.4), gain: 0.9 },
  ],
}
