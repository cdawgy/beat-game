import { reach } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const echoStone: Passive = {
  name: 'Echo Stone', rune: 'ᛜ', colour: '#b8a8e8',
  introduction: 'Attacks have a 6% chance to repeat right after.',
  maxLevel: 5,
  powers: { echoChance: 0.06 },
  deed: reach('mirrorHalls', 'the Mirror Halls'),
}
