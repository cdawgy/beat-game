import { climbers, type Realm } from './realm'
import { soca } from '../../music/genres/soca/set'

export const paintedFort: Realm = {
  id: 'paintedFort', name: 'The Painted Fort', arenaName: 'The Gun Court', boss: 'cannonRooster', bossName: 'The Cannon Rooster',
  set: soca, smash: 'burstingBarrel', palette: ['#ff9d3c', '#3ff0d0', '#4a7a86'],
  quest: {
    kind: 'twist', landmarkCount: 6, landmarkRadius: 5,
    story: 'The fort was built to stop the smugglers. Its guns have been painted, but they still fire.',
    objective: 'Carry the songs past the fort',
  },
  twist: 'contraband',
  terrain: ({ calm, rough, ridge }) => ({
    deepShare: 0.05, shallowShare: 0.06, mountainShare: 0.16, tallestHill: 3.0, terraces: 3, obstacles: 120,
    wetness: (x, z) => rough(x / 50, z / 50),
    ruggedness: (x, z) => ridge(x / 80 + 12, z / 80) + rough(x / 34, z / 34 + 50) * 0.4,
    rise: (x, z) => 0.45 + calm(x / 48, z / 48 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Paint Imp', footman: 'Fort Drummer', charger: 'Carnival Bull', shooter: 'Flower Gunner', crusher: 'Stilt Giant', drifter: 'Flag Magpie' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter', 'drifter'], climbers, climbers],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, drifter: { notes: 3, finestGrid: 2 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 5940, gemWorth: 3.6, bossGold: 38,
}
