import type { Realm } from './realm'
import { cumbia } from '../../music/genres/cumbia/set'

export const highPastures: Realm = {
  id: 'highPastures', name: 'The High Pastures', arenaName: "The Condor's Ledge", boss: 'stoneCondor', bossName: 'The Stone Condor',
  set: cumbia, smash: 'burstingWovenBasket', palette: ['#ffb84d', '#7df0d0', '#33502f'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'The Silent King could not dance, so he turned the carnival to stone. The shepherds were caught first.',
    objective: 'Wake the shepherds and ring the silent stones',
  },
  twist: 'ringDance',
  terrain: ({ calm, rough }) => ({
    deepShare: 0.03, shallowShare: 0.05, mountainShare: 0.08, tallestHill: 4.5, terraces: 5, obstacles: 70,
    wetness: (x, z) => rough(x / 56, z / 56),
    ruggedness: (x, z) => rough(x / 44 + 31, z / 44),
    rise: (x, z) => 0.5 + calm(x / 46, z / 46 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Pebble Chick', footman: 'Flag Warden', charger: 'Stone Llama', shooter: 'Sling Shepherd', crusher: 'Boulder Alpaca' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter', 'crusher']],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 462, gemWorth: 1, bossGold: 26,
}
