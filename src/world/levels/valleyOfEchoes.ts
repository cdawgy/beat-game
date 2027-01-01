import { bellHollow } from '../realms/bellHollow'
import { glassCanyon } from '../realms/glassCanyon'
import { lastWord } from '../realms/lastWord'
import { mirrorHalls } from '../realms/mirrorHalls'
import { whisperMoor } from '../realms/whisperMoor'
import type { Level } from './level'

export const valleyOfEchoes: Level = {
  id: 'valleyOfEchoes',
  name: 'The Valley of Echoes',
  description: 'Sound does not die here, it walks about. What you did eight bars ago, your echo does now.',
  victory: 'The valley falls silent',
  realms: [whisperMoor, glassCanyon, mirrorHalls, bellHollow, lastWord],
  prizes: { weapon: 'moonGlaive', relic: 'echoStone' },
  hiddenHero: {
    hero: 'twain', realm: 'bellHollow', rescue: 'twinStones', needs: 'shadowTwin',
    hint: 'Held in two halves in the Bell Hollow by two stones. Carry the Shadow Twin and step on both stones: your shadow holds the one you leave.',
    nearby: 'Stand on one stone, then the other.',
  },
}
