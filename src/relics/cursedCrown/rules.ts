import { reach } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const cursedCrown: Passive = {
  name: 'Cursed Crown', rune: 'ᚩ', colour: '#c03cff',
  introduction: '10% more enemies, worth 12% more XP and gold.',
  maxLevel: 5,
  powers: { hordeSize: 0.1, worth: 0.12 },
  deed: reach('starWorks', 'the Star Works'),
}
