import { usualEnemies, type Realm } from './realm'
import { dubstep } from '../../music/genres/dubstep/set'

export const mountain: Realm = {
  id: 'mountain', name: 'Stormpeak', arenaName: 'The Summit', boss: 'stoneGiant', bossName: 'The Stone Giant',
  set: dubstep, smash: 'breakingIce', palette: ['#7fc4ff', '#5a63e0', '#e8f2ff'],
  quest: {
    kind: 'lightTheBeacons',
    story: 'The old beacons went dark when the mountain woke. Light all three and the summit road will open.',
    objective: 'Light the three beacons',
  },
  terrain: ({ calm, rough, ridge }) => ({
    deepShare: 0.07, shallowShare: 0.06, mountainShare: 0.2, tallestHill: 5, terraces: 4, obstacles: 150,
    wetness: (x, z) => rough(x / 54, z / 54) + z * 0.0013,
    ruggedness: (x, z) => ridge(x / 88, z / 88) + rough(x / 40, z / 40 + 50) * 0.35 - z * 0.0009,
    rise: (x, z) => 0.52 - z * 0.0028 + calm(x / 46, z / 46 + 17) * 0.75,
  }),
  enemyNames: { swarmling: 'Crag Mite', footman: 'Frost Raider', charger: 'Iron Ram', shooter: 'Ice Harpy', crusher: 'Mountain Ogre' },
  rolesByZone: [['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 1450, gemWorth: 1.6, bossGold: 30,
}
