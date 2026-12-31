import { ball, bothSides, box, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import { assemble } from '../../scene/items/model'
import { gem, gold, orbit, shard, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { plate, type Outline } from '../../scene/items/shapes'

type Shade = { cloth: string; fold: string; eye: string; blade: string; trim: string }

export const nightShade: Shade = { cloth: '#4b34a8', fold: '#6d50dc', eye: '#e4d6ff', blade: '#d9ceff', trim: '#8f78ff' }
export const royalShade: Shade = { cloth: '#4a32b4', fold: '#7a5cff', eye: '#fff3b0', blade: '#ffd257', trim: gold }

const daggerOutline: Outline = [[-0.09, 0], [0.09, 0], [0.13, 0.32], [0.02, 0.82], [-0.08, 0.36]]

const dagger = (side: number, at: Triple, lean: number, { blade, trim }: Shade) => [
  part(plate(daggerOutline, 0.08, 0.02), blade, { at, turn: [0, side > 0 ? 0 : Math.PI, -side * lean] }),
  part(box(0.3, 0.07, 0.12), trim, { at, turn: [0, 0, -side * lean] }),
]

export const hoodedShade = (shade: Shade, isArmed: boolean) =>
  assemble(
    [
      part(cone(0.62, 1.35, 7), shade.cloth, { at: [0, -0.52, 0], stretch: [1, 1, 0.7] }),
      ...[-0.42, -0.16, 0.12, 0.4].map((x, index) => part(cone(0.17, 0.5, 4), index % 2 ? shade.cloth : shade.fold, { at: [x, -1.3, 0.08], turn: [Math.PI, 0, 0], stretch: [1, 1, 0.6] })),
      part(ball(0.34), shade.fold, { at: [0, 0.02, 0], stretch: [1.35, 0.65, 0.9] }),
      part(ball(0.37), shade.cloth, { at: [0, 0.36, -0.03] }),
      part(cone(0.3, 0.6, 6), shade.cloth, { at: [0, 0.66, -0.16], turn: [-0.5, 0, 0] }),
      part(ball(0.27), '#120c26', { at: [0, 0.32, 0.15] }),
      ...(isArmed
        ? bothSides((side) => [
            part(tube(0.09, 0.15, 0.62), shade.fold, { at: [side * 0.52, -0.18, 0.1], turn: [0, 0, side * 0.95] }),
            part(ball(0.12), '#120c26', { at: [side * 0.8, -0.36, 0.12] }),
            ...dagger(side, [side * 0.84, -0.3, 0.14], 0.45, shade),
          ])
        : []),
    ],
    bothSides((side) => [part(box(0.13, 0.065, 0.06), shade.eye, { at: [side * 0.11, 0.33, 0.39], turn: [0, 0, side * 0.35], glow: 1.5 })]),
  )

export const shadowTwin = () =>
  assemble([], [], positioned(hoodedShade(nightShade, true), [-0.12, -0.05, 0.2], 1), positioned(hoodedShade({ ...nightShade, cloth: '#8a76e6', fold: '#a896ff', eye: '#ffffff' }, false), [0.42, 0.42, -0.45], 0.86))

export const crown = (radius: number) => [
  part(tube(radius, radius * 0.9, radius * 0.4, 7), gold),
  ...Array.from({ length: 7 }, (_, index) => part(cone(radius * 0.24, radius * 0.95, 4), gold, { at: [Math.sin(index * 0.898) * radius * 0.95, radius * 0.55, Math.cos(index * 0.898) * radius * 0.95] })),
]

export const nightCourt = () => {
  const monarch = positioned(hoodedShade(royalShade, true), [0, 0.12, 0.25], 1.12)
  const regalia = assemble(crown(0.31), [part(gem(0.09), '#b7a0ff', { at: [0, 0.06, 0.33], glow: 1.4 })])
  monarch.add(positioned(regalia, [0, 0.68, -0.02], 1, [-0.12, 0, 0]))
  const courtiers = [-1, 1].map((side) => {
    const courtier = positioned(hoodedShade({ ...royalShade, cloth: '#33246f', fold: '#5a45b8' }, false), [side * 0.82, 0.02, -0.4], 0.86)
    const band = assemble([part(tube(0.36, 0.34, 0.1, 7), whiteGold, { at: [0, 0.52, -0.05], turn: [-0.2, 0, 0] })])
    courtier.add(band)
    return courtier
  })
  return assemble([], [], monarch, ...courtiers, orbit(4, 1.3, () => [shard(0.12, '#ffd257')], 0.12, 0.3))
}
