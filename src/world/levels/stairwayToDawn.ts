import { brokenStair } from '../realms/brokenStair'
import { cloudHarbour } from '../realms/cloudHarbour'
import { stormTemple } from '../realms/stormTemple'
import { shatteredMoon } from '../realms/shatteredMoon'
import { gatesOfDawn } from '../realms/gatesOfDawn'
import type { Level } from './level'

export const stairwayToDawn: Level = {
  id: 'stairwayToDawn',
  name: 'The Stairway to Dawn',
  description: 'Climb out of the wreck of the volcano into the first daylight. The ground falls away behind you, always on the drop.',
  victory: 'The morning is yours',
  realms: [brokenStair, cloudHarbour, stormTemple, shatteredMoon, gatesOfDawn],
  prizes: { weapon: 'thunderSpear', relic: 'ironSkin' },
  hiddenHero: {
    hero: 'orin', realm: 'stormTemple', rescue: 'fallingSlab',
    hint: 'Buried under a stone slab in the Storm Temple. Stay on the slab while the second island falls, then stand beside him until his chains snap.',
  },
}
