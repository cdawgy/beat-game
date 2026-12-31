import { usualEnemies, type Realm } from './realm'
import { salsa } from '../../music/genres/salsa/set'

export const sunstonePlaza: Realm = {
  id: 'sunstonePlaza', name: 'The Sunstone Plaza', arenaName: 'The Great Calendar Stone', boss: 'silentKing', bossName: 'The Silent King',
  set: salsa, smash: 'crackingSunstone', palette: ['#ffd23c', '#58e0ff', '#5c4a34'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: 'The King sits on the great calendar with his hands over his ears. Bring the noise to him.',
    objective: "Ring the silent stones under the King's stare",
  },
  twist: 'ringDance',
  terrain: ({ calm, rough }) => ({
    deepShare: 0.03, shallowShare: 0.04, mountainShare: 0.12, tallestHill: 2.0, terraces: 2, obstacles: 60,
    wetness: (x, z) => rough(x / 50, z / 50),
    ruggedness: (x, z) => rough(x / 36 + 31, z / 36),
    rise: (x, z) => 0.5 + calm(x / 56, z / 56 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Sun Scarab', footman: 'Temple Mute', charger: 'Gold Peccary', shooter: 'Blowpipe Priest', crusher: 'Calendar Golem' },
  rolesByZone: [usualEnemies, usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 6, finestGrid: 2 } },
  miniBossHealth: 10450, gemWorth: 4.6, bossGold: 48,
}
