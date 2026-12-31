import { box, cone, part, tube } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gold, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { plate } from '../../scene/items/shapes'
import { createThunderSpear } from './effect'
import { boltOutline, divineSpear, heavenpiercer, thunderSpear, uprightSpear } from './model'

const spearOnTheBack = ({ anatomy, isEvolved }: Wearing): Piece[] => [
  { object: isEvolved ? positioned(divineSpear(), [0, 2.05, -0.92], 0.92, [-0.2, 0, 0]) : positioned(uprightSpear(), [-0.42, 1.95, -0.7], 0.95, [-0.1, 0, 0.42]), parent: anatomy.body },
]

const fanOfLightning = ({ body }: Anatomy): Piece[] => {
  const spears = [-1.2, -0.78, -0.36, 0.36, 0.78, 1.2].map((lean) => {
    const spear = assemble(
      [part(tube(0.04, 0.05, 1.5, 5), whiteGold, { at: [0, 0.75, 0] }), part(cone(0.1, 0.26, 5), gold, { at: [0, 1.5, 0] }), part(box(0.3, 0.07, 0.1), gold, { at: [0, 1.42, 0] })],
      [part(plate(boltOutline, 0.1).scale(0.62, 0.62, 1), '#ffcf30', { at: [0, 1.46, 0] })],
    )
    return positioned(spear, [0, 0, 0], 1, [0, 0, -lean])
  })
  return [{ object: positioned(assemble([], [], ...spears), [0, 1.2, -0.85], 0.95, [-0.2, 0, 0]), parent: body }]
}

export const look: WeaponLook = { model: thunderSpear, divineModel: heavenpiercer, worn: spearOnTheBack, ascended: fanOfLightning, effect: createThunderSpear }
