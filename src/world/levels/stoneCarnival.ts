import { highPastures } from '../realms/highPastures'
import { cobbleMarket } from '../realms/cobbleMarket'
import { featherAvenue } from '../realms/featherAvenue'
import { stackedHouses } from '../realms/stackedHouses'
import { sunstonePlaza } from '../realms/sunstonePlaza'
import type { Level } from './level'

export const stoneCarnival: Level = {
  id: 'stoneCarnival',
  name: 'The Stone Carnival',
  description: 'A carnival turned to stone on its brightest night. Wake the dancers and lead them.',
  victory: 'The carnival dances again',
  realms: [highPastures, cobbleMarket, featherAvenue, stackedHouses, sunstonePlaza],
  prizes: { weapon: 'ravenFlock', relic: 'huntersEye' },
  hiddenHero: {
    hero: 'ixa', realm: 'featherAvenue', rescue: 'stoneMasks',
    hint: "Turned to stone in the Feather Avenue by the King's three stone masks. Find all three around her and break them to wake her.",
    nearby: 'Follow the threads and break the three masks.',
  },
}
