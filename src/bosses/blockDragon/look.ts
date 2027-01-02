import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, mirror } from '../../scene/creatures/shapes'

const green = '#30c860'
const greenDark = '#1c8a44'
const yellow = '#ffd83a'
const violet = '#a860f0'
const blue = '#3a80ff'
const white = '#f4f6ff'
const cyan = '#70f0ff'
const dark = '#101830'

const dragon = () => [
  block([2.6, 2, 3], green, [0, 2.2, -0.2]),
  block([2, 0.5, 2.4], yellow, [0, 1.1, -0.1]),
  ...joint('neck', [block([1.4, 1.3, 1.3], green, [0, 3.5, 1.3]), block([1.2, 1.2, 1.1], greenDark, [0, 4.5, 1.9])]),
  ...joint('head', [
    block([2, 1.4, 1.7], green, [0, 5.5, 2.5]),
    block([1.4, 0.65, 1.3], green, [0, 5.25, 3.85]),
    ...[-0.45, -0.15, 0.15, 0.45].map((x) => block([0.18, 0.28, 0.18], white, [x, 4.85, 4.4], [0, 0, 0], 1.3)),
  ]),
  ...joint('jaw', [block([1.3, 0.35, 1.15], yellow, [0, 4.55, 3.7], [0.22, 0, 0])]),
  ...[[0, 3.6, -0.6], [0, 4.45, 0.9], [0, 3.55, -1.7]].map(([x, y, z]) => block([0.45, 0.6, 0.45], violet, [x, y, z])),
  ...joint('tail0', [block([1.5, 1.3, 1.2], green, [0, 2, -2.2])]),
  ...joint('tail1', [block([1.1, 0.95, 1], greenDark, [0.25, 1.6, -3.2])]),
  ...joint('tail2', [block([0.8, 0.7, 0.8], green, [0.7, 1.35, -4])]),
  ...joint('tail3', [block([0.55, 0.5, 0.55], greenDark, [1.3, 1.25, -4.55])]),
  ...joint('tail', [part(cone(0.6, 1.2, 4), violet, { at: [2, 1.3, -4.8], turn: [0, 0, -Math.PI / 2] })]),
  ...bothSides((side) => [
    ...joint('head', [
      block([0.42, 0.32, 0.18], cyan, mirror(side, [0.55, 5.85, 3.35]), [0, 0, side * 0.3], 3.4),
      block([0.4, 0.9, 0.4], yellow, mirror(side, [0.65, 6.6, 2.1])),
      block([0.28, 0.55, 0.28], yellow, mirror(side, [0.8, 7.2, 1.85])),
    ]),
    ...joint('legs', [block([0.9, 1.7, 1], greenDark, mirror(side, [1.45, 1.05, 0.9])), block([1.1, 0.4, 1.35], dark, mirror(side, [1.45, 0.2, 1.05]))]),
    block([0.9, 1.7, 1], greenDark, mirror(side, [1.45, 1.05, -1.3])),
    block([1.1, 0.4, 1.35], dark, mirror(side, [1.45, 0.2, -1.15])),
    ...joint(sided('block', side) + '0', [block([1.2, 1.2, 0.5], blue, mirror(side, [1.9, 3.8, -0.7]))]),
    ...joint(sided('block', side) + '1', [block([1.2, 1.2, 0.45], blue, mirror(side, [3, 4.7, -0.9]))]),
    ...joint(sided('block', side) + '2', [block([1.2, 1.2, 0.4], violet, mirror(side, [4.1, 5.4, -1.1]))]),
    ...joint(sided('block', side) + '3', [block([1.2, 0.9, 0.35], blue, mirror(side, [3.2, 3.55, -1]))]),
    ...joint(sided('wing', side), [block([0.9, 0.9, 0.3], violet, mirror(side, [4.4, 4.2, -1.15]))]),
  ]),
  block([0.7, 0.7, 0.2], cyan, [0, 2.6, 1.35], [0, 0, Math.PI / 4], 2.6),
]

export const look: Creature = { build: dragon, gait: { style: 'stomp', height: 0.3 }, burst: { colour: '#6ae8ff', glow: 1.7 }, rig }
