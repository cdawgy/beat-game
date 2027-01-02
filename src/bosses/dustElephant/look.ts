import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'

const bone = '#ece4d0'
const oldBone = '#b4a892'
const dust = '#8d8399'
const dustPale = '#aca2b4'
const dustDark = '#625a70'
const char = '#241e2c'
const ember = '#ffcf7a'
const seed = '#8ff0b0'

const bend = (side: number, points: Triple[], from: number, to: number, colour: string) =>
  points.slice(1).map((point, index) => {
    const radiusAt = (at: number) => from + ((to - from) * at) / (points.length - 1)
    return limb(mirror(side, points[index]), mirror(side, point), radiusAt(index), radiusAt(index + 1), colour, 1, 7)
  })

const leg = (side: number, z: number, height: number) => [
  ...bend(side, [[1.45, height, z], [1.85, height / 2, z + 0.15], [1.9, 0.5, z]], 0.42, 0.36, bone),
  orb(0.52, oldBone, mirror(side, [1.85, height / 2, z + 0.15])),
  part(tube(0.55, 0.85, 0.65, 7), dust, { at: [side * 1.9, 0.33, z] }),
  ...[-0.45, 0, 0.45].map((x) => rock(0.22, bone, mirror(side, [1.9 + x, 0.17, z + 0.72]))),
]

const tusk = (side: number) => [
  ...bend(side, [[0.95, 4.5, 1.9], [1.9, 2.7, 2.9], [2.45, 1.5, 4], [2.3, 1.8, 5.2], [1.85, 3.2, 5.7], [1.6, 4.7, 5.6]], 0.46, 0.06, bone),
  part(arc(0.5, 0.13, Math.PI * 2, 9), ember, { at: [side * 1.6, 3.55, 2.45], turn: [1, side * 0.5, 0], glow: 1.6 }),
]

const ear = (side: number) => [
  ...joint(sided('ear', side), [
    sheet([mirror(side, [1.1, 5.9, 0.9]), mirror(side, [2, 7.6, 0.5]), mirror(side, [3.7, 7.4, 0]), mirror(side, [4.6, 5.9, -0.1]), mirror(side, [4, 4.4, 0.1]), mirror(side, [4.3, 3.3, 0.3]), mirror(side, [2.7, 3.7, 0.5]), mirror(side, [1.2, 4.4, 0.9])], dustPale),
    ...[[2, 7.6, 0.55], [3.7, 7.4, 0.05], [4.6, 5.9, -0.05], [4.3, 3.3, 0.35]].map((tip) => limb(mirror(side, [1.1, 5.6, 0.95]), mirror(side, tip as Triple), 0.13, 0.05, bone)),
  ]),
  ...joint(sided('dust', side), [[4.9, 4.9, -0.2], [4.7, 2.7, 0.2], [3.4, 2.9, 0.5]].map((at, index) => rock(0.3 - index * 0.05, dustPale, mirror(side, at as Triple)))),
]

const dustElephant = () => [
  limb([0, 5.1, -3], [0, 5.6, 0.6], 0.36, 0.46, bone, 1, 7),
  ...[-2.5, -1.7, -0.9, -0.1].flatMap((z, index) => {
    const radius = 1.45 + Math.sin((index / 3) * 2.4 + 0.4) * 0.45
    return [
      part(arc(radius, 0.15, Math.PI * 1.25, 10), bone, { at: [0, 5.3 - radius * 0.8, z], turn: [0, 0, -Math.PI * 0.125] }),
      spike([0, 5.6 + index * 0.1, z], [0, 6.5 + index * 0.12, z - 0.4], 0.22, oldBone),
    ]
  }),
  ...joint('dust', [
    rock(1.15, dustDark, [0, 3.8, -1.3], [1, 0.95, 1.5]),
    rock(0.8, dust, [0.5, 3.3, -0.2]),
    rock(0.9, dust, [-0.4, 3.2, -2.1]),
  ]),
  orb(0.55, ember, [0, 3.7, 0.2], [1, 1, 0.8], 2.2),
  rock(1, oldBone, [0, 4.6, -3], [1.4, 0.9, 0.9]),
  ...joint('tail', [
    ...bend(1, [[0, 4.7, -3.6], [0, 3.6, -4.3], [0, 2.3, -4.4]], 0.18, 0.07, oldBone),
    rock(0.45, dustPale, [0, 1.9, -4.45]),
  ]),
  ...bothSides((side) => [
    ...joint(sided('legFront', side), leg(side, 0.1, 4.4)),
    ...joint(sided('legBack', side), leg(side, -2.9, 4)),
    ...joint(sided('tusk', side), tusk(side)),
    ...ear(side),
  ]),
  ...joint('head', [
    rock(1.55, bone, [0, 5.9, 1.3], [1.05, 1, 0.9]),
    ...bothSides((side) => [
      rock(0.8, bone, mirror(side, [0.65, 6.85, 1.2])),
      orb(0.45, char, mirror(side, [0.75, 5.95, 2.55]), [1, 0.85, 0.6]),
      orb(0.22, ember, mirror(side, [0.75, 5.95, 2.85]), [1, 1, 1], 3.4),
      block([0.9, 0.28, 0.5], oldBone, mirror(side, [0.75, 6.45, 2.5]), [0, 0, side * 0.28]),
    ]),
    block([1.3, 1.5, 0.8], bone, [0, 4.8, 2.1], [-0.25, 0, 0]),
    part(cone(0.3, 1, 4), seed, { at: [0, 7.15, 2.15], turn: [0.5, 0, 0], glow: 2.2 }),
  ]),
  ...joint('trunk', [[4.3, 2.7, 0.52], [3.5, 3.1, 0.45], [2.7, 3.35, 0.4], [1.95, 3.65, 0.35], [1.5, 4.15, 0.3], [1.6, 4.65, 0.22]].map(([y, z, size], index) => rock(size, index % 2 ? oldBone : bone, [0, y, z], [1, 0.8, 1]))),
  ...joint('dust', [[-3, 0.5, 1.5], [3.1, 0.4, -0.6], [-2.7, 0.35, -3.6], [2.6, 0.45, -3.9], [0.9, 0.3, 2], [-0.8, 6.8, -1.6]].map(([x, y, z], index) => rock(0.4 + (index % 3) * 0.12, dustPale, [x, y, z], [1, 0.7, 1]))),
]

export const look: Creature = { build: dustElephant, gait: { style: 'stomp', height: 0.3 }, burst: { colour: ember, glow: 2 }, rig }
