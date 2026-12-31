import { zincYard } from '../realms/zincYard'
import { fernTerraces } from '../realms/fernTerraces'
import { bassCaves } from '../realms/bassCaves'
import { paintedFort } from '../realms/paintedFort'
import { chequeredGate } from '../realms/chequeredGate'
import type { Level } from './level'

export const smugglersRun: Level = {
  id: 'smugglersRun',
  name: "The Smugglers' Run",
  description: 'Carry the stolen songs back over the border. The more you carry, the stronger, slower and more wanted you are.',
  victory: 'The songs are home',
  realms: [zincYard, fernTerraces, bassCaves, paintedFort, chequeredGate],
  prizes: { weapon: 'boneFlute', relic: 'scholarsQuill' },
  hiddenHero: { hero: 'osric', realm: 'bassCaves' },
}
