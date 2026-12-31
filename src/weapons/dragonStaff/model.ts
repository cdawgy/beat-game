import { bothSides, box, cone, membrane, part, tube } from '../../scene/creatures/parts'
import { assemble } from '../../scene/items/model'
import { flame, gem, gold, orbit, whiteGold } from '../../scene/items/pieces'

const dragonHead = (skin: string, horn: string) => [
  part(box(0.36, 0.32, 0.4), skin, { at: [0, 0.68, 0] }),
  part(box(0.26, 0.16, 0.42), skin, { at: [0, 0.72, 0.36], turn: [0.12, 0, 0] }),
  part(box(0.22, 0.09, 0.38), skin, { at: [0, 0.48, 0.3], turn: [0.45, 0, 0] }),
  ...bothSides((side) => [
    part(cone(0.09, 0.56, 4), horn, { at: [side * 0.17, 0.95, -0.24], turn: [-0.85, 0, -side * 0.35] }),
    part(cone(0.035, 0.13, 3), '#fff4d6', { at: [side * 0.09, 0.6, 0.53], turn: [Math.PI, 0, 0] }),
    part(membrane([[side * 0.16, 0.66, -0.1], [side * 0.55, 0.92, -0.2], [side * 0.46, 0.66, -0.2], [side * 0.5, 0.46, -0.18]]), horn),
  ]),
]

const dragonEyes = () => bothSides((side) => [part(box(0.07, 0.07, 0.14), '#ffe866', { at: [side * 0.19, 0.76, 0.14], glow: 1.4 })])

const threeQuarterHead = () => {
  const head = assemble(
    dragonHead('#d8412a', '#ffcf7a'),
    [...dragonEyes(), part(gem(0.14), '#ff8a2a', { at: [0, 0.6, 0.55], glow: 1.3 }), part(cone(0.1, 0.42, 4), '#ffb02e', { at: [0, 0.6, 0.82], turn: [Math.PI / 2, 0, 0] })],
  )
  head.rotation.y = 1.05
  head.scale.setScalar(1.35)
  head.position.y = -0.2
  return head
}

export const dragonStaff = () =>
  assemble(
    [
      part(tube(0.07, 0.09, 1.55), '#5c2f26', { at: [0, -0.3, 0] }),
      part(cone(0.11, 0.26, 5), gold, { at: [0, -1.15, 0], turn: [Math.PI, 0, 0] }),
      ...[-0.5, 0.05, 0.4].map((y) => part(tube(0.12, 0.12, 0.09), gold, { at: [0, y, 0] })),
    ],
    [],
    threeQuarterHead(),
  )

export const wyrmfire = () => {
  const embers = orbit(4, 0.72, () => flame(0.34, [0, -0.15, 0]), 0.3, 0.62)
  const wings = assemble(
    [],
    bothSides((side) => [
      part(membrane([[side * 0.1, 0.35, 0], [side * 0.62, 1.05, 0], [side * 1.15, 0.72, 0], [side * 0.82, 0.55, 0], [side * 0.96, 0.18, 0], [side * 0.55, 0.3, 0], [side * 0.45, -0.08, 0]]), '#ff5a1f'),
      part(tube(0.025, 0.045, 0.9, 4), gold, { at: [side * 0.36, 0.7, 0.01], turn: [0, 0, -side * 0.64] }),
      part(tube(0.02, 0.035, 0.6, 4), gold, { at: [side * 0.88, 0.89, 0.01], turn: [0, 0, side * 1.02] }),
    ]),
  )
  wings.position.z = -0.12
  const head = assemble([...dragonHead(whiteGold, gold)], dragonEyes())
  head.scale.setScalar(1.4)
  head.rotation.y = 0.75
  head.position.y = -0.18
  return assemble(
    [
      part(tube(0.08, 0.1, 1.6), whiteGold, { at: [0, -0.35, 0] }),
      ...[-0.7, -0.2, 0.25].map((y) => part(tube(0.14, 0.14, 0.1), gold, { at: [0, y, 0] })),
    ],
    [part(gem(0.18), '#ff8a2a', { at: [0, -1.22, 0], stretch: [1, 1.6, 1], glow: 1.3 }), ...flame(0.6, [0.55, 0.52, 0.6], 0), ...flame(0.4, [0, 1, -0.05])],
    head,
    wings,
    embers,
  )
}
