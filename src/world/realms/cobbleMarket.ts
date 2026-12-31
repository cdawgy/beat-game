import { usualEnemies, type Realm } from './realm'
import { reggaeton } from '../../music/genres/reggaeton/set'

export const cobbleMarket: Realm = {
  id: 'cobbleMarket', name: 'The Cobble Market', arenaName: 'The Toll Gate', boss: 'tollBull', bossName: 'The Toll Bull',
  set: reggaeton, smash: 'smashingFruitCrate', palette: ['#ff8f5a', '#6fd8ff', '#4f4258'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'The fruit is still heaped on the stalls. The King charges a toll now, and nobody can pay it.',
    objective: 'Lead the dancers round the silent stones',
  },
  twist: 'ringDance',
  terrain: ({ calm, rough }) => ({
    deepShare: 0.02, shallowShare: 0.03, mountainShare: 0.2, tallestHill: 2.6, terraces: 3, obstacles: 60,
    wetness: (x, z) => rough(x / 40, z / 40),
    ruggedness: (x, z) => rough(x / 24 + 31, z / 24),
    rise: (x, z) => 0.5 + calm(x / 40, z / 40 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Fruit Thief', footman: 'Hush Guard', charger: 'Handcart', shooter: 'Orange Thrower', crusher: 'Awning Ogre' },
  rolesByZone: [['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 1595, gemWorth: 1.6, bossGold: 30,
}
