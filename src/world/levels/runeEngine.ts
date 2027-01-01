import { longHall } from '../realms/longHall'
import type { Level } from './level'
import { quietWorks } from '../realms/quietWorks'
import { toyVault } from '../realms/toyVault'
import { hammerPits } from '../realms/hammerPits'
import { engineHeart } from '../realms/engineHeart'

export const runeEngine: Level = {
  id: 'runeEngine',
  name: 'The Rune Engine',
  description: 'Somebody has written a last bar into the machine that plays the world. Walk the red runes gold and change the tune.',
  victory: 'You have changed the tune',
  realms: [longHall, quietWorks, toyVault, hammerPits, engineHeart],
  prizes: { weapon: 'runeMines', relic: 'thornedMail' },
  hiddenHero: {
    hero: 'brunna', realm: 'hammerPits', rescue: 'ironWall', needs: 'runicHammer',
    hint: 'Walled up behind iron in the Hammer Pits. Only the Runic Hammer can break the iron.',
    nearby: 'Break the iron with the Runic Hammer.',
  },
}
