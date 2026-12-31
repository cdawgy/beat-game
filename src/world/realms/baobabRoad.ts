import { river } from '../terrainRecipes'
import { usualEnemies, type Realm } from './realm'
import { afrobeat } from '../../music/genres/afrobeat/set'

export const baobabRoad: Realm = {
  id: 'baobabRoad', name: 'The Baobab Road', arenaName: 'The Court Tree', boss: 'hornbillJudge', bossName: 'The Hornbill Judge',
  twist: 'regrowth',
  set: afrobeat, smash: 'rattlingDryGourd', palette: ['#ffa94d', '#5cb84a', '#d8ff7a'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 29,
    story: 'The trees along this road had doors and lamps. Now grey things knock at every one.',
    objective: 'Bring the roadside fields back',
  },
  terrain: ({ calm, rough, second }) => ({
    deepShare: 0.03, shallowShare: 0.05, mountainShare: 0.07, tallestHill: 2.4, terraces: 2, obstacles: 110,
    wetness: (x, z) => Math.max(rough(x / 54, z / 54), river(second, calm, 140, 4.4)(x, z)),
    ruggedness: (x, z) => rough(x / 40 + 31, z / 40),
    rise: (x, z) => 0.5 + calm(x / 50, z / 50 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Ash Weaver Bird', footman: 'Bark Mask', charger: 'Grey Warthog', shooter: 'Slingshot Monkey', crusher: 'Baobab Stump' },
  rolesByZone: [['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 1595, gemWorth: 1.6, bossGold: 30,
}
