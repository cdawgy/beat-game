import { bothSides, box, cone, membrane, part, tube } from '../../scene/creatures/parts'
import { assemble } from '../../scene/items/model'
import { gem, gold, leather, steel, whiteGold, wingPair, wood } from '../../scene/items/pieces'

const bowLimbs = (colour: string) =>
  bothSides((side) => [
    part(tube(0.065, 0.1, 0.62), colour, { at: [0.17, side * 0.36, 0], turn: [0, 0, side * 0.42] }),
    part(tube(0.035, 0.065, 0.55), colour, { at: [-0.06, side * 0.86, 0], turn: [side > 0 ? 0 : Math.PI, 0, side * 0.42] }),
    part(cone(0.07, 0.26, 4), gold, { at: [-0.2, side * 1.14, 0], turn: [0, 0, side > 0 ? -0.55 : Math.PI + 0.55] }),
    part(membrane([[0.08, side * 0.6, 0], [0.46, side * 0.82, 0], [0.12, side * 0.82, 0], [-0.02, side * 0.92, 0]]), '#5fce8a'),
  ])

export const elvenBow = () =>
  assemble(
    [
      ...bowLimbs('#c79a62'),
      part(tube(0.12, 0.12, 0.36), leather, { at: [0.3, 0, 0] }),
      part(tube(0.028, 0.028, 1.5, 4), wood, { at: [0.05, 0, 0.02], turn: [0, 0, -Math.PI / 2] }),
      part(cone(0.1, 0.28, 4), steel, { at: [0.92, 0, 0.02], turn: [0, 0, -Math.PI / 2] }),
      ...bothSides((side) => [part(box(0.26, 0.09, 0.03), '#7dffb0', { at: [-0.6, side * 0.06, 0.02], turn: [0, 0, -side * 0.4] })]),
    ],
    [part(box(0.022, 2.18, 0.022), '#d8ffe8', { at: [-0.24, 0, 0] }), part(gem(0.1), '#7dffb0', { at: [0.32, 0, 0.14], glow: 1.3 })],
  )

export const arrowstorm = () => {
  const wings = wingPair('#e8fff0', '#7dffb0', 1.15)
  wings.position.set(0.22, 0, -0.14)
  const arrows = [-0.34, 0, 0.34].flatMap((y) => [
    part(box(1.35, 0.045, 0.045), '#d8ffe8', { at: [0.28, y, 0.08] }),
    part(cone(0.11, 0.3, 4), gold, { at: [1.06, y, 0.08], turn: [0, 0, -Math.PI / 2], glow: 1.2 }),
  ])
  return assemble(
    [
      ...bothSides((side) => [
        part(tube(0.07, 0.12, 0.7), whiteGold, { at: [0.2, side * 0.4, 0], turn: [0, 0, side * 0.45] }),
        part(tube(0.04, 0.07, 0.65), gold, { at: [-0.08, side * 0.98, 0], turn: [side > 0 ? 0 : Math.PI, 0, side * 0.45] }),
      ]),
      part(tube(0.14, 0.14, 0.4), gold, { at: [0.35, 0, 0] }),
    ],
    [part(box(0.03, 2.5, 0.03), '#b8ffd6', { at: [-0.26, 0, 0] }), ...arrows, ...bothSides((side) => [part(gem(0.13), '#7dffb0', { at: [-0.26, side * 1.3, 0], stretch: [1, 1.6, 1], glow: 1.3 })])],
    wings,
  )
}
