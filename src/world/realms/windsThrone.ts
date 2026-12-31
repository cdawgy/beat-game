import { climbers, type Realm } from './realm'
import { footwork } from '../../music/genres/footwork/set'

export const windsThrone: Realm = {
  id: 'windsThrone', name: "The Wind's Throne", arenaName: 'The Hall With No Roof', boss: 'oldNorthWind', bossName: 'The Old North Wind',
  set: footwork, smash: 'crackingIceUrn', palette: ['#e8f4ff', '#6ab8ff', '#7a86b0'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'He sits behind the last gate and does not look up. Winter ends only if he does.',
    objective: 'Ride through the three wind gates',
  },
  twist: 'northernGale',
  terrain: ({ calm, rough, ridge }) => ({
    deepShare: 0.04, shallowShare: 0.12, mountainShare: 0.13, tallestHill: 3.4, terraces: 3, obstacles: 100,
    wetness: (x, z) => rough(x / 46, z / 46),
    ruggedness: (x, z) => ridge(x / 78, z / 78) + rough(x / 40, z / 40 + 50) * 0.35,
    rise: (x, z) => 0.5 + calm(x / 42, z / 42 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Hail Imp', footman: 'Wind Monk', charger: 'Storm Reindeer', shooter: 'Flute Herald', crusher: 'Tower Giant', drifter: 'Torn Banner' },
  rolesByZone: [climbers, climbers, climbers],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, drifter: { notes: 3, finestGrid: 2 }, boss: { notes: 6, finestGrid: 2 } },
  miniBossHealth: 10450, gemWorth: 4.6, bossGold: 48,
}
