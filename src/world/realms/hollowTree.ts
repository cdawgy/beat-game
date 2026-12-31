import { usualEnemies, type Realm } from './realm'
import { kuduro } from '../../music/genres/kuduro/set'

export const hollowTree: Realm = {
  id: 'hollowTree', name: 'The Hollow Tree', arenaName: 'The Empty Heart', boss: 'witheredOne', bossName: 'The Withered One',
  twist: 'regrowth',
  set: kuduro, smash: 'poppingSeedPod', palette: ['#ff9a3c', '#48d07a', '#a8ffb8'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 18,
    story: 'The oldest tree in the land is as wide as a town, and nothing is left inside it. The hunger lives there.',
    objective: 'Bring back the fields at the heart',
  },
  terrain: ({ calm, rough, second }) => ({
    deepShare: 0.04, shallowShare: 0.05, mountainShare: 0.15, tallestHill: 3.0, terraces: 2, obstacles: 70,
    wetness: (x, z) => rough(x / 34, z / 34),
    ruggedness: (x, z) => rough(x / 28 + 31, z / 28) + second(x / 90, z / 90) * 0.35,
    rise: (x, z) => 0.5 + calm(x / 34, z / 34 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Ember Beetle', footman: 'Husk', charger: 'Burnt Rhino', shooter: 'Seed Spitter', crusher: 'Root Giant' },
  rolesByZone: [usualEnemies, usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 6, finestGrid: 2 } },
  miniBossHealth: 10450, gemWorth: 4.6, bossGold: 48,
}
