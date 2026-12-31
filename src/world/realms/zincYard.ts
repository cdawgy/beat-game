import { climbers, type Realm } from './realm'
import { dancehall } from '../../music/genres/dancehall/set'

export const zincYard: Realm = {
  id: 'zincYard', name: 'The Zinc Yard', arenaName: 'The Speaker Yard', boss: 'walkingStack', bossName: 'The Walking Stack',
  set: dancehall, smash: 'dentingOilDrum', palette: ['#ff5fc4', '#c8ff4a', '#51506e'],
  quest: {
    kind: 'twist', landmarkCount: 6, landmarkRadius: 5,
    story: 'The Collector taxed music until the hills fell silent. One night a year the smugglers carry it home, and tonight the sack is yours.',
    objective: 'Carry the songs out of the yard',
  },
  twist: 'contraband',
  terrain: ({ calm, rough }) => ({
    deepShare: 0.04, shallowShare: 0.06, mountainShare: 0.14, tallestHill: 1.4, terraces: 1, obstacles: 150,
    wetness: (x, z) => rough(x / 40, z / 40),
    ruggedness: (x, z) => rough(x / 34 + 31, z / 34),
    rise: (x, z) => 0.45 + calm(x / 52, z / 52 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Tin Rat', footman: 'Yard Guard', charger: 'Oil Drum Roller', shooter: 'Bottle Slinger', crusher: 'Scrap Golem', drifter: 'Zinc Magpie' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'charger', 'drifter'], climbers],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, drifter: { notes: 1, finestGrid: 2 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 462, gemWorth: 1, bossGold: 26,
}
