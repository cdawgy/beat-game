import { lanternMarket } from '../realms/lanternMarket'
import { silverLawn } from '../realms/silverLawn'
import { hedgeMasque } from '../realms/hedgeMasque'
import { endlessTable } from '../realms/endlessTable'
import { queensCourt } from '../realms/queensCourt'
import type { Level } from './level'

export const endlessRevel: Level = {
  id: 'endlessRevel',
  name: 'The Endless Revel',
  description: 'A party that has never ended. When the music stops, stand still, and the party is rebuilt around you.',
  victory: 'The last song is played',
  realms: [lanternMarket, silverLawn, hedgeMasque, endlessTable, queensCourt],
  prizes: { weapon: 'moonblade', relic: 'swiftBoots' },
  hiddenHero: {
    hero: 'tansy', realm: 'hedgeMasque', rescue: 'dance',
    hint: 'Bound to the dance in the Hedge Masque, and unable to stop. Dance beside her for four bars without standing still to free her.',
    nearby: 'Dance around her. Do not stand still.',
  },
}
