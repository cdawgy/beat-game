import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube, type Triple } from '../../scene/creatures/parts'
import { block, limb, mirror, orb, rock, spike } from '../../scene/creatures/shapes'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'

const glass = '#342c58'
const glassDark = '#18122c'
const sheen = '#7c74bc'
const gold = '#ffc84a'
const lime = '#c6ff4a'
const fang = '#ece8ff'

const crack = (points: Triple[]) => points.slice(1).map((to, index) => limb(points[index], to, 0.09, 0.09, gold, 2.2, 4))

const leg = (side: number, z: number, back: number) => [
  rock(1.05, glass, mirror(side, [1.6, 2.5, z]), [0.7, 1.05, 1]),
  limb(mirror(side, [1.85, 2.4, z + 0.2]), mirror(side, [2.55, 1.3, z - back]), 0.6, 0.42, glass),
  limb(mirror(side, [2.55, 1.3, z - back]), mirror(side, [2.35, 0.45, z + 0.9]), 0.42, 0.36, sheen),
  rock(0.6, sheen, mirror(side, [2.35, 0.4, z + 1.2]), [1.05, 0.65, 1.3]),
  ...[-0.35, 0, 0.35].map((spread) => spike(mirror(side, [2.35 + spread, 0.35, z + 1.75]), mirror(side, [2.35 + spread * 1.3, 0.12, z + 2.45]), 0.13, gold, 1.8)),
  ...crack([mirror(side, [1.9, 3.55, z]), mirror(side, [2.35, 2.75, z + 0.35]), mirror(side, [2.5, 2.3, z - 0.15]), mirror(side, [2.75, 1.55, z - back + 0.25])]),
]

const headParts = () => [
  rock(1.3, glass, [0, 4.1, 3.75], [1.15, 0.92, 0.95]),
  rock(0.8, sheen, [0, 4.75, 3.95], [1.25, 0.5, 0.9]),
  block([1.25, 0.65, 1], sheen, [0, 3.85, 4.85], [0.1, 0, 0]),
  block([0.5, 0.3, 0.3], glassDark, [0, 4.15, 5.4]),
  block([1.05, 0.35, 0.85], glassDark, [0, 2.95, 4.65], [0.3, 0, 0]),
  block([0.9, 0.2, 0.6], gold, [0, 3.35, 4.75], [0.12, 0, 0], 1.7),
  ...bothSides((side) => [
    spike(mirror(side, [0.42, 3.65, 5.25]), mirror(side, [0.45, 2.95, 5.4]), 0.16, fang, 1.5),
    spike(mirror(side, [0.36, 3.05, 4.95]), mirror(side, [0.38, 3.55, 5.1]), 0.11, fang, 1.4),
    block([0.48, 0.24, 0.16], lime, mirror(side, [0.55, 4.45, 5.08]), [0, side * 0.3, side * 0.35], 3.4),
    block([0.68, 0.2, 0.3], glassDark, mirror(side, [0.55, 4.78, 4.85]), [0, side * 0.3, side * 0.35]),
    spike(mirror(side, [0.9, 4.85, 3.65]), mirror(side, [1.55, 6, 3.35]), 0.46, glass),
    spike(mirror(side, [0.98, 5, 3.82]), mirror(side, [1.4, 5.7, 3.62]), 0.24, gold, 1.6),
    ...[0, 1, 2].map((index) => limb(mirror(side, [0.65, 3.85 - index * 0.14, 5.1]), mirror(side, [1.9, 4.1 - index * 0.42, 5]), 0.028, 0.018, fang, 1.6)),
    ...crack([mirror(side, [0.3, 5.05, 4.3]), mirror(side, [0.85, 4.85, 3.9]), mirror(side, [1.45, 4.25, 3.9])]),
    orb(0.2, gold, mirror(side, [1.5, 3.85, 3.9]), [1, 1, 1], 1.8),
  ]),
  part(arc(1.2, 0.14, Math.PI * 2, 10), gold, { at: [0, 3.55, 2.75], turn: [-0.35, 0, 0], glow: 1.7 }),
]

const head = () => headParts().map((each) => each.translate(0, 0.7, 0))

const spine = (indices: number[]) =>
  indices.map((index) => {
    const z = [2, 0.9, -0.3, -1.5, -2.7][index]
    return spike([0, 4.1 - (index === 2 ? 0.35 : 0), z], [0, 5.3 - index * 0.14, z - 0.75], 0.42, index % 2 ? sheen : glassDark)
  })

const jaguar = () => [
  ...bothSides((side) => [
    ...joint(sided('legFront', side), leg(side, 2.1, 0.4)),
    ...joint(sided('legBack', side), leg(side, -2.4, 1.1)),
    ...joint('cracks', [
      ...crack([mirror(side, [0.2, 4.25, 1.6]), mirror(side, [1.1, 3.9, 0.8]), mirror(side, [1.35, 3, 0.2]), mirror(side, [1.5, 3.2, -0.8]), mirror(side, [1.1, 3.95, -1.6])]),
      ...crack([mirror(side, [1.4, 3, 0.2]), mirror(side, [1.5, 2.3, 0.4])]),
    ]),
    ...joint('chest', [rock(0.85, sheen, mirror(side, [1.05, 3.7, 1.75]), [0.9, 0.8, 1])]),
  ]),
  ...joint('chest', [rock(1.65, glass, [0, 3.05, 1.2], [1.05, 0.9, 1.25]), ...spine([0, 1]), limb([0, 3.4, 2.2], [0, 4.55, 3.4], 1.15, 0.9, glass, 1, 7)]),
  rock(1.3, glassDark, [0, 2.8, -0.6], [1, 0.85, 1.4]),
  ...joint('haunch', [rock(1.5, glass, [0, 2.95, -2.35], [1.02, 0.92, 1.1]), ...spine([3, 4])]),
  ...spine([2]),
  ...joint('head', head()),
  ...joint('tail', [
    limb([0, 3.2, -3.5], [0, 3.1, -4.9], 0.55, 0.45, glass),
    limb([0, 3.1, -4.9], [0, 4.3, -5.85], 0.45, 0.38, sheen),
    limb([0, 4.3, -5.85], [0, 5.9, -5.5], 0.38, 0.3, glass),
    limb([0, 5.9, -5.5], [0, 6.45, -4.5], 0.3, 0.18, sheen),
    ...[[-4.9, 3.1], [-5.85, 4.3], [-5.5, 5.9]].map(([z, y]) => part(tube(0.5, 0.5, 0.2, 7), gold, { at: [0, y, z], turn: [(y - 3) * 0.45, 0, 0], glow: 1.7 })),
    rock(0.35, gold, [0, 6.5, -4.35], [1, 1, 1], 2),
  ]),
]

export const look: Creature = { build: jaguar, gait: { style: 'lumber', height: 0.2 }, scale: 0.98, burst: { colour: gold, glow: 2 }, rig }
