import { river } from '../terrainRecipes'
import type { Realm } from './realm'
import { house } from '../../music/genres/house/set'

export const plains: Realm = {
  id: 'plains', name: 'The Goblin Plains', arenaName: "The Goblin King's Cave", boss: 'goblinKing', bossName: 'The Goblin King',
  set: house, smash: 'splinteringWood', palette: ['#e0a53a', '#3fae5a', '#4a8fe0'],
  quest: {
    kind: 'thinTheHorde',
    story: 'The goblin drums have not stopped for nine nights. Thin the horde and their king will have to answer.',
    objective: 'Thin the goblin horde',
  },
  terrain: ({ calm, rough, second }) => ({
    deepShare: 0.1, shallowShare: 0.07, mountainShare: 0.07, tallestHill: 4.2, terraces: 3, obstacles: 170,
    wetness: (x, z) => Math.max(rough(x / 62, z / 62), river(second, calm, 150, 4.6)(x, z)),
    ruggedness: (x, z) => rough(x / 44 + 31, z / 44),
    rise: (x, z) => 0.5 + calm(x / 58, z / 58 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Runt', footman: 'Goblin', charger: 'Boar Rider', shooter: 'Goblin Slinger', crusher: 'Goblin Brute' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter', 'crusher']],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 2, finestGrid: 4 } },
  miniBossHealth: 420, gemWorth: 1, bossGold: 26,
}
