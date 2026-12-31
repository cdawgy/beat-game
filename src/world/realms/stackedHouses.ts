import { usualEnemies, type Realm } from './realm'
import { baileFunk } from '../../music/genres/baileFunk/set'

export const stackedHouses: Realm = {
  id: 'stackedHouses', name: 'The Stacked Houses', arenaName: 'The Highest Roof', boss: 'obsidianJaguar', bossName: 'The Obsidian Jaguar',
  set: baileFunk, smash: 'shatteringPaintedPot', palette: ['#c6ff4a', '#ff7ad8', '#443a66'],
  quest: {
    kind: 'twist', landmarkCount: 3, landmarkRadius: 9,
    story: "The houses climb the hill one on top of another. The King's hunter waits on the roofs.",
    objective: 'Ring the silent stones on the hill',
  },
  twist: 'ringDance',
  terrain: ({ calm, rough }) => ({
    deepShare: 0.02, shallowShare: 0.03, mountainShare: 0.19, tallestHill: 5.0, terraces: 5, obstacles: 60,
    wetness: (x, z) => rough(x / 36, z / 36),
    ruggedness: (x, z) => rough(x / 26 + 31, z / 26),
    rise: (x, z) => 0.5 + calm(x / 34, z / 34 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Cable Bat', footman: 'Roof Lookout', charger: 'Moto Goat', shooter: 'Kite Cutter', crusher: 'Speaker Wall' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter'], usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 5940, gemWorth: 3.6, bossGold: 38,
}
