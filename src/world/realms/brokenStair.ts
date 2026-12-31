import { climbers, type Realm } from './realm'
import { breakbeat } from '../../music/genres/breakbeat/set'

export const brokenStair: Realm = {
  id: 'brokenStair', name: 'The Broken Stair', arenaName: 'The Top of the Stair', boss: 'livingStair', bossName: 'The Living Stair',
  set: breakbeat, smash: 'splinteringWood', palette: ['#ff8a4a', '#6d6478', '#ffd2a0'],
  quest: {
    kind: 'climbTheStair',
    story: 'The Dragon broke the lock on the heavens. Its old stair still hangs in the air, and it falls as you climb.',
    objective: 'Climb to the summit',
  },
  terrain: ({ calm, rough }) => ({
    deepShare: 0, shallowShare: 0, mountainShare: 0, tallestHill: 4, terraces: 4, obstacles: 150,
    wetness: () => 0,
    ruggedness: () => 0,
    rise: (x, z) => 0.45 + calm(x / 40, z / 40 + 17) * 0.9 + rough(x / 26, z / 26) * 0.2,
  }),
  enemyNames: { swarmling: 'Pebble Imp', footman: 'Stone Pilgrim', charger: 'Rolling Boulder', shooter: 'Gargoyle', crusher: 'Pillar Giant', drifter: 'Ash Crow' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'charger', 'drifter'], climbers],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, drifter: { notes: 1, finestGrid: 2 }, boss: { notes: 2, finestGrid: 4 } },
  miniBossHealth: 420, gemWorth: 1, bossGold: 26,
}
