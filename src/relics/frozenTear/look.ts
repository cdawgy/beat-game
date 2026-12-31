import { bothSides, box, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { gem, shard } from '../../scene/items/pieces'
import { strut } from '../../scene/items/relicShapes'

const teardrop = (radius: number, colour: string, glow = 1): ReturnType<typeof part>[] => [
  part(tube(radius * 0.72, radius, radius * 0.62, 7), colour, { at: [0, radius * 0.2, 0], glow }),
  part(tube(radius * 0.3, radius * 0.72, radius * 0.56, 7), colour, { at: [0, radius * 0.79, 0], glow }),
  part(cone(radius * 0.3, radius * 0.9, 7), colour, { at: [0, radius * 1.52, 0], glow }),
  part(tube(radius, radius * 0.42, radius * 0.66, 7), colour, { at: [0, -radius * 0.44, 0], glow }),
]

const frozenTear = () => {
  const spikes = Array.from({ length: 7 }, (_, index) => {
    const angle = (index / 7) * Math.PI * 2
    const length = 0.44 + (index % 2) * 0.24
    const reach = 0.7
    return strut([Math.sin(angle) * 0.3, -0.92, Math.cos(angle) * 0.3], [Math.sin(angle) * (reach + length * 0.5), -0.92 + length * 0.8, Math.cos(angle) * (reach + length * 0.5)], 0.17, 0.01, index % 2 ? '#dff8ff' : '#7fc4ee', 4)
  })
  const snowflake = [0, 1, 2].flatMap((arm) => [part(box(0.07, 0.8, 0.05), '#ffffff', { at: [0, -0.02, 0.8], turn: [0, 0, (arm * Math.PI) / 3], glow: 1.2 })])
  const tips = Array.from({ length: 6 }, (_, arm) => {
    const angle = (arm / 6) * Math.PI * 2
    return part(gem(0.08), '#ffffff', { at: [Math.sin(angle) * 0.4, -0.02 + Math.cos(angle) * 0.4, 0.8], glow: 1.2 })
  })
  return assemble([...teardrop(0.82, '#6fc6f2'), ...spikes], [...snowflake, ...tips, ...[[0.66, 0.92], [-0.7, 0.7]].map(([x, y]) => shard(0.12, '#dff8ff', 1.2).translate(x, y, 0))])
}

const frostedArms = ({ anatomy, mastery }: Wearing): Piece[] => {
  const count = 3 + Math.round(mastery * 4)
  const crystals = bothSides((side) =>
    Array.from({ length: count }, (_, index) => {
      const share = index / (count - 1)
      const length = (0.3 + mastery * 0.34) * (1 - Math.abs(share - 0.4) * 0.6)
      const root: Triple = [side * 0.58, 0.84 + share * 0.42, 0.16 - share * 0.1]
      const spread = (index % 3) * 0.5 - 0.6
      return strut(root, [root[0] + side * length * 0.85, root[1] + length * 0.5, root[2] + spread * length], 0.11 + mastery * 0.03, 0.01, ['#7fc4ee', '#dff8ff', '#a8ecff'][index % 3], 4)
    }),
  )
  const tears = bothSides((side) => teardrop(0.12 + mastery * 0.06, '#a8f0ff', 1.15).map((shape) => shape.translate(side * 0.66, 0.98, 0.36)))
  const cheek = assemble([], teardrop(0.055 + mastery * 0.02, '#a8f0ff', 1.3).map((shape) => shape.translate(0.17, -0.12, 0.42)))
  return [{ object: assemble(crystals, tears), parent: anatomy.body }, { object: cheek, parent: anatomy.head }]
}

export const look: RelicLook = { model: frozenTear, worn: frostedArms }
