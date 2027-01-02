import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube, type Triple } from '../../scene/creatures/parts'
import { block, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'
import { joint } from '../../scene/creatures/rig/rig'
import { rig } from './motion'

const face = '#d8c8c0'
const faceShade = '#a8949c'
const ink = '#241c34'
const cart = '#6a48a0'
const cartDark = '#3c2c60'
const gold = '#ffd84a'
const mint = '#4affc4'
const pink = '#ff84d0'
const nail = '#d8e0ec'
const wood = '#8a5c50'

const plume = (from: Triple, to: Triple, width: number, hex: string) => {
  const mid = from.map((value, axis) => value + (to[axis] - value) * 0.6) as Triple
  return [sheet([from, [mid[0] - width, mid[1], mid[2] - 0.15], to, [mid[0] + width, mid[1], mid[2] - 0.15], from], hex, 1.25), limb(from, to, 0.09, 0.04, gold, 1.3)]
}

const silentFloat = () => [
  block([4.6, 1.2, 8.4], cart, [0, 1.75, -0.9]),
  block([4.9, 0.3, 8.7], cart, [0, 2.45, -0.9]),
  ...bothSides((side) => [block([0.22, 0.36, 8.8], gold, mirror(side, [2.45, 2.5, -0.9]), [0, 0, 0], 1.1)]),
  ...[-5.25, 3.45].map((z) => block([5.1, 0.36, 0.22], gold, [0, 2.5, z], [0, 0, 0], 1.1)),
  ...[-3, -1.4, 0.2].map((z) => block([4.4, 0.1, 0.4], cartDark, [0, 2.63, z])),
  block([3.6, 0.6, 7], cartDark, [0, 0.95, -0.9]),
  ...bothSides((side) => [
    ...[2, -0.9, -3.8].flatMap((z, axle) => joint(['wheelFront', 'wheelMid', 'wheelBack'][axle], [
      part(tube(1.05, 1.05, 0.55, 10), ink, { at: mirror(side, [2.45, 1.05, z]), turn: [0, 0, Math.PI / 2] }),
      part(arc(0.75, 0.11, Math.PI * 2, 10), gold, { at: mirror(side, [2.76, 1.05, z]), turn: [0, Math.PI / 2, 0], glow: 1.4 }),
      orb(0.24, mint, mirror(side, [2.8, 1.05, z]), [0.6, 1, 1], 2),
    ])),
    ...[2.6, 1, -0.6, -2.2, -3.8].map((z, index) => spike(mirror(side, [2.35, 2.35, z]), mirror(side, [2.55, 1.15, z]), 0.55, index % 2 ? pink : mint, 1.2)),
    limb(mirror(side, [2.1, 2.5, -1.8]), mirror(side, [2.3, 4, -2.2]), 0.14, 0.14, wood),
    orb(0.34, gold, mirror(side, [2.3, 4.25, -2.2]), [1, 1.2, 1], 2.4),
    ...joint('head', [
      rock(1, faceShade, mirror(side, [1.85, 4.6, 1.7]), [0.45, 0.85, 0.55]),
      orb(0.28, gold, mirror(side, [2.15, 4.05, 1.85]), [1, 1, 1], 2),
      block([1.05, 0.62, 0.3], ink, mirror(side, [0.78, 5.55, 3.02]), [0, side * 0.28, 0]),
      block([0.75, 0.16, 0.12], mint, mirror(side, [0.8, 5.5, 3.22]), [0, side * 0.28, side * 0.1], 3.2),
      block([1.25, 0.28, 0.42], cartDark, mirror(side, [0.8, 6.05, 3.05]), [0, side * 0.28, side * 0.22]),
    ]),
  ]),
  ...joint('head', [
    rock(2.15, face, [0, 4.9, 1.45], [1, 1.05, 0.9]),
    block([0.55, 1.35, 0.75], faceShade, [0, 4.95, 3.3], [-0.25, 0, 0]),
  ]),
  ...joint('jaw', [
    block([2.15, 0.3, 0.34], cartDark, [0, 3.45, 3.08]),
    block([2.25, 0.14, 0.2], ink, [0, 3.7, 3.22]),
  ]),
  ...joint('head', [block([2.35, 0.34, 0.34], cartDark, [0, 3.95, 3.15])]),
  ...joint('nails', [
    ...[-0.85, -0.42, 0, 0.42, 0.85].flatMap((x, index) => [
      block([0.14, 0.95, 0.14], nail, [x, 3.72, 3.4], [0, 0, index % 2 ? 0.3 : -0.25], 1.5),
      block([0.34, 0.12, 0.3], nail, [x + (index % 2 ? -0.14 : 0.12), 4.2, 3.4], [0, 0, index % 2 ? 0.3 : -0.25], 1.7),
    ]),
  ]),
  ...joint('head', [
    part(tube(1.15, 1.6, 0.6, 9), pink, { at: [0, 7, 0.55], turn: [-0.3, 0, 0] }),
    part(arc(1.2, 0.12, Math.PI * 2, 10), gold, { at: [0, 7.32, 0.45], turn: [Math.PI / 2 - 0.3, 0, 0], glow: 1.3 }),
  ]),
  ...joint('crown', [...[-2, -1, 0, 1, 2].flatMap((step) => plume([step * 0.5, 7.3, 0.4], [step * 1.5, 9.3 - Math.abs(step) * 0.45, -0.5], 0.48, step % 2 ? pink : mint))]),
  ...joint('plumesBack', [...[-3, -2, -1, 0, 1, 2, 3].flatMap((step) => plume([step * 0.35, 2.6, -4.6], [step * 1.2, 7.4 - step * step * 0.3, -5.8], 0.55, [gold, mint, pink, cart][Math.abs(step)]))]),
  block([3.2, 1.5, 1.6], cartDark, [0, 3.3, -3.6]),
  block([3.4, 0.25, 1.8], pink, [0, 4.15, -3.6]),
  block([2.2, 0.9, 1.6], cart, [0, 3.05, -1.7]),
  ...[-1, 0, 1].map((x) => block([0.5, 0.5, 0.12], mint, [x, 3.3, -2.75 + 2], [0, 0, Math.PI / 4], 1.8)),
  ...[-1.6, -0.55, 0.55, 1.6].map((x, index) => orb(0.3, index % 2 ? mint : gold, [x, 2.05, 3.45], [1, 1, 0.6], 2.2)),
]

export const look: Creature = { build: silentFloat, gait: { style: 'lumber', height: 0.15 }, scale: 0.98, burst: { colour: gold, glow: 2 }, rig }
