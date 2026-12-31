import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { wingPair } from '../../scene/items/pieces'
import { placed } from '../../scene/items/positioned'
import { arrowstorm, elvenBow } from './model'

const bow = ({ anatomy, isEvolved, buildModel }: Wearing): Piece[] => [{ object: placed(buildModel(), 0.1, 0.1, 0.05, isEvolved ? 0.7 : 0.76), parent: anatomy.bowArm }]

const wingsOfLight = ({ body }: Anatomy): Piece[] => {
  const pair = assemble([], [], wingPair('#8ff0b4', '#2fbf74', 2.5))
  pair.position.set(0, 1.35, -0.62)
  pair.userData.isWings = true
  return [{ object: pair, parent: body }]
}

export const look: WeaponLook = { model: elvenBow, divineModel: arrowstorm, worn: bow, ascended: wingsOfLight, effect: 'shared' }
