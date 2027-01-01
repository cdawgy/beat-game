import { lightlessVillage } from '../realms/lightlessVillage'
import { hollowWood } from '../realms/hollowWood'
import { sleepersField } from '../realms/sleepersField'
import { drumOfTheDead } from '../realms/drumOfTheDead'
import { sunsGrave } from '../realms/sunsGrave'
import type { Level } from './level'

export const lastNight: Level = {
  id: 'lastNight',
  name: 'The Last Night',
  description: 'The Night has swallowed the sun. One flame is left, and you are carrying it to the end of the road.',
  victory: 'It is morning',
  realms: [lightlessVillage, hollowWood, sleepersField, drumOfTheDead, sunsGrave],
  prizes: { weapon: 'sunLance', relic: 'phoenixFeather' },
  hiddenHero: {
    hero: 'aurel', realm: 'drumOfTheDead', rescue: 'darkness',
    hint: "Asleep in the dark at the Watchers' Wall. Let your flame go out, then sit beside her until she wakes.",
    nearby: 'Come to her without a light.',
  },
}
