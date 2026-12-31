import { Color } from 'three'
import { weapons, type WeaponId } from '../../../world/arsenal'
import { glowing } from '../materials'

export const tintsOf = (weapon: WeaponId) => {
  const { colour } = weapons[weapon]
  return { faint: glowing(colour, 0.35), soft: glowing(colour, 0.7), main: glowing(colour, 1), bright: glowing(colour, 1.5) }
}

export const gold = glowing('#ffb52e', 1.05)
export const brightGold = glowing('#ffb52e', 1.7)
export const paleLight = glowing('#f4f0ff', 1.1)
export const darkness = new Color('#05030f')
