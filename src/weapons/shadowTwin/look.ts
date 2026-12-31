import { Group } from 'three'
import { ball, bothSides, membrane, part } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, floating } from '../../scene/items/model'
import { gem, gold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { limb, plate, starOutline, type Outline } from '../../scene/items/shapes'
import { createShadowTwin } from './effect'
import { crown, hoodedShade, nightCourt, nightShade, royalShade, shadowTwin } from './model'

const shadowBehind = ({ anatomy, isEvolved }: Wearing): Piece[] => {
  const sides = isEvolved ? [-1, 1] : [-1]
  return sides.map((side) => {
    const shade = hoodedShade(isEvolved ? royalShade : nightShade, false)
    if (isEvolved) shade.add(positioned(assemble(crown(0.28)), [0, 0.68, -0.04], 1, [-0.12, 0, 0]))
    const haunt = positioned(new Group(), [side * (isEvolved ? 1.3 : 0.92), 1.55, -1.1])
    haunt.add(positioned(shade, [0, 0, 0], isEvolved ? 0.78 : 0.9, [0, -side * 0.2, 0]))
    return { object: floating(haunt, 0.1, side), parent: anatomy.body }
  })
}

const nightOutline: Outline = [[-0.42, 0], [-0.62, 0.02], [-0.98, -0.95], [-1.42, -1.62], [-1.08, -1.5], [-0.86, -1.92], [-0.56, -1.58], [-0.28, -2.02], [0, -1.66], [0.28, -2.02], [0.56, -1.58], [0.86, -1.92], [1.08, -1.5], [1.42, -1.62], [0.98, -0.95], [0.62, 0.02], [0.42, 0]]
const nightStars: [number, number, number][] = [[-0.5, -0.5, 0.09], [0.36, -0.36, 0.07], [0.68, -0.95, 0.1], [-0.82, -1.18, 0.08], [0.02, -0.92, 0.12], [-0.3, -1.42, 0.07], [0.42, -1.4, 0.08], [1.02, -1.36, 0.06]]

const robeOfNight = ({ body }: Anatomy): Piece[] => {
  const robe = assemble([part(plate(nightOutline, 0.06), '#3d2a96')], nightStars.flatMap(([x, y, size]) => [-1, 1].map((face) => part(plate(starOutline(4, size, size * 0.35), 0.02), '#ffe9a8', { at: [x, y, face * 0.045] }))))
  const collar = assemble(
    bothSides((side) => [
      part(membrane([[side * 0.3, 1.5, -0.42], [side * 0.62, 1.5, -0.1], [side * 1.02, 2.3, -0.42], [side * 0.72, 2.12, -0.62], [side * 0.5, 2.62, -0.92], [side * 0.1, 1.75, -0.62]]), '#5a3fd0'),
      part(limb([[side * 0.62, 1.5, -0.1], [side * 0.8, 1.9, -0.24], [side * 1.02, 2.32, -0.42]], [0.05, 0.05, 0.02], 4, 4), gold),
      part(limb([[side * 0.72, 2.12, -0.62], [side * 0.5, 2.64, -0.92]], [0.03, 0.02], 4, 1), gold),
      part(ball(0.13), gold, { at: [side * 0.56, 1.56, 0.06] }),
    ]),
    [part(gem(0.12), '#b7a0ff', { at: [0, 1.52, 0.46], glow: 1.3 })],
  )
  return [{ object: positioned(robe, [0, 1.95, -0.72], 1, [0.42, 0, 0]), parent: body }, { object: collar, parent: body }]
}

export const look: WeaponLook = { model: shadowTwin, divineModel: nightCourt, worn: shadowBehind, ascended: robeOfNight, effect: createShadowTwin }
