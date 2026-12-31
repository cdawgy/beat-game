export type Random = () => number

export const createRandom = (seed: number): Random => {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

export const between = (random: Random, low: number, high: number) => low + random() * (high - low)

export const hashAt = (x: number, z: number) => {
  const mixed = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453
  return mixed - Math.floor(mixed)
}
