import { river } from '../terrainRecipes'
import type { Realm } from './realm'
import { amapiano } from '../../music/genres/amapiano/set'

export const ashFlats: Realm = {
  id: 'ashFlats', name: 'The Ash Flats', arenaName: 'The Dry Wallow', boss: 'dustElephant', bossName: 'The Dust Elephant',
  twist: 'regrowth',
  set: amapiano, smash: 'crumblingClayPot', palette: ['#ffcf7a', '#3fae6a', '#8ff0b0'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 18,
    story: 'A hunger under the ground drank the colour out of the land. What it drank now walks about as ash.',
    objective: 'Bring the dead fields back',
  },
  terrain: ({ calm, rough, second }) => ({
    deepShare: 0.02, shallowShare: 0.03, mountainShare: 0.05, tallestHill: 1.6, terraces: 1, obstacles: 90,
    wetness: (x, z) => Math.max(rough(x / 62, z / 62), river(second, calm, 150, 4.6)(x, z)),
    ruggedness: (x, z) => rough(x / 44 + 31, z / 44),
    rise: (x, z) => 0.5 + calm(x / 58, z / 58 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Dust Hopper', footman: 'Clay Walker', charger: 'Bone Antelope', shooter: 'Spitting Cobra', crusher: 'Tortoise Skull' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter', 'crusher']],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 462, gemWorth: 1, bossGold: 26,
}
