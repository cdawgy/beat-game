import { usualEnemies, type Realm } from './realm'
import { newWaveGarage } from '../../music/genres/newWaveGarage/set'
import { revelGrounds } from './revelGrounds'

export const queensCourt: Realm = {
  id: 'queensCourt', name: "The Queen's Court", arenaName: 'The Thorn Throne', boss: 'madQueen', bossName: 'The Mad Queen',
  set: newWaveGarage, smash: 'snappingThorns', palette: ['#b57bff', '#7de8ff', '#372a63'],
  quest: {
    kind: 'twist',
    story: 'Nobody may leave before the last song. So you have to play it.',
    objective: "Play back the Queen's tune on her glowing keys",
  },
  twist: 'musicalStatues',
  terrain: revelGrounds,
  enemyNames: { swarmling: 'Thorn Pixie', footman: 'Petal Page', charger: 'Black Unicorn', shooter: 'Rose Archer', crusher: 'Throne Bearer' },
  rolesByZone: [usualEnemies, usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 6, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 6, finestGrid: 2 } },
  miniBossHealth: 10450, gemWorth: 7, bossGold: 48,
}
