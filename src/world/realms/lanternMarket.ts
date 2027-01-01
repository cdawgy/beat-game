import { usualEnemies, type Realm } from './realm'
import { funk } from '../../music/genres/funk/set'
import { revelGrounds } from './revelGrounds'

export const lanternMarket: Realm = {
  id: 'lanternMarket', name: 'The Lantern Market', arenaName: "The Barker's Pitch", boss: 'stiltFox', bossName: 'The Barker',
  set: funk, smash: 'tearingPaper', palette: ['#ffb347', '#5fe0b0', '#3a5a48'],
  quest: {
    kind: 'twist',
    story: 'The Queen lives as long as her party does, so it never ends. The stalls have been open for three hundred years.',
    objective: 'Stand in the lantern light until the crown drops',
  },
  twist: 'musicalStatues',
  terrain: revelGrounds,
  enemyNames: { swarmling: "Will-o'-Wick", footman: 'Stall Goblin', charger: 'Tumbling Drum', shooter: 'Firecracker Imp', crusher: 'Pot-Bellied Juggler' },
  rolesByZone: [['swarmling', 'footman'], ['swarmling', 'footman', 'charger'], usualEnemies],
  rhythm: { charger: { notes: 1, finestGrid: 4 }, shooter: { notes: 3, finestGrid: 2 }, crusher: { notes: 1, finestGrid: 4 }, boss: { notes: 4, finestGrid: 2 } },
  miniBossHealth: 462, gemWorth: 1.9, bossGold: 26,
}
