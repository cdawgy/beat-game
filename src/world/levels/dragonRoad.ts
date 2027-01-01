import { caldera } from '../realms/caldera'
import { crypt } from '../realms/crypt'
import { mountain } from '../realms/mountain'
import { plains } from '../realms/plains'
import { wood } from '../realms/wood'
import type { Level } from './level'

export const dragonRoad: Level = {
  id: 'dragonRoad',
  name: "The Dragon's Road",
  description: 'Five realms in one night, from the goblin fields to the fire where the Dragon sleeps.',
  victory: 'The Dragon is slain',
  realms: [plains, mountain, crypt, wood, caldera],
  prizes: { weapon: 'soulLantern', relic: 'hourglass' },
  hiddenHero: {
    hero: 'vesper', realm: 'crypt', rescue: 'crackedWall',
    hint: 'Held captive in the Sunken Crypt. Break the cracked wall at the edge of the map, then stand beside her until her chains snap.',
  },
}
