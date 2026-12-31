import type { Realm } from './realm'
import { darkwave } from '../../music/genres/darkwave/set'

export const hollowWood: Realm = {
  id: 'hollowWood', name: 'The Hollow Wood', arenaName: 'The Empty Fold', boss: 'shadeShepherd', bossName: 'The Shepherd of Shades',
  set: darkwave, smash: 'splinteringWood', palette: ['#9a6cff', '#4a7ae0', '#d0b8ff'],
  quest: {
    kind: 'guideTheWisp',
    story: 'The birds have left their nests, and only one small light still moves among the bare trees. Walk with it.',
    objective: 'Guide the wisp through the wood',
  },
  twist: 'carriedLight',
  terrain: ({ calm, rough, second }) => ({
    deepShare: 0.008, shallowShare: 0.07, mountainShare: 0.045, tallestHill: 2.6, terraces: 2, obstacles: 230,
    wetness: (x, z) => 0.5 - Math.abs(second(x / 58, z / 58 + 4)) * 2 + rough(x / 20, z / 20) * 0.2,
    ruggedness: (x, z) => rough(x / 15 + 31, z / 15),
    rise: (x, z) => 0.4 + calm(x / 42, z / 42 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Hollow Owl', footman: 'Bark Shade', charger: 'Hollow Stag', shooter: 'Crow Caller', crusher: 'Dead Oak' },
  rolesByZone: [['swarmling', 'charger'], ['swarmling', 'charger', 'footman', 'shooter'], ['swarmling', 'footman', 'charger', 'shooter', 'crusher']],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 1550, gemWorth: 1.6, bossGold: 32,
}
