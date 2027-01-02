import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube } from '../../scene/creatures/parts'
import { block, limb, mirror, orb, rock, spike } from '../../scene/creatures/shapes'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { risenRig } from './motion'
import { cloth, gold, goldDeep, size, sky, stone, stonePale, stoneShade, throneDark } from './throne'

const standingKing = () => [
  ...bothSides((side) => [
    ...joint(sided('leg', side), [
      block([1.7, 0.7, 2.3], stonePale, mirror(side, [1.7, 0.35, 0.35])),
      limb(mirror(side, [1.55, 2.9, 0.1]), mirror(side, [1.7, 0.6, 0]), 0.75, 0.6, stoneShade, 1, 6),
      limb(mirror(side, [0.85, 5.3, 0]), mirror(side, [1.55, 2.9, 0.1]), 0.95, 0.75, stone, 1, 6),
      rock(0.8, stonePale, mirror(side, [1.55, 2.95, 0.3])),
      block([1.55, 0.3, 1.45], gold, mirror(side, [1.7, 1.05, 0]), [0, 0, 0]),
      limb(mirror(side, [1.05, 4.6, 0.85]), mirror(side, [1.5, 3.6, 0.95]), 0.1, 0.07, gold, 1.4, 4),
    ]),
    rock(1.6, stoneShade, mirror(side, [2.55, 9.1, -0.1]), [1.1, 0.9, 1]),
    block([2, 0.45, 1.9], goldDeep, mirror(side, [2.75, 10.2, -0.1]), [0, 0, -side * 0.3]),
    ...[0, 1, 2].map((index) => spike(mirror(side, [2.2 + index * 0.6, 10.4 - index * 0.25, -0.2]), mirror(side, [2.6 + index * 1, 12.2 - index * 0.55, -0.6]), 0.38, index % 2 ? sky : gold, 1.1)),
    ...joint(sided('arm', side), [
      limb(mirror(side, [2.9, 9, 0]), mirror(side, [4.5, 6.9, 0.3]), 0.95, 0.7, stone, 1, 6),
      rock(0.8, stoneShade, mirror(side, [4.5, 6.9, 0.3])),
    ]),
    ...joint(sided('fist', side), [
      limb(mirror(side, [4.5, 6.9, 0.3]), mirror(side, [4.6, 6.3, 2.4]), 0.7, 0.85, stonePale, 1, 6),
      part(tube(0.95, 0.95, 0.4, 8), gold, { at: mirror(side, [4.58, 6.45, 1.75]), turn: [Math.PI / 2 - 0.27, 0, 0], glow: 1 }),
      rock(1.15, stone, mirror(side, [4.6, 6.25, 2.9]), [1, 0.95, 1]),
      ...[-0.45, 0, 0.45].map((x) => block([0.38, 0.5, 0.45], stonePale, mirror(side, [4.6 + x, 6.6, 3.8]))),
    ]),
    ...joint('head', [
      block([0.8, 0.34, 0.16], '#c8f8ff', mirror(side, [0.55, 11.4, 1.76]), [0, 0, side * 0.34], 3.8),
      block([1.15, 0.38, 0.5], throneDark, mirror(side, [0.58, 12, 1.45]), [0, 0, side * 0.42]),
    ]),
    limb(mirror(side, [0.3, 7.6, 1.75]), mirror(side, [1.5, 8.7, 1.45]), 0.12, 0.08, gold, 1.4, 4),
    limb(mirror(side, [0.9, 8.15, 1.65]), mirror(side, [1.6, 7.3, 1.35]), 0.1, 0.06, gold, 1.4, 4),
  ]),
  part(tube(1.6, 1.9, 1.2, 8), goldDeep, { at: [0, 5.4, 0], stretch: [1, 1, 0.8] }),
  block([1.5, 2.6, 0.35], cloth, [0, 3.9, 1.3], [-0.1, 0, 0]),
  block([0.45, 2.2, 0.15], gold, [0, 3.95, 1.52], [-0.1, 0, 0], 1.4),
  part(tube(2.9, 1.5, 3.9, 8), stone, { at: [0, 7.8, 0], stretch: [1, 1, 0.72] }),
  part(arc(1.55, 0.22, Math.PI * 2, 12), gold, { at: [0, 9.5, 0.3], turn: [1.2, 0, 0], glow: 1 }),
  orb(0.55, sky, [0, 8.1, 1.85], [1, 1.25, 0.6], 2.6),
  ...joint('head', [
    block([2.35, 2.35, 1.9], stone, [0, 10.95, 0.55]),
    block([0.55, 1, 0.6], stonePale, [0, 10.85, 1.65], [-0.15, 0, 0]),
    block([1.35, 0.75, 0.2], throneDark, [0, 9.98, 1.54]),
    ...[-0.45, -0.15, 0.15, 0.45].map((x) => spike([x, 10.34, 1.66], [x, 10, 1.7], 0.13, stonePale, 1.5)),
    block([0.9, 0.16, 0.12], gold, [0, 9.78, 1.66], [0, 0, 0], 3),
    block([2.7, 0.55, 2.1], gold, [0, 12.35, 0.45]),
    ...[-3, -2, -1, 0, 1, 2, 3].map((step) => spike([step * 0.4, 12.6, 0.4], [step * 0.95, 14.6 - Math.abs(step) * 0.42, 0.15], 0.3, step % 2 ? sky : gold, 1.1)),
  ]),
]

export const risen: Creature = { build: standingKing, gait: { style: 'stomp', height: 0.2 }, scale: size, burst: { colour: gold, glow: 2.2 }, rig: risenRig }
