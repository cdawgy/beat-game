import { box, cone, part, tube } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { feathers, glyph, gold, leather } from '../../scene/items/pieces'
import { placed } from '../../scene/items/positioned'

const quiver = () =>
  assemble(
    [
      part(tube(0.34, 0.24, 1.35, 7), leather, { at: [0, -0.28, 0] }),
      part(tube(0.37, 0.37, 0.14, 7), gold, { at: [0, 0.4, 0] }),
      part(tube(0.28, 0.28, 0.12, 7), gold, { at: [0, -0.9, 0] }),
      ...[-0.16, 0.02, 0.18].flatMap((x, index) => {
        const top = 0.86 + (index % 2) * 0.16
        return [
          part(tube(0.025, 0.025, 0.7, 4), '#d9b27a', { at: [x, top - 0.28, (index - 1) * 0.08] }),
          part(box(0.18, 0.3, 0.03), '#7cc8ff', { at: [x, top, (index - 1) * 0.08], turn: [0, 0.5, 0] }),
          part(box(0.03, 0.3, 0.18), '#eaf6ff', { at: [x, top, (index - 1) * 0.08], turn: [0, 0.5, 0] }),
        ]
      }),
    ],
    [...glyph(0.34, '#7cc8ff', [-0.04, -0.2, 0.32])],
  )

const windrunnerQuiver = () => {
  const wings = assemble([], feathers('#eaf6ff', '#7cc8ff', 0.8))
  wings.position.set(0, -0.3, -0.34)
  const holder = quiver()
  holder.rotation.z = -0.3
  return assemble([], [], holder, wings)
}

const windrunner = ({ anatomy }: Wearing): Piece[] => {
  const holder = placed(quiver(), -0.36, 1.55, -0.62, 0.68)
  holder.rotation.z = 0.45
  const ankles = anatomy.legs.map((leg, index) => {
    const side = index ? 1 : -1
    const wing = assemble(
      [],
      [0, 1, 2].map((feather) => part(cone(0.09, 0.55 - feather * 0.1, 3), feather === 1 ? '#7cc8ff' : '#eaf6ff', { at: [side * (0.26 - feather * 0.02), -0.4 - feather * 0.09, -0.22 - feather * 0.08], turn: [-1.15 - feather * 0.25, side * 0.35, 0], stretch: [0.4, 1, 1] })),
    )
    return { object: wing, parent: leg }
  })
  return [{ object: holder, parent: anatomy.body }, ...ankles]
}

export const look: RelicLook = { model: windrunnerQuiver, worn: windrunner }
