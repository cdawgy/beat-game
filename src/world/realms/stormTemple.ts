import { climbers, type Realm } from './realm'
import { techno } from '../../music/genres/techno/set'

export const stormTemple: Realm = {
  id: 'stormTemple', name: 'The Storm Temple', arenaName: 'The Bell Court', boss: 'bellkeeper', bossName: 'The Bellkeeper',
  set: techno, smash: 'breakingPottery', palette: ['#c87a4a', '#2c3350', '#9fd0ff'],
  quest: {
    kind: 'climbTheStair',
    story: 'The bells of the temple call the lightning down. Where it touches the floor, the floor does not stay.',
    objective: 'Climb to the summit',
  },
  terrain: ({ calm, rough }) => ({
    deepShare: 0, shallowShare: 0, mountainShare: 0, tallestHill: 3, terraces: 2, obstacles: 160,
    wetness: () => 0,
    ruggedness: () => 0,
    rise: (x, z) => 0.4 + calm(x / 36, z / 36 + 17) * 0.8 + rough(x / 30, z / 30) * 0.15,
  }),
  hidesSlab: true,
  enemyNames: { swarmling: 'Spark', footman: 'Hooded Acolyte', charger: 'Storm Ram', shooter: 'Bell Ringer', crusher: 'Copper Golem', drifter: 'Thunder Bat' },
  rolesByZone: [['swarmling', 'footman', 'shooter', 'drifter'], ['swarmling', 'footman', 'shooter', 'charger', 'drifter'], climbers],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, drifter: { notes: 2, finestGrid: 2 }, boss: { notes: 3, finestGrid: 4 } },
  miniBossHealth: 2700, gemWorth: 2.4, bossGold: 34,
}
