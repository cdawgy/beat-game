import { usualEnemies, type Realm } from './realm'
import { secondLine } from '../../music/genres/secondLine/set'
import { houseBlocks } from './houseBlocks'

export const lamplitParade: Realm = {
  id: 'lamplitParade', name: 'The Lamplit Parade', arenaName: "The Marshal's Square", boss: 'grandMarshal', bossName: 'The Grand Marshal',
  set: secondLine, smash: 'spillingBeads', palette: ['#ffc45c', '#7fe3c0', '#54496e'],
  quest: {
    kind: 'twist',
    story: "The Bandleader won the town's morning at cards. Now the parade marches on and never gets home.",
    objective: 'Win applause in the spotlight',
  },
  twist: 'spotlight',
  terrain: ({ calm, rough, random }) => ({
    deepShare: 0.02, shallowShare: 0.04, mountainShare: 0.22, tallestHill: 1.0, terraces: 1, obstacles: 100,
    wetness: (x, z) => rough(x / 40, z / 40),
    ruggedness: houseBlocks(32, rough, random),
    rise: (x, z) => 0.4 + calm(x / 56, z / 56 + 17) * 0.8,
  }),
  enemyNames: { swarmling: 'Bead Imp', footman: 'Top Hat Shade', charger: 'Parade Horse', shooter: 'Bean Thrower', crusher: 'Tuba Giant' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'charger'], usualEnemies],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 462, gemWorth: 1, bossGold: 26,
}
