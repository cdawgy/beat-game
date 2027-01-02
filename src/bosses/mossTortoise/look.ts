import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, rock, spike } from '../../scene/creatures/shapes'

const shell = '#7a8a34'
const shellRim = '#c8a850'
const plate = '#94a83e'
const moss = '#4ea04a'
const skin = '#c8b068'
const skinShade = '#98824a'
const wall = '#f4e6c0'
const roof = '#e8922c'
const roofTwo = '#3fb0a0'
const timber = '#6a4a2a'
const lamp = '#ffd24a'
const smoke = '#d0dcd0'

const house = (x: number, y: number, z: number, size: number, turn: number, roofColour: string) => [
  block([size, size * 0.85, size * 0.85], wall, [x, y + size * 0.42, z], [0, turn, 0]),
  part(cone(size * 0.82, size * 0.7, 4), roofColour, { at: [x, y + size * 1.2, z], turn: [0, turn + Math.PI / 4, 0] }),
  block([size * 0.26, size * 0.3, 0.08], lamp, [x + Math.sin(turn) * size * 0.45, y + size * 0.36, z + Math.cos(turn) * size * 0.45], [0, turn, 0], 2.8),
  block([size * 0.16, size * 0.5, size * 0.16], timber, [x - size * 0.28, y + size * 1.3, z - size * 0.1]),
  rock(size * 0.16, smoke, [x - size * 0.26, y + size * 1.75, z - size * 0.1]),
  rock(size * 0.22, smoke, [x - size * 0.05, y + size * 2.15, z - size * 0.2]),
]

const legs = (side: number) =>
  [2, -2.3].flatMap((z) =>
    joint(sided(z > 0 ? 'legFront' : 'legBack', side), [
      limb(mirror(side, [2.3, 1.9, z * 0.75]), mirror(side, [3.45, 0.55, z]), 0.95, 0.7, skin),
      part(tube(0.78, 0.92, 0.55, 7), skinShade, { at: mirror(side, [3.5, 0.3, z]) }),
      ...[-0.4, 0, 0.4].map((offset) => spike(mirror(side, [3.5 + offset, 0.3, z + 0.7]), mirror(side, [3.55 + offset * 1.3, 0.1, z + 1.3]), 0.2, wall)),
    ]),
  )

const mossTortoise = () => [
  ...bothSides(legs),
  part(tube(3.55, 3.1, 0.7, 12), skinShade, { at: [0, 1.6, -0.2], stretch: [1, 1, 1] }),
  part(tube(3.8, 3.9, 0.55, 12), shellRim, { at: [0, 2.15, -0.2] }),
  part(tube(2.9, 3.75, 1.1, 12), shell, { at: [0, 2.95, -0.2] }),
  part(tube(1.7, 2.9, 0.8, 9), plate, { at: [0, 3.85, -0.2] }),
  ...ringOf(10, (angle) => rock(0.55, angle % 1.2 < 0.6 ? moss : plate, [Math.sin(angle) * 3.2, 2.75, Math.cos(angle) * 3.2 - 0.2], [1.2, 0.6, 1.2])),
  ...ringOf(6, (angle) => rock(0.5, moss, [Math.sin(angle + 0.4) * 2.35, 3.55, Math.cos(angle + 0.4) * 2.35 - 0.2], [1.1, 0.5, 1.1])),
  ...joint('village', [
    ...house(0, 4.2, -0.5, 1.25, 0.15, roof),
    ...house(1.6, 3.75, 0.5, 0.85, -0.5, roofTwo),
    ...house(-1.65, 3.7, 0.2, 0.9, 0.6, roof),
    ...house(-0.6, 3.75, -2.05, 0.8, -0.2, roofTwo),
    ...house(1.3, 3.7, -1.7, 0.7, 0.4, roof),
    ...[[0.9, 1.4], [-1.1, 1.6], [2.4, -0.9]].flatMap(([x, z]) => [
      part(tube(0.08, 0.12, 0.7, 5), timber, { at: [x, 3.95, z] }),
      rock(0.45, moss, [x, 4.45, z]),
    ]),
  ]),
  ...joint('neck', [limb([0, 2.2, 2.7], [0, 2.9, 5.2], 0.85, 0.7, skin)]),
  ...joint('head', [
    rock(1.05, skin, [0, 3.1, 5], [1, 0.95, 1.15]),
    rock(0.75, moss, [0, 3.85, 4.65], [1.2, 0.45, 1.1]),
    part(cone(0.62, 1.1, 5), shellRim, { at: [0, 2.8, 6.3], turn: [1.9, 0, 0] }),
    block([1.1, 0.22, 0.8], skinShade, [0, 2.3, 5.65], [0.2, 0, 0]),
    ...bothSides((side) => [
      block([0.55, 0.22, 0.45], skinShade, mirror(side, [0.55, 3.62, 5.85]), [0, side * 0.3, side * 0.2]),
      block([0.34, 0.24, 0.14], lamp, mirror(side, [0.55, 3.34, 6]), [0, side * 0.3, 0], 3.2),
      spike(mirror(side, [0.4, 2.3, 5.7]), mirror(side, [0.65, 1.2, 5.85]), 0.22, moss),
    ]),
  ].map((piece) => piece.translate(0, 0, 0.7))),
  ...joint('tail', [spike([0, 2, -3.7], [0, 1.2, -5.2], 0.55, skin, 1, 5)]),
  orb(0.3, lamp, [0, 1.95, 3.55], [1, 1, 1], 2),
]

export const look: Creature = { build: mossTortoise, gait: { style: 'lumber', height: 0.25 }, burst: { colour: '#6fe08a', glow: 1.6 }, rig }
