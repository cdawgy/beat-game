import { arc, ball, bothSides, cone, part } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { darkSteel, flame, gem, glyph } from '../../scene/items/pieces'

const emberHeart = () =>
  assemble(
    [
      ...bothSides((side) => [
        part(ball(0.48), '#c92f25', { at: [side * 0.34, 0.14, 0], stretch: [1, 1, 0.75] }),
        part(cone(0.35, 0.95, 5), '#c92f25', { at: [side * 0.24, -0.36, 0], turn: [Math.PI, 0, side * 0.5], stretch: [1, 1, 0.75] }),
      ]),
      part(arc(0.8, 0.06, Math.PI * 2, 14), darkSteel, { turn: [0.3, 0.4, 0.2], stretch: [1.05, 1, 1] }),
    ],
    [
      ...glyph(0.55, '#ffb02e', [-0.07, -0.05, 0.38]),
      ...flame(0.6, [0, 0.45, 0]),
      ...flame(0.34, [-0.34, 0.5, 0], 0.35),
      ...flame(0.34, [0.34, 0.5, 0], -0.35),
    ],
  )

const heart = ({ anatomy, mastery }: Wearing): Piece[] => {
  const size = 0.17 + mastery * 0.07
  const core = assemble([], [-1, 1].flatMap((face) => [part(gem(size), '#ff7a2a', { at: [0, 1.32, face * 0.47], stretch: [1, 1.2, 0.6], glow: 1.3 }), part(arc(size * 1.35, 0.035, Math.PI * 2, 8), '#ff5c4d', { at: [0, 1.32, face * 0.48] })]))
  core.userData.isHeart = true
  return [{ object: core, parent: anatomy.body }]
}

export const look: RelicLook = { model: emberHeart, worn: heart }
