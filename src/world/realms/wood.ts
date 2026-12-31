import { usualEnemies, type Realm } from './realm'
import { jungle } from '../../music/genres/jungle/set'

export const wood: Realm = {
  id: 'wood', name: 'The Whispering Wood', arenaName: 'The Moonlit Ruins', boss: 'wraith', bossName: 'The Twin Wraiths',
  set: jungle, smash: 'burstingMushroom', palette: ['#c05af0', '#2fd0c8', '#5a7bff'],
  quest: {
    kind: 'guideTheWisp',
    story: 'A small light has lost its way among the shadows. Stay close, and it will show you the ruins.',
    objective: 'Guide the lost wisp home',
  },
  terrain: ({ calm, rough, second }) => ({
    deepShare: 0.06, shallowShare: 0.08, mountainShare: 0.15, tallestHill: 3.4, terraces: 2, obstacles: 260,
    wetness: (x, z) => rough(x / 34, z / 34),
    ruggedness: (x, z) => rough(x / 28 + 31, z / 28) + second(x / 90, z / 90) * 0.35,
    rise: (x, z) => 0.5 + calm(x / 30, z / 30 + 17),
  }),
  enemyNames: { swarmling: 'Wisp', footman: 'Shade', charger: 'Dire Stag', shooter: 'Thorn Witch', crusher: 'Treant' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter'], usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 5400, gemWorth: 3.6, bossGold: 38,
}
