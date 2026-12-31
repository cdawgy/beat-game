import { Group } from 'three'
import { ball, cone, part, tube } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble, floating, spinning } from '../../scene/items/model'
import { gold, ring, steel, whiteGold, wood } from '../../scene/items/pieces'

const hourglass = () =>
  assemble(
    [
      ...[-1, 1].flatMap((end) => [part(tube(0.78, 0.78, 0.14, 8), gold, { at: [0, end * 1.02, 0] }), part(tube(0.6, 0.6, 0.12, 8), wood, { at: [0, end * 0.9, 0] })]),
      ...[0, 1, 2, 3].flatMap((post) => {
        const angle = Math.PI / 4 + (post * Math.PI) / 2
        const [x, z] = [Math.sin(angle) * 0.68, Math.cos(angle) * 0.68]
        return [part(tube(0.055, 0.055, 1.9, 5), whiteGold, { at: [x, 0, z] }), part(ball(0.1), gold, { at: [x, 0, z] })]
      }),
      part(tube(0.5, 0.42, 0.34, 8), '#bfe4f2', { at: [0, 0.68, 0] }),
      part(tube(0.24, 0.48, 0.3, 8), '#bfe4f2', { at: [0, -0.3, 0] }),
      part(tube(0.1, 0.24, 0.16, 8), '#dff4fb', { at: [0, -0.08, 0] }),
      part(tube(0.13, 0.13, 0.06, 8), gold, { at: [0, 0.02, 0] }),
      part(ball(0.09), steel, { at: [0, 1.14, 0] }),
    ],
    [
      part(tube(0.42, 0.1, 0.48, 8), '#ffb836', { at: [0, 0.27, 0] }),
      part(tube(0.5, 0.52, 0.4, 8), '#ffb836', { at: [0, -0.64, 0] }),
      part(tube(0.44, 0.44, 0.04, 8), '#ffe9a0', { at: [0, 0.52, 0], glow: 1.2 }),
      part(cone(0.1, 0.12, 4), '#ffe9a0', { at: [0, -0.4, 0.46], glow: 1.2 }),
    ],
  )

const floatingHourglass = ({ anatomy, mastery }: Wearing): Piece[] => {
  const glass = hourglass()
  if (mastery > 0.4) glass.add(assemble([], [ring(1.25, 0.045, '#ffe0a0', [0, 0, 0], [Math.PI / 2, 0, 0], 1.15), ...[0, 1, 2, 3].map((hour) => part(cone(0.1, 0.24, 4), '#fff3c4', { at: [Math.sin(hour * Math.PI * 0.5) * 1.25, 0, Math.cos(hour * Math.PI * 0.5) * 1.25], glow: 1.25 }))]))
  glass.scale.setScalar(0.34 + mastery * 0.12)
  const tilted = new Group().add(spinning(glass, 0.1))
  tilted.rotation.z = -0.2
  tilted.position.set(1.18, 1.62, -0.72)
  return [{ object: floating(tilted, 0.1), parent: anatomy.body }]
}

export const look: RelicLook = { model: hourglass, worn: floatingHourglass }
