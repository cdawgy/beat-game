import type { Sound } from '../../music/soundStage'
import { around, fading, hall, pick, rippling } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const rootTune = [64, 69, 67, 60]

export const voice: WeaponVoice = {
  tick: () => [{ s: 'woodblock', n: 0, speed: around(0.7), gain: 0.77, ...fading(0.05) }],
  feature: (step) => [
    { s: 'cellosPluck', note: pick(rootTune, step), gain: 0.32, ...fading(0.18) },
    { s: 'logDrum', n: 1, speed: around(1.6), hcutoff: 250, gain: 0.5, ...fading(0.1) },
    ...[0.55, 0.65, 0.8].map((speed, index): Sound => ({ s: 'woodblock', n: 0, speed: around(speed), wait: index * 0.024, gain: 0.75, ...fading(0.05) })),
  ],
  depth: (step) => [{ s: 'strumstick', note: pick(rootTune, step) - 12, gain: 0.67, ...fading(0.2) }],
  signature: () => [
    ...rippling([45, 52, 57, 64, 69], 0.018, { s: 'cellosPluck', gain: 0.54, ...fading(0.6), ...hall }),
    { s: 'cellosTremolo', note: 57, begin: 0.1, gain: 0.45, ...fading(0.7) },
    { s: 'logDrum', n: 0, speed: 1.4, gain: 0.81, ...fading(0.3) },
    { s: 'woodblock', n: 0, speed: 0.55, gain: 0.63, ...fading(0.1), ...hall },
  ],
}
