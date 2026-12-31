import { frozenCauseway } from '../realms/frozenCauseway'
import { iceWorks } from '../realms/iceWorks'
import { wolfPines } from '../realms/wolfPines'
import { auroraFields } from '../realms/auroraFields'
import { windsThrone } from '../realms/windsThrone'
import type { Level } from './level'

export const northWindRoad: Level = {
  id: 'northWindRoad',
  name: 'The Road of the North Wind',
  description: 'A long road through winter. When the gale comes, ride it or hide from it.',
  victory: 'The thaw has come',
  realms: [frozenCauseway, iceWorks, wolfPines, auroraFields, windsThrone],
  prizes: { weapon: 'frostOrb', relic: 'frozenTear' },
  hiddenHero: { hero: 'neve', realm: 'auroraFields' },
}
