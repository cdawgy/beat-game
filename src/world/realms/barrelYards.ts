import { usualEnemies, type Realm } from './realm'
import { boogieWoogie } from '../../music/genres/boogieWoogie/set'
import { houseBlocks } from './houseBlocks'
import { river } from '../terrainRecipes'

export const barrelYards: Realm = {
  id: 'barrelYards', name: 'The Barrel Yards', arenaName: 'The Piano Wharf', boss: 'wildUpright', bossName: 'The Wild Upright',
  set: boogieWoogie, smash: 'stavingKeg', palette: ['#ff9a4a', '#8fd0ff', '#6b5446'],
  quest: {
    kind: 'twist',
    story: 'The dockers are still loading barrels for a morning that never comes.',
    objective: 'Win applause in the spotlight',
  },
  twist: 'spotlight',
  terrain: ({ calm, rough, second, random }) => ({
    deepShare: 0.1, shallowShare: 0.06, mountainShare: 0.18, tallestHill: 1.2, terraces: 1, obstacles: 130,
    wetness: (x, z) => river(second, calm, 120, 4.2)(x, z) + rough(x / 40, z / 40) * 0.2,
    ruggedness: houseBlocks(29, rough, random),
    rise: (x, z) => 0.4 + calm(x / 50, z / 50 + 17) * 0.8,
  }),
  enemyNames: { swarmling: 'Dock Rat', footman: 'Stevedore', charger: 'Rolling Barrel', shooter: 'Cork Gunner', crusher: 'Crane Hulk' },
  rolesByZone: [['swarmling', 'footman', 'shooter'], ['swarmling', 'footman', 'shooter', 'charger'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 2970, gemWorth: 2.4, bossGold: 34,
}
