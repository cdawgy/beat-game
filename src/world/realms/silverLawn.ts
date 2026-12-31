import { usualEnemies, type Realm } from './realm'
import { disco } from '../../music/genres/disco/set'
import { revelGrounds } from './revelGrounds'

export const silverLawn: Realm = {
  id: 'silverLawn', name: 'The Silver Lawn', arenaName: 'The Mirror Floor', boss: 'glitterSwan', bossName: 'The Glitter Swan',
  set: disco, smash: 'shatteringGlass', palette: ['#e8ecff', '#ff8ad8', '#4a5488'],
  quest: {
    kind: 'twist',
    story: 'The dancers on the lawn no longer know their own names. They only know the next step.',
    objective: 'Win crowns under the lantern',
  },
  twist: 'musicalStatues',
  terrain: revelGrounds,
  enemyNames: { swarmling: 'Glitter Moth', footman: 'Silver Dancer', charger: 'Roller Faun', shooter: 'Mirror Archer', crusher: 'Platform Troll' },
  rolesByZone: [['swarmling', 'footman', 'charger'], ['swarmling', 'footman', 'charger', 'shooter'], usualEnemies],
  rhythm: { charger: { notes: 2, finestGrid: 4 }, shooter: { notes: 4, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 1595, gemWorth: 1.6, bossGold: 30,
}
