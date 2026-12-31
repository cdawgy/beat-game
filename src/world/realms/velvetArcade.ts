import { usualEnemies, type Realm } from './realm'
import { electroSwing } from '../../music/genres/electroSwing/set'
import { houseBlocks } from './houseBlocks'

export const velvetArcade: Realm = {
  id: 'velvetArcade', name: 'The Velvet Arcade', arenaName: 'The High Table', boss: 'cardSharp', bossName: 'The Card Sharp',
  set: electroSwing, smash: 'scatteringChips', palette: ['#ffd76a', '#ff86d0', '#2f6b5e'],
  quest: {
    kind: 'twist',
    story: 'Those who danced too long became shades. In the arcade they play for hours they no longer have.',
    objective: 'Win applause in the spotlight',
  },
  twist: 'spotlight',
  terrain: ({ calm, rough, random }) => ({
    deepShare: 0.02, shallowShare: 0.02, mountainShare: 0.24, tallestHill: 2.0, terraces: 3, obstacles: 90,
    wetness: (x, z) => rough(x / 40, z / 40),
    ruggedness: houseBlocks(33, rough, random),
    rise: (x, z) => 0.45 + calm(x / 46, z / 46 + 17) * 0.9,
  }),
  enemyNames: { swarmling: 'Dice Mite', footman: 'Croupier', charger: 'Roulette Runner', shooter: 'Card Flicker', crusher: 'Slot Machine' },
  rolesByZone: [['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 1595, gemWorth: 1.6, bossGold: 30,
}
