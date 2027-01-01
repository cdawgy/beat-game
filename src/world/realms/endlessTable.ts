import { usualEnemies, type Realm } from './realm'
import { club } from '../../music/genres/club/set'
import { revelGrounds } from './revelGrounds'

export const endlessTable: Realm = {
  id: 'endlessTable', name: 'The Endless Table', arenaName: 'The Great Kitchen', boss: 'headCook', bossName: 'The Head Cook',
  set: club, smash: 'squashingCake', palette: ['#ffd76a', '#ff9f6b', '#6d4470'],
  quest: {
    kind: 'twist',
    story: 'The feast is never cleared and the cook never rests. Nobody may leave the table.',
    objective: 'Bring down three waiters. Their lids lift when the music stops',
  },
  twist: 'musicalStatues',
  terrain: revelGrounds,
  enemyNames: { swarmling: 'Sugar Mouse', footman: 'Gingerbread Guard', charger: 'Runaway Trolley', shooter: 'Cork Popper', crusher: 'Jelly Colossus' },
  rolesByZone: [['swarmling', 'footman', 'charger', 'shooter'], usualEnemies, usualEnemies],
  rhythm: { charger: { notes: 3, finestGrid: 2 }, shooter: { notes: 5, finestGrid: 2 }, crusher: { notes: 2, finestGrid: 4 }, boss: { notes: 5, finestGrid: 2 } },
  miniBossHealth: 5940, gemWorth: 5.2, bossGold: 38,
}
