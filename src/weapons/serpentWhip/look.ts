import { cone, part, type Triple } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, spinning } from '../../scene/items/model'
import { positioned } from '../../scene/items/positioned'
import { circlePath } from '../../scene/items/shapes'
import { createSerpentWhip } from './effect'
import { goldenScales, serpentBody, serpentHead, serpentWhip, venomScales, worldSerpent } from './model'

const serpentAroundTheNeck = ({ anatomy, isEvolved, mastery }: Wearing): Piece[] => {
  const scales = isEvolved ? goldenScales : venomScales
  const thickness = 0.13 + mastery * 0.03
  const path: Triple[] = [[-0.3, 0.95, 0.5], [-0.42, 1.3, 0.5], [-0.62, 1.68, 0.15], [-0.45, 1.8, -0.4], [0.1, 1.82, -0.6], [0.6, 1.78, -0.32], [0.74, 1.78, 0.12], [0.76, 2, 0.36], [0.74, 2.24, 0.38]]
  const head = positioned(serpentHead(scales), [0.73, 2.3, 0.46], 0.95, [0.3, 0.1, 0])
  return [{ object: assemble(serpentBody(path, [0.02, thickness * 0.8, thickness, thickness, thickness * 1.05, thickness, thickness, thickness * 0.95], scales, 28), [], head), parent: anatomy.body }]
}

const serpentAroundTheFeet = ({ aura }: Anatomy): Piece[] => {
  const radius = 1.62
  const headAngle = 5.75
  const flat = (parts: ReturnType<typeof serpentBody>) => parts.map((each) => each.rotateX(-Math.PI / 2))
  const coil = serpentBody(circlePath(radius, 0.05, headAngle, 17), [0.02, 0.13, 0.17, 0.19, 0.2, 0.18, 0.16], goldenScales, 44)
  const fins = Array.from({ length: 12 }, (_, index) => {
    const angle = 0.9 + index * 0.4
    return part(cone(0.08, 0.28, 4), goldenScales.crest, { at: [Math.cos(angle) * radius, 0.28, -Math.sin(angle) * radius] })
  })
  const head = positioned(serpentHead(goldenScales), [Math.cos(headAngle + 0.08) * radius, 0.1, -Math.sin(headAngle + 0.08) * radius], 1.25, [0, headAngle + 0.12 + Math.PI, 0])
  return [{ object: positioned(spinning(assemble([...flat(coil), ...fins], [], head), 0.07), [0, 0.32, 0]), parent: aura }]
}

export const look: WeaponLook = { model: serpentWhip, divineModel: worldSerpent, worn: serpentAroundTheNeck, ascended: serpentAroundTheFeet, effect: createSerpentWhip }
