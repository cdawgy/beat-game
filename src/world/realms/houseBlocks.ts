import type { Noise } from '../gradientNoise'
import type { Random } from '../seededRandom'

export const houseBlocks = (spacing: number, rough: Noise, random: Random): Noise => {
  const shiftX = random() * spacing
  const shiftZ = random() * spacing
  const fromStreet = (along: number) => Math.abs(along / spacing - Math.round(along / spacing))
  return (x, z) => Math.min(fromStreet(x + shiftX), fromStreet(z + shiftZ)) * 2 + rough(x / 24, z / 24) * 0.35
}
