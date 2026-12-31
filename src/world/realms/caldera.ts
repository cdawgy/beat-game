import { river } from '../terrainRecipes'
import { usualEnemies, type Realm } from './realm'
import { drumAndBass } from '../../music/genres/drumAndBass/set'

export const caldera: Realm = {
  id: 'caldera', name: "The Dragon's Caldera", arenaName: 'The Burning Throne', boss: 'dragon', bossName: 'The Dragon',
  set: drumAndBass, smash: 'burstingLava', palette: ['#ff9a2a', '#a03cff', '#ffd24a'],
  quest: {
    kind: 'soundTheWarDrums',
    story: 'The Dragon sleeps to the beat of three war drums. Sound them as they call and she will wake.',
    objective: 'Sound the three war drums',
  },
  terrain: ({ calm, rough, ridge, second }) => ({
    deepShare: 0.13, shallowShare: 0.1, mountainShare: 0.11, tallestHill: 4.4, terraces: 3, obstacles: 150,
    wetness: (x, z) => Math.max(river(second, calm, 130, 4)(x, z), rough(x / 50, z / 50 + 5)) + rough(x / 18, z / 18) * 0.12,
    ruggedness: (x, z) => ridge(x / 70 + 12, z / 70) + rough(x / 34, z / 34 + 50) * 0.5,
    rise: (x, z) => 0.45 + calm(x / 50, z / 50 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Fire Imp', footman: 'Ember Cultist', charger: 'Hellhound', shooter: 'Drake Whelp', crusher: 'Lava Golem' },
  rolesByZone: [usualEnemies, usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 9500, gemWorth: 4.6, bossGold: 48,
}
