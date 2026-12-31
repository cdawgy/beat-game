import type { Recipe } from '../terrainRecipes'

export const revelGrounds: Recipe = ({ calm, rough }) => ({
  deepShare: 0.03, shallowShare: 0.05, mountainShare: 0.1, tallestHill: 1.6, terraces: 1, obstacles: 90,
  wetness: (x, z) => rough(x / 36, z / 36),
  ruggedness: (x, z) => rough(x / 40 + 31, z / 40),
  rise: (x, z) => 0.5 + calm(x / 48, z / 48 + 17) * 0.9,
})
