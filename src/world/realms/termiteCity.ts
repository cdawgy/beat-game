import { usualEnemies, type Realm } from './realm'
import { gqom } from '../../music/genres/gqom/set'

export const termiteCity: Realm = {
  id: 'termiteCity', name: 'The Termite City', arenaName: "The Queen's Chamber", boss: 'termiteMother', bossName: 'The Termite Mother',
  twist: 'regrowth',
  set: gqom, smash: 'collapsingTermiteTower', palette: ['#7adfff', '#2fb894', '#c0a0ff'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 18,
    story: 'The towers of clay still have their lights on. Something pale is eating the city from below.',
    objective: 'Bring the city\'s fields back',
  },
  terrain: ({ calm, rough }) => ({
    deepShare: 0.02, shallowShare: 0.03, mountainShare: 0.18, tallestHill: 2.0, terraces: 2, obstacles: 80,
    wetness: (x, z) => rough(x / 38, z / 38),
    ruggedness: (x, z) => rough(x / 24 + 31, z / 24),
    rise: (x, z) => 0.5 + calm(x / 40, z / 40 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Ash Termite', footman: 'Mound Soldier', charger: 'Armoured Pangolin', shooter: 'Needle Thrower', crusher: 'Clay Colossus' },
  rolesByZone: [['swarmling', 'footman', 'shooter'], ['swarmling', 'footman', 'shooter', 'charger'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 2970, gemWorth: 2.4, bossGold: 34,
}
