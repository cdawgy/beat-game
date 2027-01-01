import { burningPalace } from '../realms/burningPalace'
import { crateredMarch } from '../realms/crateredMarch'
import { craterThrone } from '../realms/craterThrone'
import { gallowsFair } from '../realms/gallowsFair'
import { starWorks } from '../realms/starWorks'
import type { Level } from './level'

export const fallenCrown: Level = {
  id: 'fallenCrown',
  name: 'The Fallen Crown',
  description: 'A king wore a star, and the sky wants it back. It aims at whoever stands out, so stand in the horde and step away.',
  victory: 'The sky is quiet at last',
  realms: [crateredMarch, gallowsFair, starWorks, burningPalace, craterThrone],
  prizes: { weapon: 'starfall', relic: 'cursedCrown' },
  hiddenHero: {
    hero: 'pim', realm: 'burningPalace', rescue: 'threeBoxes',
    hint: 'Caged in the Burning Palace for laughing at the king. His key is in one of three boxes: stand by the one that jumps on every beat.',
    nearby: 'Stand by the box that jumps on every beat.',
  },
}
