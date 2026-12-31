import { block, limb, mirror, orb, rock, spike } from '../../creatures/shapes'
import { bothSides, combine, part, tube } from '../../creatures/parts'

const stone = '#a9a3b8'
const stoneDark = '#6f6984'

type Costume = { cloth: string; trim: string; crest: 'plumes' | 'hat' | 'horns' | 'crown' | 'bun' }

export const costumes: Costume[] = [
  { cloth: '#2fc6a8', trim: '#ffe27a', crest: 'plumes' },
  { cloth: '#8a5cf0', trim: '#7df0d0', crest: 'hat' },
  { cloth: '#ffc53c', trim: '#3c6cd8', crest: 'horns' },
  { cloth: '#3c8cff', trim: '#f4f0ff', crest: 'crown' },
  { cloth: '#d85cc8', trim: '#b8ff5c', crest: 'bun' },
]

const crestOf = ({ crest, cloth, trim }: Costume) => {
  if (crest === 'plumes') return [-0.3, 0, 0.3].map((x) => spike([x * 0.5, 1.7, 0], [x * 1.6, 2.35, -0.1], 0.14, x ? trim : cloth, 1.2))
  if (crest === 'hat') return [part(tube(0.58, 0.58, 0.08, 8), trim, { at: [0, 1.76, 0] }), part(tube(0.18, 0.28, 0.36, 6), cloth, { at: [0, 1.95, 0] })]
  if (crest === 'horns') return bothSides((side) => [spike(mirror(side, [0.18, 1.68, 0]), mirror(side, [0.55, 2.15, 0]), 0.13, trim, 1.1)])
  if (crest === 'crown') return [block([0.6, 0.18, 0.6], trim, [0, 1.8, 0], [0, 0, 0], 1.2), spike([0, 1.85, 0], [0, 2.3, 0], 0.18, cloth, 1.2)]
  return [orb(0.2, trim, [0, 1.95, -0.1]), block([0.5, 0.12, 0.5], cloth, [0, 1.78, 0])]
}

const figure = (costume: Costume, isStone: boolean) => {
  const dressed = isStone ? { ...costume, cloth: stone, trim: stoneDark } : costume
  const { cloth, trim } = dressed
  return combine([
    ...bothSides((side) => [limb(mirror(side, [0.2, 0.55, 0]), mirror(side, [0.24, 0, 0.05]), 0.14, 0.12, stoneDark)]),
    part(tube(0.26, 0.6, 0.65, 7), cloth, { at: [0, 0.72, 0] }),
    part(tube(0.62, 0.62, 0.09, 7), trim, { at: [0, 0.46, 0] }),
    part(tube(0.32, 0.24, 0.5, 6), cloth, { at: [0, 1.24, 0] }),
    block([0.5, 0.1, 0.34], trim, [0, 1.36, 0]),
    ...bothSides((side) => [
      limb([0, 1.34, side * 0.1], [side * 0.18, 1.15, side * 0.85], 0.11, 0.08, stone),
      orb(0.12, stone, [side * 0.18, 1.15, side * 0.92]),
    ]),
    rock(0.27, stone, [0, 1.63, 0]),
    ...crestOf(dressed),
  ])
}

export const dancerFigures = () => costumes.map((costume) => figure(costume, false))
export const statueFigures = () => costumes.map((costume) => figure(costume, true))
