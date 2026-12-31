import { box, part, type Triple } from '../../scene/creatures/parts'
import type { Anatomy } from '../../scene/hero/anatomy'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { WeaponLook } from '../../scene/items/itemLooks'
import { assemble, spinning } from '../../scene/items/model'
import { gold, leather, ring, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { limb } from '../../scene/items/shapes'
import { createRuneMines } from './effect'
import { leyLines, runeMines, runeTile } from './model'

const runesAcrossTheChest = ({ anatomy, isEvolved }: Wearing): Piece[] => {
  const look = isEvolved ? { stone: whiteGold, rim: gold, claw: gold, light: '#ff8a2a' } : undefined
  const strap: Triple[] = [[0.42, 1.6, 0.02], [0.24, 1.44, 0.42], [-0.08, 1.2, 0.54], [-0.42, 0.98, 0.42], [-0.56, 0.9, 0], [-0.4, 1.05, -0.56], [0.05, 1.32, -0.66], [0.4, 1.56, -0.42], [0.42, 1.6, 0.02]]
  const tiles = [
    positioned(runeTile(look), [0.3, 1.5, 0.48], 0.25, [-0.25, 0.35, 0.2]),
    positioned(runeTile(look), [-0.04, 1.22, 0.62], 0.27, [-0.15, 0, 0.1]),
    positioned(runeTile(look), [-0.42, 0.98, 0.5], 0.25, [-0.1, -0.5, 0]),
    positioned(runeTile(look), [0, 1.3, -0.78], 0.34, [0.1, Math.PI, 0]),
  ]
  return [{ object: assemble([part(limb(strap, [0.07, 0.07], 4, 24), isEvolved ? gold : leather)], [], ...tiles), parent: anatomy.body }]
}

const circleOfRunes = ({ aura }: Anatomy): Piece[] => {
  const radius = 1.55
  const points = Array.from({ length: 6 }, (_, index): Triple => [Math.sin((index / 6) * Math.PI * 2) * radius, 0, Math.cos((index / 6) * Math.PI * 2) * radius])
  const chords = points.map((from, index) => {
    const to = points[(index + 2) % 6]
    const [across, along] = [to[0] - from[0], to[2] - from[2]]
    return part(box(0.06, 0.03, Math.hypot(across, along)), '#ff9d3c', { at: [(from[0] + to[0]) / 2, 0, (from[2] + to[2]) / 2], turn: [0, Math.atan2(across, along), 0], glow: 1.05 })
  })
  const stones = points.map((point, index) => positioned(runeTile({ stone: whiteGold, rim: gold, claw: gold, light: '#ff8a2a' }), [point[0], 0.08, point[2]], 0.3, [-Math.PI / 2 + 0.5, 0, (index / 6) * Math.PI * 2]))
  const circle = assemble([], [...chords, ring(radius, 0.035, gold, [0, 0, 0], [Math.PI / 2, 0, 0], 1), ring(radius * 0.8, 0.02, '#ff9d3c', [0, 0, 0], [Math.PI / 2, 0, 0], 1)], ...stones)
  return [{ object: positioned(spinning(circle, 0.05), [0, 0.34, 0]), parent: aura }]
}

export const look: WeaponLook = { model: runeMines, divineModel: leyLines, worn: runesAcrossTheChest, ascended: circleOfRunes, effect: createRuneMines }
