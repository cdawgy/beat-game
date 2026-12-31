import { Group } from 'three'
import { part, tube, type Triple } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { flame, gem, gold } from '../../scene/items/pieces'
import { plume, slab, taperedPath, type Point } from '../../scene/items/relicShapes'

const phoenixPlume = (barbs: number) => {
  const spine = Array.from({ length: 7 }, (_, index): Triple => {
    const share = index / 6
    return [Math.sin(share * Math.PI * 1.15) * 0.42 - 0.1, -1.15 + share * 2, 0]
  })
  const colours = ['#c9241c', '#e63a1a', '#ff5a1f', '#ff7d22', '#ff9c2c', '#ffbc3a', '#ffd75a']
  const barb = (index: number, side: number) => {
    const share = 0.2 + (index / barbs) * 0.74
    const x = Math.sin(share * Math.PI * 1.15) * 0.42 - 0.1
    const size = 0.5 + Math.sin(share * Math.PI) * 0.42
    const outer: Point[] = [[-0.06, 0], [0.1, 0.02], [0.15, size * 0.5], [0.02, size * 0.82], [-0.16, size], [-0.12, size * 0.55]]
    return part(slab(outer.map(([across, along]): Point => [across * side, along]), 0.07), colours[Math.round((index / (barbs - 1)) * 6)], { at: [x, -1.15 + share * 2, side * 0.02], turn: [0, side * 0.2, -side * (1.02 - share * 0.35)] })
  }
  return assemble(
    [],
    [
      ...taperedPath(spine, 0.075, 0.035, '#ffe7a0', 4, 1.15),
      ...Array.from({ length: barbs }, (_, index) => [barb(index, 1), barb(index, -1)]).flat(),
      part(slab(plume(1.02, 0.74), 0.08), '#ff7d22', { at: [-0.2, 0.52, 0.02], turn: [0, 0, 0.28] }),
      part(slab(plume(0.74, 0.5), 0.14), '#ffd75a', { at: [-0.24, 0.62, 0.02], turn: [0, 0, 0.28], glow: 1.05 }),
      part(slab(plume(0.46, 0.3), 0.2), '#c9241c', { at: [-0.28, 0.72, 0.02], turn: [0, 0, 0.28] }),
      part(gem(0.09), '#fff6c9', { at: [-0.33, 0.92, 0.12], stretch: [0.8, 1.2, 0.6], glow: 1.4 }),
    ],
  )
}

const phoenixFeather = () =>
  assemble([part(tube(0.12, 0.12, 0.1, 6), gold, { at: [-0.06, -0.98, 0] })], [...flame(0.34, [0.62, 0.3, 0.05], -0.3), ...flame(0.28, [-0.72, -0.1, 0.05], 0.3), ...flame(0.24, [0.34, 1.02, 0], -0.2)], phoenixPlume(7))

const featherTail = ({ anatomy, mastery }: Wearing): Piece[] => {
  const count = 3 + Math.round(mastery * 2) * 2
  const size = 0.5 + mastery * 0.14
  const middle = (count - 1) / 2
  const plumes = Array.from({ length: count }, (_, index) => {
    const offset = index - middle
    const plume = phoenixPlume(5)
    plume.position.y = size * 1.15
    plume.scale.setScalar(size * (1 - Math.abs(offset) * 0.07))
    const holder = new Group().add(plume)
    holder.rotation.set(-1.62 + Math.abs(offset) * 0.04, offset * (0.42 - mastery * 0.08), 0, 'YXZ')
    holder.position.set(offset * 0.06, 0.95 - Math.abs(offset) * 0.03, -0.4)
    return holder
  })
  return [{ object: assemble([], [], ...plumes), parent: anatomy.body }]
}

export const look: RelicLook = { model: phoenixFeather, worn: featherTail }
