import { climbers, type Realm } from './realm'
import { futureBass } from '../../music/genres/futureBass/set'

export const auroraFields: Realm = {
  id: 'auroraFields', name: 'The Aurora Fields', arenaName: 'The Mirror Ice', boss: 'auroraWhale', bossName: 'The Aurora Whale',
  set: futureBass, smash: 'shatteringFrostFlower', palette: ['#7affb0', '#c08aff', '#4c6aa0'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'Green and violet light hangs over ice as smooth as glass. Something huge swims in it.',
    objective: 'Ride through the three wind gates',
  },
  twist: 'northernGale',
  terrain: ({ calm, rough, ridge }) => ({
    deepShare: 0.05, shallowShare: 0.4, mountainShare: 0.06, tallestHill: 1.2, terraces: 1, obstacles: 90,
    wetness: (x, z) => rough(x / 58, z / 58),
    ruggedness: (x, z) => ridge(x / 96, z / 96) + rough(x / 40, z / 40 + 50) * 0.35,
    rise: (x, z) => 0.5 + calm(x / 60, z / 60 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Frost Moth', footman: 'Glass Skater', charger: 'Snow Leopard', shooter: 'Prism Archer', crusher: 'Ice Mammoth', drifter: 'Light Ray' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter', 'drifter'], climbers, climbers],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, drifter: { notes: 3, finestGrid: 2 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 5940, gemWorth: 3.6, bossGold: 38,
}
