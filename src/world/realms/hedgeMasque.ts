import { usualEnemies, type Realm } from './realm'
import { ukFunky } from '../../music/genres/ukFunky/set'
import { revelGrounds } from './revelGrounds'

export const hedgeMasque: Realm = {
  id: 'hedgeMasque', name: 'The Hedge Masque', arenaName: 'The Masked Tower', boss: 'thousandMask', bossName: 'The Thousand Masks',
  set: ukFunky, smash: 'crackingPlaster', palette: ['#9affc8', '#c79bff', '#2c5c50'],
  quest: {
    kind: 'twist',
    story: 'Every guest wears a mask among the hedges. Some have forgotten there was a face under it.',
    objective: 'Catch the guest who moves when the music stops',
  },
  twist: 'musicalStatues',
  terrain: revelGrounds,
  enemyNames: { swarmling: 'Leaf Sprite', footman: 'Masked Guest', charger: 'Topiary Boar', shooter: 'Dart Poet', crusher: 'Hedge Giant' },
  rolesByZone: [['swarmling', 'footman', 'shooter'], ['swarmling', 'footman', 'shooter', 'charger'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 2 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 2970, gemWorth: 4.8, bossGold: 34,
}
