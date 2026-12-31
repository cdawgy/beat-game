import { Group } from 'three'
import { bothSides, part, tube } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, floating, spinning } from '../../scene/items/model'
import { gem, gold, rays, ring } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { plate, starOutline } from '../../scene/items/shapes'
import { createSunLance } from './effect'
import { armedLance, dawnbreaker, divineLance, sunLance } from './model'

const lanceAtTheLeft = ({ anatomy, isEvolved }: Wearing): Piece[] => {
  const holder = positioned(new Group(), [1.35, 1.25, -0.7])
  holder.add(positioned(isEvolved ? divineLance() : armedLance(), [0, 0, 0], isEvolved ? 0.78 : 0.72, [-0.15, -0.1, -0.16]))
  return [{ object: floating(holder, 0.12, 1), parent: anatomy.body }]
}

const spokesOfDawn = ({ body }: Anatomy): Piece[] => {
  const spokes = assemble([], [
    part(plate(starOutline(4, 2.1, 0.2), 0.05), '#ffb92e', { at: [0, 0, -0.03] }),
    part(plate(starOutline(4, 1.7, 0.12), 0.05), '#fff0b0', { at: [0, 0, 0.03] }),
    ring(0.62, 0.045, gold),
  ])
  const breastplate = assemble(
    [part(tube(0.24, 0.24, 0.1, 10), '#ffb01f', { at: [0, 1.36, 0.46], turn: [Math.PI / 2 - 0.12, 0, 0] })],
    [part(gem(0.13), '#fffbe0', { at: [0, 1.36, 0.54], stretch: [1, 1, 0.6] }), ...rays(8, 0.23, 0.18, '#ffc933', [0, 1.36, 0.47], 1)],
  )
  const bracers = assemble(bothSides((side) => [part(tube(0.15, 0.13, 0.26, 6), gold, { at: [side * 0.58, 1, 0.13], turn: [-0.25, 0, side * 0.15] })]))
  const holder = positioned(assemble([], [], spinning(spokes, 0.05, 'z')), [0, 1.65, -1.12], 1, [-0.35, 0, 0])
  return [holder, breastplate, bracers].map((object) => ({ object, parent: body }))
}

export const look: WeaponLook = { model: sunLance, divineModel: dawnbreaker, worn: lanceAtTheLeft, ascended: spokesOfDawn, effect: createSunLance }
