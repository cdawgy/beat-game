import { arc, bothSides, boulder, part } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gem, orbit } from '../../scene/items/pieces'
import { slab, type Point } from '../../scene/items/relicShapes'

const stoneOutline: Point[] = [[-0.42, -0.86], [0.46, -0.86], [0.56, -0.2], [0.42, 0.6], [0.08, 0.94], [-0.34, 0.74], [-0.54, 0.1]]
const diamond = (size: number): Point[] => [[0, size * 1.3], [size, 0], [0, -size * 1.3], [-size, 0]]

const echoWave = (radius: number, thickness: number, colour: string, side: number) => part(arc(radius, thickness, Math.PI * 0.56, 7), colour, { turn: [0, 0, -Math.PI * 0.28 + (side < 0 ? Math.PI : 0)] })

const echoStone = () =>
  assemble(
    [part(slab(stoneOutline, 0.36, 0.1), '#8f8aa8'), part(boulder(0.24), '#6f6a88', { at: [-0.44, -0.86, 0.16] }), part(boulder(0.2), '#79749a', { at: [0.46, -0.88, 0.12] })],
    [
      part(slab(diamond(0.32), 0.08, 0, [diamond(0.19)]), '#efe6ff', { at: [0, 0.02, 0.3], glow: 1.2 }),
      part(gem(0.09), '#d6c6ff', { at: [0, 0.02, 0.32], glow: 1.4 }),
      ...bothSides((side) => [echoWave(0.82, 0.075, '#e2d8ff', side), echoWave(1.08, 0.06, '#b8a0ff', side), echoWave(1.32, 0.045, '#7d63c8', side)]),
    ],
  )

const circlingStones = ({ anatomy, mastery }: Wearing): Piece[] => {
  const size = 1 + mastery * 0.25
  const stone = () => [
    part(boulder(0.2), '#77718f', { stretch: [0.95, 1.4, 0.7] }),
    part(gem(0.1), '#efe6ff', { at: [0, 0, 0.13], stretch: [1, 1.4, 0.5], glow: 1.3 }),
    ...bothSides((side) => [echoWave(0.32, 0.03, '#d6c6ff', side), ...(mastery > 0.2 ? [echoWave(0.44, 0.025, '#9d82e8', side)] : [])]),
  ].map((shape) => shape.scale(size, size, size))
  return [{ object: orbit(2 + Math.round(mastery * 2), 1.2, stone, 0.12, 0.72), parent: anatomy.aura }]
}

export const look: RelicLook = { model: echoStone, worn: circlingStones }
