import { climbers, type Realm } from './realm'
import { happyHardcore } from '../../music/genres/happyHardcore/set'

export const gatesOfDawn: Realm = {
  id: 'gatesOfDawn', name: 'The Gates of Dawn', arenaName: 'The Open Gate', boss: 'seraph', bossName: 'The Seraph',
  set: happyHardcore, smash: 'breakingPottery', palette: ['#ffd66a', '#ff9ab0', '#fff6dc'],
  quest: {
    kind: 'climbTheStair',
    story: 'Behind these gates is the first morning in the world. The Seraph would rather break the sky than share it.',
    objective: 'Climb to the summit',
  },
  terrain: ({ calm, rough }) => ({
    deepShare: 0, shallowShare: 0, mountainShare: 0, tallestHill: 3.4, terraces: 3, obstacles: 140,
    wetness: () => 0,
    ruggedness: () => 0,
    rise: (x, z) => 0.45 + calm(x / 44, z / 44 + 17) * 0.9 + rough(x / 34, z / 34) * 0.1,
  }),
  enemyNames: { swarmling: 'Cherub', footman: 'Gilded Guard', charger: 'Winged Lion', shooter: 'Harp Archer', crusher: 'Trumpet Angel', drifter: 'Burning Feather' },
  rolesByZone: [climbers, climbers, climbers],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, drifter: { notes: 3, finestGrid: 2 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 9500, gemWorth: 4.6, bossGold: 48,
}
