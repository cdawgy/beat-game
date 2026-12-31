import { box, part, tube } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { axe, gem, gold, orbit, shard, steel, whiteGold } from '../../scene/items/pieces'
import { placed } from '../../scene/items/positioned'
import { ravenstorm, spiritAxes } from './model'

const hipAxes = ({ anatomy, isEvolved }: Wearing): Piece[] =>
  [-1, 1].map((side) => {
    const model = assemble(axe(isEvolved ? '#fff1c2' : steel, isEvolved ? gold : '#8ff4ff', 1.5), isEvolved ? [part(gem(0.13), '#8ff4ff', { at: [0.32, 0.56, 0.12], glow: 1.3 })] : [])
    placed(model, side * 0.62, 0.78, 0.08, isEvolved ? 0.72 : 0.6)
    model.rotation.set(0, side > 0 ? 0 : Math.PI, Math.PI + 0.45)
    return { object: model, parent: anatomy.body }
  })

const orbitingBlades = ({ aura }: Anatomy): Piece[] => {
  const blade = () => [
    shard(0.24, gold, 1.15),
    part(box(0.26, 0.06, 0.1), whiteGold, { at: [0, -0.3, 0] }),
    part(tube(0.035, 0.035, 0.2, 4), '#8ff4ff', { at: [0, -0.42, 0] }),
  ]
  return [{ object: orbit(5, 2.1, blade, 0.28, 1.35), parent: aura }]
}

export const look: WeaponLook = { model: spiritAxes, divineModel: ravenstorm, worn: hipAxes, ascended: orbitingBlades, effect: 'shared' }
