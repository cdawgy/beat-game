import { reach } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const thornedMail: Passive = {
  name: 'Thorned Mail', rune: 'ᚾ', colour: '#d08a5a',
  introduction: 'Enemies near you are hurt whenever you are hit.',
  maxLevel: 5,
  powers: { thorns: 18 },
  deed: reach('toyVault', 'the Toy Vault'),
}
