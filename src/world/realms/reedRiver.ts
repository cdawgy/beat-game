import { river } from '../terrainRecipes'
import { usualEnemies, type Realm } from './realm'
import { soukous } from '../../music/genres/soukous/set'

export const reedRiver: Realm = {
  id: 'reedRiver', name: 'The River of Reeds', arenaName: 'The Reed Throne', boss: 'locustKing', bossName: 'The Locust King',
  twist: 'regrowth',
  set: soukous, smash: 'splittingReedBasket', palette: ['#ffe07a', '#6cc45a', '#5fe8d8'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 18, floodsHalf: true,
    story: 'The boats are tied up and the herons have gone quiet. The reeds are full of wings.',
    objective: 'Bring the river fields back',
  },
  terrain: ({ calm, rough, second }) => ({
    deepShare: 0.08, shallowShare: 0.22, mountainShare: 0.05, tallestHill: 1.4, terraces: 1, obstacles: 90,
    wetness: (x, z) => Math.max(rough(x / 46, z / 46), river(second, calm, 120, 3.6)(x, z)),
    ruggedness: (x, z) => rough(x / 44 + 31, z / 44),
    rise: (x, z) => 0.5 + calm(x / 52, z / 52 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Grey Frog', footman: 'Reed Man', charger: 'Dry Crocodile', shooter: 'Heron Archer', crusher: 'Hungry Hippo' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter'], usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 5940, gemWorth: 3.6, bossGold: 38,
}
