import { ball, bothSides, box, cone, membrane, part, tube } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gold, ring } from '../../scene/items/pieces'
import { placed } from '../../scene/items/positioned'

const raven = () =>
  assemble(
    [
      part(ball(0.34), '#3b3658', { stretch: [0.85, 0.9, 1.3] }),
      part(ball(0.23), '#3b3658', { at: [0, 0.3, 0.3] }),
      part(cone(0.1, 0.34, 4), gold, { at: [0, 0.27, 0.62], turn: [Math.PI / 2, 0, 0] }),
      part(cone(0.2, 0.62, 4), '#4a3f78', { at: [0, -0.02, -0.6], turn: [-Math.PI / 2 - 0.25, 0, 0], stretch: [1, 0.35, 1] }),
      ...bothSides((side) => [
        part(membrane([[side * 0.26, 0.12, 0.18], [side * 0.46, -0.02, -0.1], [side * 0.3, -0.04, -0.72], [side * 0.22, -0.14, -0.1]]), '#5a4d99'),
        part(tube(0.03, 0.03, 0.22, 4), gold, { at: [side * 0.12, -0.36, 0.06] }),
      ]),
    ],
    [...bothSides((side) => [part(box(0.07, 0.07, 0.07), '#dfe6ff', { at: [side * 0.17, 0.35, 0.43], glow: 1.4 })])],
  )

const ravensCoin = () => {
  const bird = raven()
  bird.position.set(0.05, 0.62, 0.05)
  bird.rotation.y = -0.6
  bird.scale.setScalar(0.85)
  return assemble(
    [
      part(tube(0.72, 0.72, 0.16, 14), '#c6cbe0', { at: [0, -0.34, 0], turn: [Math.PI / 2, 0, 0] }),
      ring(0.72, 0.08, gold, [0, -0.34, 0]),
      part(ball(0.2), '#5a5478', { at: [-0.05, -0.36, 0.09], stretch: [1.3, 1, 0.4] }),
      part(cone(0.09, 0.3, 4), '#5a5478', { at: [0.28, -0.3, 0.09], turn: [0, 0, -Math.PI / 2] }),
      part(cone(0.16, 0.44, 3), '#5a5478', { at: [-0.32, -0.3, 0.09], turn: [0, 0, 0.9], stretch: [1, 1, 0.3] }),
    ],
    [ring(0.54, 0.025, '#e8ecff', [0, -0.34, 0.09], [0, 0, 0], 0.9)],
    bird,
  )
}

const familiar = ({ anatomy }: Wearing): Piece[] => {
  const bird = placed(raven(), -0.66, 2.08, -0.05, 0.8)
  bird.rotation.y = -0.35
  bird.userData.isRaven = true
  return [{ object: bird, parent: anatomy.body }]
}

export const look: RelicLook = { model: ravensCoin, worn: familiar }
