import { Group } from 'three'
import { part } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, spinning } from '../../scene/items/model'
import { gem, gold, rays, ring, steel } from '../../scene/items/pieces'
import { placed } from '../../scene/items/positioned'
import { hallowedGround, sacredWard } from './model'

const ward = ({ anatomy, isEvolved }: Wearing): Piece[] => {
  if (isEvolved) return []
  const disc = assemble([ring(0.66, 0.055, gold), ring(0.82, 0.03, steel)], [...[0, 1, 2, 3, 4, 5, 6, 7].map((ray) => part(gem(0.11), '#fff0a0', { at: [Math.sin(ray * 0.785) * 0.82, Math.cos(ray * 0.785) * 0.82, 0], stretch: [0.7, 1.4, 0.7], turn: [0, 0, -ray * 0.785] }))])
  const holder = placed(new Group(), 0, 2.45, -0.55)
  holder.add(spinning(disc, 0.06, 'z'))
  holder.rotation.x = -0.45
  return [{ object: holder, parent: anatomy.body }]
}

const radiantHalo = ({ head }: Anatomy): Piece[] => {
  const halo = assemble([], [ring(0.8, 0.055, '#ffd76a', [0, 0, 0], [0, 0, 0], 1), ...rays(12, 0.86, 0.48, '#f0ac2a', [0, 0, 0], 1)])
  const holder = assemble([], [], spinning(halo, -0.07, 'z'))
  holder.position.set(0, 0.85, -0.5)
  holder.rotation.x = -0.7
  return [{ object: holder, parent: head }]
}

export const look: WeaponLook = { model: sacredWard, divineModel: hallowedGround, worn: ward, ascended: radiantHalo, effect: 'shared' }
