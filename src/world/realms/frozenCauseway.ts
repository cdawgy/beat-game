import { climbers, type Realm } from './realm'
import { synthwave } from '../../music/genres/synthwave/set'

export const frozenCauseway: Realm = {
  id: 'frozenCauseway', name: 'The Frozen Causeway', arenaName: 'The Last Milestone', boss: 'whiteElk', bossName: 'The White Elk',
  set: synthwave, smash: 'burstingSnowLantern', palette: ['#ff7ae0', '#5ae8ff', '#5a6a9c'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'The Old North Wind has kept the world in winter so that nothing may leave. His road starts on the frozen sea.',
    objective: 'Ride through the three wind gates',
  },
  twist: 'northernGale',
  terrain: ({ calm, rough, ridge }) => ({
    deepShare: 0.1, shallowShare: 0.16, mountainShare: 0.08, tallestHill: 1.4, terraces: 1, obstacles: 110,
    wetness: (x, z) => rough(x / 52, z / 52),
    ruggedness: (x, z) => ridge(x / 88, z / 88) + rough(x / 40, z / 40 + 50) * 0.35,
    rise: (x, z) => 0.5 + calm(x / 56, z / 56 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Snow Louse', footman: 'Frozen Traveller', charger: 'Sledge', shooter: 'Icicle Slinger', crusher: 'Milestone Giant', drifter: 'Ice Tern' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'charger', 'drifter'], climbers],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, drifter: { notes: 1, finestGrid: 2 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 462, gemWorth: 1, bossGold: 26,
}
