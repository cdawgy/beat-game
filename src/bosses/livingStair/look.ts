import type { BufferGeometry } from 'three'
import type { Creature } from '../../scene/creatures/creature'
import { bothSides, type Triple } from '../../scene/creatures/parts'
import { joint } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, mirror, rock, spike } from '../../scene/creatures/shapes'

const stone = '#a494a0'
const paleStone = '#d4c0ac'
const darkStone = '#5e5066'
const basalt = '#3c3246'
const ember = '#ff8a24'
const emberCore = '#ffc84a'

const spine: Triple[] = [
  [5.4, 0.45, -6.4],
  [4.3, 0.5, -7.9],
  [2.7, 0.55, -8.5],
  [1, 0.6, -8.2],
  [-0.2, 0.65, -7],
  [-0.4, 0.7, -5.4],
  [0.4, 0.75, -4],
  [1.9, 0.8, -3.1],
  [3.1, 0.85, -1.8],
  [3, 0.9, -0.1],
  [1.6, 1, 0.9],
  [-0.2, 1.1, 0.8],
  [-2, 1.2, 0],
  [-3.6, 1.5, 0.2],
  [-4.5, 2.3, 1.3],
  [-4.4, 3.5, 2.4],
  [-3.6, 4.8, 3.1],
  [-2.4, 6, 3.5],
  [-1.1, 6.8, 3.9],
  [0, 7.1, 4.6],
]

const lastOfTail = 7
const firstOfNeck = 13

const step = ([x, y, z]: Triple, next: Triple, index: number) => {
  const yaw = Math.atan2(next[0] - x, next[2] - z)
  const width = 1.6 + index * 0.085
  return [
    block([width, 0.85, 1.6], index % 2 ? stone : darkStone, [x, y, z], [0, yaw, 0]),
    block([width + 0.3, 0.24, 1.35], paleStone, [x, y + 0.5, z], [0, yaw, 0]),
    block([width * 0.6, 0.16, 2.1], ember, [x, y - 0.12, z], [0, yaw, 0], 2),
    spike([x, y + 0.55, z], [x - Math.sin(yaw) * 0.6, y + 1.35, z - Math.cos(yaw) * 0.6], 0.3, basalt),
  ]
}

const head = () => [
  block([3.6, 1.1, 2.7], stone, [0, 6.35, 4.2], [0.14, 0, 0]),
  block([3.9, 0.34, 2.2], paleStone, [0, 7, 3.95], [0.14, 0, 0]),
  block([2.8, 0.75, 1.3], darkStone, [0, 6.05, 5.9], [0.2, 0, 0]),
  block([3, 0.24, 1.2], paleStone, [0, 6.5, 5.8], [0.2, 0, 0]),
  block([2.6, 0.5, 2.6], basalt, [0, 4.75, 4.6], [0.42, 0, 0]),
  block([2.2, 0.34, 2.2], ember, [0, 5.3, 4.5], [0.28, 0, 0], 2.4),
  ...[-0.95, -0.32, 0.32, 0.95].map((x) => spike([x, 5.75, 6.35], [x, 4.95, 6.5], 0.22, paleStone, 1.2)),
  ...[-0.65, 0, 0.65].map((x) => spike([x, 4.45, 5.65], [x, 5.15, 5.85], 0.2, paleStone, 1.2)),
  ...bothSides((side) => [
    block([0.85, 0.42, 0.3], emberCore, mirror(side, [0.95, 6.55, 5.6]), [0, 0, side * 0.4], 3.2),
    block([1.3, 0.34, 0.7], basalt, mirror(side, [1, 7.05, 5.35]), [0.2, 0, side * 0.32]),
    spike(mirror(side, [1.5, 6.9, 3.7]), mirror(side, [3.1, 8.4, 2]), 0.6, darkStone),
    spike(mirror(side, [2.35, 7.6, 2.9]), mirror(side, [3.4, 7.7, 2.1]), 0.26, paleStone),
    rock(0.55, darkStone, mirror(side, [1.9, 5.65, 3.8])),
  ]),
]

const jointOfStep = (index: number) => (index < lastOfTail ? 'tail' : index < firstOfNeck ? (index % 2 ? 'oddSteps' : 'evenSteps') : 'neck')

const raise = (geometry: BufferGeometry) => geometry.translate(0, 1.7, 1.6)

const livingStair = () => [
  ...spine.slice(0, -1).flatMap((place, index) => joint(jointOfStep(index), step(place, spine[index + 1], index))),
  ...joint('tail', [spike([5.4, 0.45, -6.4], [5.6, 0.7, -4.2], 0.65, darkStone)]),
  ...joint('head', head().map(raise)),
  ...joint('rubble', [[-4.2, -4], [5.4, -2.6], [4.2, 2.6], [-2.6, 2.8]].map(([x, z], index) => block([1, 0.34, 0.8], index % 2 ? stone : paleStone, [x, 0.3 + index * 0.45, z], [0.2, index, 0.15]))),
]

export const look: Creature = { build: livingStair, gait: { style: 'stomp', height: 0.35 }, burst: { colour: '#ffb060', glow: 1.7 }, rig }
