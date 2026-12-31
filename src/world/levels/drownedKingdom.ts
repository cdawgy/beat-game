import { coralCathedral } from '../realms/coralCathedral'
import { drownedThrone } from '../realms/drownedThrone'
import { sunkenMarket } from '../realms/sunkenMarket'
import { tideFlats } from '../realms/tideFlats'
import { wreckShoals } from '../realms/wreckShoals'
import type { Level } from './level'

export const drownedKingdom: Level = {
  id: 'drownedKingdom',
  name: 'The Drowned Kingdom',
  description: 'A king sold the sea a promise and did not keep it. Walk out over the sea floor to the bells that once turned the tide.',
  victory: 'The sea is paid',
  realms: [tideFlats, sunkenMarket, wreckShoals, coralCathedral, drownedThrone],
  prizes: { weapon: 'tidalHorn', relic: 'lodestone' },
  hiddenHero: { hero: 'corrin', realm: 'coralCathedral' },
}
