import type { Creature } from '../../scene/creatures/creature'
import { bothSides, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const white = '#f4f6ff'
const silver = '#c4ccf0'
const steel = '#8a94c8'
const pink = '#ff8ad8'
const blue = '#9ab8ff'
const gold = '#ffd070'
const night = '#2c2e56'

const neck: Triple[] = [[0, 2.6, 2.0], [0, 4.6, 2.2], [0.8, 6.4, 1.4], [1.4, 8.2, 0.5], [1.3, 10.0, 0.2], [0.6, 11.5, 0.5], [0, 12.4, 1.2]]

const neckJoint = (index: number) => ['neckLow', 'neckMid', 'neckHigh'][Math.floor(index / 2)]

const wing = (side: number) => {
  const at = (points: Triple[]) => points.map((point) => mirror(side, point))
  const edge: Triple[] = [[1.3, 3.6, 1.6], [2.8, 4.6, 1.5], [4.4, 5.2, 0.8], [5.8, 5.4, -0.4], [6.8, 5.3, -2.2]]
  return [
    sheet(at([[2.6, 3.7, -0.8], ...edge, [5.6, 4.7, -2.3], [5.3, 4.6, -3.0], [4.1, 4.1, -2.7], [3.6, 3.9, -3.2], [2.5, 3.5, -2.7], [1.3, 3.2, -2.3], edge[0]]), blue, 1.15),
    sheet(at([[2.6, 3.95, 0], [1.3, 3.75, 1.6], [2.8, 4.75, 1.5], [4.4, 5.35, 0.8], [5.8, 5.55, -0.4], [4.6, 5.0, -1.2], [3.2, 4.4, -1.1], [1.4, 3.7, -0.8]]), white, 1.15),
    ...edge.slice(1).map((point, index) => limb(mirror(side, edge[index]), mirror(side, point), 0.3 - index * 0.05, 0.25 - index * 0.05, silver)),
  ]
}

const glitterSwan = () => [
  rock(2.3, silver, [0, 2.2, -0.4], [1.05, 0.75, 1.3]),
  rock(1.7, white, [0, 2.1, 1.2], [1.05, 0.9, 1.0]),
  rock(1.4, steel, [0, 2.0, -2.2], [0.9, 0.7, 1.0]),
  ...joint('fan', [-1.2, 0, 1.2].map((x) => spike([x * 0.6, 1.9, -2.8], [x * 1.3, 2.4, -4.2], 0.55, x ? silver : pink, 1.2))),
  ...bothSides((side) => [
    ...joint(sided('wing', side), wing(side)),
    ...joint('mirrors', [[2.2, 2.3, 0.9], [2.35, 2.0, -0.7], [1.9, 2.2, -1.9]].map((at, index) => block([0.14, 0.75, 0.75], index % 2 ? pink : white, mirror(side, at as Triple), [index * 0.4, side * 0.3, side * 0.35], 1.8))),
    sheet([mirror(side, [1.0, 0.9, 1.3]), mirror(side, [2.6, 0.12, 2.6]), mirror(side, [1.5, 0.1, 3.1]), mirror(side, [0.5, 0.15, 2.4])], gold, 1.2),
    limb(mirror(side, [0.9, 2.0, 0.6]), mirror(side, [1.3, 0.3, 1.8]), 0.24, 0.18, steel),
    ...joint('head', [spike(mirror(side, [0.45, 12.9, 0.8]), mirror(side, [1.3, 13.8, -0.1]), 0.18, pink, 2)]),
  ]),
  ...neck.slice(1).flatMap((point, index) => joint(neckJoint(index), [limb(neck[index], point, 0.82 - index * 0.06, 0.76 - index * 0.06, index % 2 ? white : silver, 1.05, 6)])),
  ...neck.slice(1, -1).flatMap(([x, y, z], index) => joint(neckJoint(index), [rock(0.76 - index * 0.06, index % 2 ? silver : white, [x, y, z])])),
  ...joint('head', [rock(0.95, white, [0, 12.6, 1.4], [1.0, 0.9, 1.1])]),
  ...joint('head', [block([1.45, 0.3, 0.4], night, [0, 12.8, 2.3])]),
  ...joint('head', eyes(blue, 0.5, 12.8, 2.55, 0.28, 3.2)),
  ...joint('head', [spike([0, 12.5, 2.2], [0, 10.9, 3.3], 0.55, gold, 1.3)]),
  ...joint('head', [spike([0, 12.2, 2.3], [0, 11.3, 2.9], 0.3, night)]),
  ...joint('head', ringOf(3, (_, index) => spike([0, 13.3, 1.2], [(index - 1) * 0.9, 14.4 - Math.abs(index - 1) * 0.3, 0.6], 0.16, gold, 2))),
  orb(0.55, pink, [0, 2.8, 2.85], [1, 1.2, 0.6], 2.4),
]

export const look: Creature = { build: glitterSwan, gait: { style: 'hover', height: 0.25, elevation: 0.3 }, wings: { root: 2.4, floor: 2.9, strength: 0.35 }, burst: { colour: '#e8ecff', glow: 1.8 }, rig }
