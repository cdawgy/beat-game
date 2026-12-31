import { usualEnemies, type Realm } from './realm'
import { jazz } from '../../music/genres/jazz/set'
import { houseBlocks } from './houseBlocks'

export const blueCellar: Realm = {
  id: 'blueCellar', name: 'The Blue Cellar', arenaName: 'The Last Stage', boss: 'bandleader', bossName: 'The Bandleader',
  set: jazz, smash: 'tippingCandleTable', palette: ['#5a9cff', '#ffe0a0', '#2f4474'],
  quest: {
    kind: 'twist',
    story: 'The Bandleader always has one more number. Take the stage from him and the sun comes up.',
    objective: 'Win applause in the spotlight',
  },
  twist: 'spotlight',
  terrain: ({ calm, rough, random }) => ({
    deepShare: 0.02, shallowShare: 0.04, mountainShare: 0.2, tallestHill: 0.8, terraces: 1, obstacles: 120,
    wetness: (x, z) => rough(x / 40, z / 40),
    ruggedness: houseBlocks(30, rough, random),
    rise: (x, z) => 0.4 + calm(x / 52, z / 52 + 17) * 0.8,
  }),
  enemyNames: { swarmling: 'Candle Shade', footman: 'Late Guest', charger: 'Double Bass', shooter: 'Trumpeter', crusher: 'Grand Piano' },
  rolesByZone: [usualEnemies, usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 6, finestGrid: 2 } },
  miniBossHealth: 10450, gemWorth: 4.6, bossGold: 48,
}
