import type { Creature } from '../../scene/creatures/creature'
import { bothSides } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, mirror, ringOf, rock, spike } from '../../scene/creatures/shapes'

const stone = '#6d688c'
const darkStone = '#47435c'
const snow = '#a9bbe0'
const crystal = '#2fb8f0'
const ember = '#ffab1f'

const stoneGiant = () => [
  ...bothSides((side) => [
    ...joint(sided('leg', side), [rock(0.95, darkStone, mirror(side, [1.15, 0.85, 0]), [1, 1.15, 1])]),
    ...joint(sided('arm', side), [
      rock(1.2, stone, mirror(side, [2.45, 4.3, 0])),
      rock(0.75, snow, mirror(side, [2.4, 5.2, -0.15]), [1.2, 0.5, 1.1]),
      rock(0.72, darkStone, mirror(side, [3.05, 2.9, 0.35])),
      spike(mirror(side, [2.55, 5.1, -0.3]), mirror(side, [3.5, 7.4, -1]), 0.48, crystal, 1.7, 5),
      spike(mirror(side, [2, 5.2, -0.5]), mirror(side, [2.1, 6.7, -1.4]), 0.32, crystal, 1.9, 5),
      spike(mirror(side, [3, 4.8, 0.2]), mirror(side, [4.3, 5.8, 0.3]), 0.3, crystal, 1.6, 5),
      block([0.16, 0.16, 1.4], ember, mirror(side, [2.3, 5.5, 0.3]), [0, side * 0.6, 0], 2.8),
    ]),
    ...joint(sided('fist', side), [rock(1.15, stone, mirror(side, [3.2, 1.35, 0.85])), block([0.14, 1.2, 0.14], ember, mirror(side, [3.2, 1.5, 1.95]), [0, 0, side * 0.6], 2.8)]),
    ...joint('head', [block([0.46, 0.26, 0.18], ember, mirror(side, [0.4, 5.95, 1.95]), [0, 0, side * 0.3], 3.6)]),
  ]),
  rock(1.4, darkStone, [0, 2.45, 0]),
  rock(2.05, stone, [0, 4.1, -0.15], [1.25, 0.95, 0.95]),
  ...joint('head', [
    rock(0.95, stone, [0, 5.85, 0.95]),
    block([1.5, 0.3, 0.45], darkStone, [0, 6.45, 1.4]),
    rock(0.75, snow, [0, 5.2, 1.85], [1.1, 0.8, 0.7]),
    ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.6, 6.5, 0.9 + Math.cos(angle) * 0.6], [Math.sin(angle) * 1.1, 7.6, 0.9 + Math.cos(angle) * 1.1], 0.22, crystal, 1.8)),
  ]),
  spike([0, 5.4, -1.2], [0, 8.4, -2.2], 1.25, darkStone, 1, 6),
  spike([0, 7.2, -1.8], [0, 8.5, -2.25], 0.6, snow, 1.1, 6),
  rock(0.6, crystal, [0, 4.05, 1.85], [1, 1.2, 0.6], 2.6),
  block([0.18, 1.7, 0.14], ember, [0.75, 3.9, 1.8], [0, 0, 0.8], 2.6),
  block([0.16, 1.2, 0.14], ember, [-0.75, 3.5, 1.75], [0, 0, -0.7], 2.6),
  block([0.18, 0.14, 1.7], ember, [1, 5.9, -0.3], [0, 0.6, -0.2], 2.6),
  block([0.18, 0.14, 1.3], ember, [-1.05, 5.9, -0.5], [0, -0.5, 0.2], 2.6),
]

export const look: Creature = { build: stoneGiant, gait: { style: 'lumber', height: 0.3 }, scale: 1.15, burst: { colour: '#c9c4b8', glow: 1.5 }, rig }
