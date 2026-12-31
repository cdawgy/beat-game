import { bothSides, cone, part } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { flame, gold } from '../../scene/items/pieces'
import { placed } from '../../scene/items/positioned'
import { dragonStaff, wyrmfire } from './model'

const staff = ({ anatomy, isEvolved, buildModel }: Wearing): Piece[] => {
  const model = placed(buildModel(), 0.2, 1.95, -0.62, isEvolved ? 0.92 : 1.05)
  model.rotation.z = -0.55
  return [{ object: model, parent: anatomy.body }]
}

const burningMantle = ({ body, head }: Anatomy): Piece[] => {
  const flames = [-4, -3, -2, -1, 0, 1, 2, 3, 4].flatMap((index) => flame(0.5 + (index % 2 ? 0 : 0.22), [index * 0.17, 0.12 - Math.abs(index) * 0.02, -0.66 - Math.cos(index * 0.35) * 0.12], -index * 0.09))
  const mantle = assemble([], flames)
  mantle.userData.isMantle = true
  const horns = assemble(bothSides((side) => [part(cone(0.12, 0.7, 4), gold, { at: [side * 0.44, 0.55, -0.1], turn: [-0.35, 0, -side * 0.75] })]))
  return [{ object: mantle, parent: body }, { object: horns, parent: head }]
}

export const look: WeaponLook = { model: dragonStaff, divineModel: wyrmfire, worn: staff, ascended: burningMantle, effect: 'shared' }
