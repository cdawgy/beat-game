import type { Random } from './seededRandom'

export type Noise = (x: number, z: number) => number

const size = 256
const mask = size - 1
const toUnitRange = 1.5

const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)

export const createNoise = (random: Random): Noise => {
  const slopesX = new Float32Array(size)
  const slopesZ = new Float32Array(size)
  const order = Uint8Array.from({ length: size }, (_, index) => index)
  for (let index = mask; index >= 0; index--) {
    const angle = random() * Math.PI * 2
    slopesX[index] = Math.cos(angle)
    slopesZ[index] = Math.sin(angle)
    const other = Math.floor(random() * (index + 1))
    const swapped = order[index]
    order[index] = order[other]
    order[other] = swapped
  }

  return (x, z) => {
    const column = Math.floor(x)
    const row = Math.floor(z)
    const alongX = x - column
    const alongZ = z - row
    const left = order[column & mask]
    const right = order[(column + 1) & mask]
    const nearLeft = order[(left + row) & mask]
    const nearRight = order[(right + row) & mask]
    const farLeft = order[(left + row + 1) & mask]
    const farRight = order[(right + row + 1) & mask]
    const shareX = fade(alongX)
    const near = slopesX[nearLeft] * alongX + slopesZ[nearLeft] * alongZ
    const nearEnd = slopesX[nearRight] * (alongX - 1) + slopesZ[nearRight] * alongZ
    const far = slopesX[farLeft] * alongX + slopesZ[farLeft] * (alongZ - 1)
    const farEnd = slopesX[farRight] * (alongX - 1) + slopesZ[farRight] * (alongZ - 1)
    const nearBlend = near + (nearEnd - near) * shareX
    return (nearBlend + (far + (farEnd - far) * shareX - nearBlend) * fade(alongZ)) * toUnitRange
  }
}

export const layered = (noise: Noise, octaves: number, roughness = 0.5): Noise => {
  let whole = 0
  for (let octave = 0; octave < octaves; octave++) whole += roughness ** octave
  return (x, z) => {
    let sum = 0
    let strength = 1
    let scale = 1
    for (let octave = 0; octave < octaves; octave++) {
      sum += noise(x * scale + octave * 37.7, z * scale - octave * 19.3) * strength
      strength *= roughness
      scale *= 2.03
    }
    return sum / whole
  }
}

export const ridged = (noise: Noise, octaves: number): Noise => {
  const smooth = layered(noise, octaves)
  return (x, z) => 1 - Math.abs(smooth(x, z)) * 2.4
}
