import { climbers, type Realm } from './realm'
import { reggae } from '../../music/genres/reggae/set'

export const fernTerraces: Realm = {
  id: 'fernTerraces', name: 'The Fern Terraces', arenaName: 'The Top Terrace', boss: 'mossTortoise', bossName: 'The Moss Tortoise',
  set: reggae, smash: 'smashingSmokePot', palette: ['#ffd24a', '#6fe08a', '#3d6b3e'],
  quest: {
    kind: 'twist', landmarkCount: 6, landmarkRadius: 5,
    story: 'Most of the smugglers were caught on these steps. Their songs still hide among the ferns.',
    objective: 'Carry the songs up the terraces',
  },
  twist: 'contraband',
  terrain: ({ calm, rough }) => ({
    deepShare: 0.06, shallowShare: 0.1, mountainShare: 0.1, tallestHill: 4.2, terraces: 5, obstacles: 110,
    wetness: (x, z) => rough(x / 46, z / 46),
    ruggedness: (x, z) => rough(x / 40 + 31, z / 40),
    rise: (x, z) => 0.5 + calm(x / 54, z / 54 + 17),
  }),
  enemyNames: { swarmling: 'Fern Frog', footman: 'Terrace Scarecrow', charger: 'Ram of the Steps', shooter: 'Slingshot Goat', crusher: 'Water Buffalo', drifter: 'Smoke Magpie' },
  rolesByZone: [['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter', 'drifter'], climbers],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, drifter: { notes: 2, finestGrid: 2 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 1595, gemWorth: 1.6, bossGold: 30,
}
