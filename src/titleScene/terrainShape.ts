import { hashAt } from '../scene/world/random'
import { plainsLevel } from './composition'

const blend = (from: number, to: number, share: number) => from + (to - from) * share
const smooth = (share: number) => share * share * (3 - 2 * share)

export const valueNoise = (x: number, z: number) => {
  const cellX = Math.floor(x)
  const cellZ = Math.floor(z)
  const acrossShare = smooth(x - cellX)
  const alongShare = smooth(z - cellZ)
  const near = blend(hashAt(cellX, cellZ), hashAt(cellX + 1, cellZ), acrossShare)
  const far = blend(hashAt(cellX, cellZ + 1), hashAt(cellX + 1, cellZ + 1), acrossShare)
  return blend(near, far, alongShare)
}

export const riverCentre = (z: number) => -10 + Math.sin(z * 0.047) * 13 + Math.sin(z * 0.019 + 1.4) * 17 - z * 0.05

export const riverHalfWidth = (z: number) => 3.2 + Math.sin(z * 0.08) * 0.9 - z * 0.006

export const shareFromRiver = (x: number, z: number) => Math.abs(x - riverCentre(z)) / riverHalfWidth(z)

export const riverLevel = plainsLevel - 0.35

export const glade = (x: number, z: number) => Math.min(1, Math.max(0, (46 - Math.hypot(x + 5, z + 102)) / 14))

export const plainsHeight = (x: number, z: number) => {
  const depth = Math.max(0, -z - 20)
  const rolling = (valueNoise(x * 0.028, z * 0.028) - 0.35) * Math.min(9, 2 + depth * 0.03)
  const lumps = (valueNoise(x * 0.11 + 7, z * 0.11) - 0.5) * 1.3
  const bank = Math.min(1, Math.max(0, shareFromRiver(x, z) - 1) / 1.6)
  const open = 1 - glade(x, z)
  return blend(plainsLevel - 1.6, plainsLevel + Math.max(-0.2, (rolling + lumps) * open), smooth(bank))
}
