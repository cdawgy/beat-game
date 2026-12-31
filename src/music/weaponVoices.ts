import { piecesOf } from '../pieces'
import { weaponIds, type WeaponId } from '../weapons/weaponList'
import type { Sound } from './soundStage'
import { around, fading, hall, rippling } from './voiceTools'

export type WeaponVoice = { tick: (step: number) => Sound[]; feature: (step: number) => Sound[]; depth: (step: number) => Sound[]; signature: () => Sound[] }

const plainVoice: WeaponVoice = {
  tick: () => [{ s: 'woodblock', n: 0, speed: around(0.9), gain: 0.6, ...fading(0.05) }],
  feature: () => [{ s: 'warDrumMuted', n: 1, speed: around(1.4), gain: 0.7, ...fading(0.18) }],
  depth: () => [{ s: 'timpani', note: 57, hcutoff: 200, gain: 0.5, ...fading(0.25) }],
  signature: () => rippling([57, 64, 69, 76], 0.02, { s: 'marimba', gain: 0.6, ...fading(0.5), ...hall }),
}

const ownVoices = import.meta.glob<WeaponVoice>('../weapons/*/voice.ts', { eager: true, import: 'voice' })

export const weaponVoices: Record<WeaponId, WeaponVoice> = piecesOf(weaponIds, ownVoices, plainVoice)
