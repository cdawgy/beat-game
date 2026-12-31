import { Group } from 'three'
import { arc, ball, bothSides, box, cone, part } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gold, whiteGold } from '../../scene/items/pieces'
import { placed } from '../../scene/items/positioned'
import { runicHammer, worldbreaker } from './model'

const hammer = ({ anatomy, isEvolved, buildModel }: Wearing): Piece[] => {
  const model = placed(buildModel(), 0, 0.48, 0, isEvolved ? 0.68 : 0.64)
  const holder = new Group()
  holder.add(model)
  return [{ object: holder, parent: anatomy.hammerHand }]
}

const armourOfLight = ({ body }: Anatomy): Piece[] => {
  const armour = assemble(
    bothSides((side) => [
      part(ball(0.36), whiteGold, { at: [side * 0.62, 1.66, 0], stretch: [1.1, 0.7, 1.15] }),
      part(cone(0.13, 0.5, 4), gold, { at: [side * 0.86, 1.9, 0], turn: [0, 0, -side * 0.7] }),
    ]),
    bothSides((side) => [
      part(arc(0.36, 0.045, Math.PI * 2, 10), '#ffb02e', { at: [side * 0.62, 1.62, 0], turn: [Math.PI / 2, 0, 0], stretch: [1.1, 1, 1.15] }),
      part(box(0.22, 0.22, 0.24), '#ffc04d', { at: [side * 0.62, 0.85, 0.18] }),
    ]),
  )
  return [{ object: armour, parent: body }]
}

export const look: WeaponLook = { model: runicHammer, divineModel: worldbreaker, worn: hammer, ascended: armourOfLight, effect: 'shared' }
