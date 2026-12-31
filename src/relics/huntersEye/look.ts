import { Group } from 'three'
import { box, cone, part } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble, floating, spinning } from '../../scene/items/model'
import { gem, gold, ring } from '../../scene/items/pieces'
import { almond, roundOutline, slab, type Point } from '../../scene/items/relicShapes'

const watchingEye = (lashes: number) => {
  const fan = Array.from({ length: lashes }, (_, index) => {
    const lean = lashes > 1 ? 0.95 - (index / (lashes - 1)) * 1.9 : 0
    return part(cone(0.1, 0.5 - Math.abs(lean) * 0.14, 4), gold, { at: [-Math.sin(lean) * 0.96, Math.cos(lean) * 0.9 - 0.06, 0], turn: [0, 0, lean] })
  })
  return assemble(
    [part(slab(almond(1.15, 0.72, 8), 0.24, 0.05, [almond(0.88, 0.5, 8)]), gold), ...fan],
    [part(slab(roundOutline(0.42, 9), 0.2, 0.04, [almond(0.3, 0.09, 4).map(([x, y]): Point => [y, x])]), '#ffb322', { glow: 1.15 }), part(slab(roundOutline(0.46, 9), 0.1, 0, [roundOutline(0.38, 9)]), '#ff7a1f')],
  )
}

const huntersEye = () => assemble([part(cone(0.13, 0.5, 4), gold, { at: [0, -0.94, 0], turn: [Math.PI, 0, 0] })], [part(gem(0.12), '#ffcf5c', { at: [0, -0.7, 0.1], glow: 1.4 })], watchingEye(5))

const shoulderEye = ({ anatomy, mastery }: Wearing): Piece[] => {
  const eye = watchingEye(3 + Math.round(mastery * 2) * 2)
  if (mastery > 0.4) eye.add(spinning(assemble([], [ring(1.36, 0.045, '#ffcf5c'), ...[0, 1, 2, 3].map((tick) => part(box(0.1, 0.4, 0.1), '#fff0a0', { at: [Math.sin(tick * Math.PI * 0.5) * 1.36, Math.cos(tick * Math.PI * 0.5) * 1.36, 0], turn: [0, 0, -tick * Math.PI * 0.5], glow: 1.2 }))]), 0.12, 'z'))
  eye.scale.setScalar(0.32 + mastery * 0.07)
  eye.rotation.x = -0.8
  const holder = new Group().add(eye)
  holder.position.set(0.95, 3.15, 0)
  return [{ object: floating(holder, 0.08), parent: anatomy.aura }]
}

export const look: RelicLook = { model: huntersEye, worn: shoulderEye }
