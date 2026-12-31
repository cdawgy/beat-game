import { createNoise, layered, ridged, type Noise } from './gradientNoise'
import type { Random } from './seededRandom'

export type TerrainRecipe = {
  deepShare: number
  shallowShare: number
  mountainShare: number
  tallestHill: number
  terraces: number
  obstacles: number
  wetness: Noise
  ruggedness: Noise
  rise: Noise
}

type Sources = { calm: Noise; rough: Noise; ridge: Noise; second: Noise; random: Random }
export type Recipe = (sources: Sources) => TerrainRecipe

export const river = (course: Noise, depth: Noise, windingScale: number, sharpness: number): Noise => (x, z) =>
  0.44 - Math.abs(course(x / windingScale + 9, z / windingScale)) * sharpness - Math.max(0, depth(x / 33, z / 33 + 60)) * 0.55

export const recipeOf = (terrain: Recipe, random: Random): TerrainRecipe => {
  const calm = layered(createNoise(random), 2)
  const rough = layered(createNoise(random), 4)
  const ridge = ridged(createNoise(random), 3)
  const second = layered(createNoise(random), 2)
  return terrain({ calm, rough, ridge, second, random })
}
