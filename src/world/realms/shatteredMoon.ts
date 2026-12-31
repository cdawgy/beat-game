import { climbers, type Realm } from './realm'
import { psytrance } from '../../music/genres/psytrance/set'

export const shatteredMoon: Realm = {
  id: 'shatteredMoon', name: 'The Shattered Moon', arenaName: 'The White Garden', boss: 'moonMoth', bossName: 'The Moon Moth',
  set: psytrance, smash: 'breakingIce', palette: ['#f0ecff', '#8a5ce0', '#7fe0d0'],
  quest: {
    kind: 'climbTheStair',
    story: 'The moon broke when the lock did. Gardens still glow on the pieces, and something pale feeds on them.',
    objective: 'Climb to the summit',
  },
  terrain: ({ calm, rough }) => ({
    deepShare: 0, shallowShare: 0, mountainShare: 0, tallestHill: 3.6, terraces: 3, obstacles: 150,
    wetness: () => 0,
    ruggedness: () => 0,
    rise: (x, z) => 0.45 + calm(x / 34, z / 34 + 17) + rough(x / 28, z / 28) * 0.15,
  }),
  enemyNames: { swarmling: 'Moon Mote', footman: 'Hollow Astronomer', charger: 'Comet Hound', shooter: 'Star Gazer', crusher: 'Crater Toad', drifter: 'Pale Moth' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter', 'drifter'], climbers, climbers],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, drifter: { notes: 3, finestGrid: 2 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 5400, gemWorth: 3.6, bossGold: 38,
}
