import { climbers, type Realm } from './realm'
import { electro } from '../../music/genres/electro/set'

export const iceWorks: Realm = {
  id: 'iceWorks', name: 'The Ice Works', arenaName: 'The Cold Forge', boss: 'coldSmith', bossName: 'The Cold Smith',
  set: electro, smash: 'splittingFrozenCrate', palette: ['#6affea', '#ffb45a', '#4a6478'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'The dwarf machines froze in the middle of a stroke. Only the smith still swings his hammer.',
    objective: 'Ride through the three wind gates',
  },
  twist: 'northernGale',
  terrain: ({ calm, rough, ridge }) => ({
    deepShare: 0.05, shallowShare: 0.1, mountainShare: 0.15, tallestHill: 2.4, terraces: 2, obstacles: 130,
    wetness: (x, z) => rough(x / 42, z / 42),
    ruggedness: (x, z) => ridge(x / 72, z / 72) + rough(x / 40, z / 40 + 50) * 0.35,
    rise: (x, z) => 0.5 + calm(x / 44, z / 44 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Ice Cog', footman: 'Rime Dwarf', charger: 'Ice Drill', shooter: 'Valve Gunner', crusher: 'Frozen Piston', drifter: 'Steam Wisp' },
  rolesByZone: [['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter', 'drifter'], climbers],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, drifter: { notes: 2, finestGrid: 2 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 1595, gemWorth: 1.6, bossGold: 30,
}
