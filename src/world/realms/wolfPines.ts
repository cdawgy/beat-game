import { climbers, type Realm } from './realm'
import { trap } from '../../music/genres/trap/set'

export const wolfPines: Realm = {
  id: 'wolfPines', name: 'The Wolf Pines', arenaName: "The Wolf's Clearing", boss: 'wolfMother', bossName: 'The Wolf Mother',
  set: trap, smash: 'burstingPineCone', palette: ['#a8c8ff', '#ffcf80', '#6c7ea8'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'Eyes shine between the black trunks. The pack hunts for winter, and the wind tells it where you are.',
    objective: 'Ride through the three wind gates',
  },
  twist: 'northernGale',
  terrain: ({ calm, rough, ridge }) => ({
    deepShare: 0.03, shallowShare: 0.08, mountainShare: 0.11, tallestHill: 3.0, terraces: 2, obstacles: 220,
    wetness: (x, z) => rough(x / 34, z / 34),
    ruggedness: (x, z) => ridge(x / 64, z / 64) + rough(x / 40, z / 40 + 50) * 0.35,
    rise: (x, z) => 0.5 + calm(x / 34, z / 34 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Snow Weasel', footman: 'Pine Hunter', charger: 'Grey Wolf', shooter: 'Snow Owl', crusher: 'Cave Bear', drifter: 'Raven of the Pines' },
  rolesByZone: [['swarmling', 'footman', 'shooter', 'drifter'], ['swarmling', 'footman', 'shooter', 'charger', 'drifter'], climbers],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, drifter: { notes: 2, finestGrid: 2 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 2970, gemWorth: 2.4, bossGold: 34,
}
