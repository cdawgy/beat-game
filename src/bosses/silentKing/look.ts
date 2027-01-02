import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube } from '../../scene/creatures/parts'
import { block, limb, mirror, rock, orb } from '../../scene/creatures/shapes'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { risen } from './risen'
import { cloth, emptyThrone, gold, goldDeep, size, sky, stone, stonePale, stoneShade, throne, throneDark } from './throne'

const silentKing = () => [
  ...throne(),
  ...bothSides((side) => [
    limb(mirror(side, [0.9, 3.2, -0.4]), mirror(side, [1.5, 3.4, 1.75]), 0.85, 0.7, stone, 1, 6),
    limb(mirror(side, [1.5, 3.4, 1.75]), mirror(side, [1.55, 0.9, 2.15]), 0.65, 0.5, stoneShade, 1, 6),
    rock(0.72, stonePale, mirror(side, [1.5, 3.45, 1.8])),
    block([1.25, 0.6, 1.75], stonePale, mirror(side, [1.58, 0.82, 2.5])),
    block([1.3, 0.2, 0.3], gold, mirror(side, [1.55, 1.55, 2.62]), [0, 0, 0], 1.3),
    rock(1.15, stoneShade, mirror(side, [2.15, 6.1, -0.45]), [1.05, 0.85, 1]),
    block([1.5, 0.35, 1.5], goldDeep, mirror(side, [2.3, 6.9, -0.45]), [0, 0, -side * 0.25]),
    ...joint(sided('arm', side), [
      limb(mirror(side, [2.25, 6, -0.3]), mirror(side, [3.45, 5, 1]), 0.75, 0.55, stone, 1, 6),
      limb(mirror(side, [3.45, 5, 1]), mirror(side, [1.85, 7.45, 0.55]), 0.55, 0.45, stonePale, 1, 6),
      rock(0.62, stoneShade, mirror(side, [3.45, 5, 1])),
      part(tube(0.58, 0.58, 0.3, 8), gold, { at: mirror(side, [2.2, 6.9, 0.65]), turn: [0, 0, side * 0.62], glow: 1.3 }),
      block([0.5, 1.6, 1.4], stonePale, mirror(side, [1.32, 7.7, 0.55]), [0, 0, side * 0.06]),
      ...[-0.45, -0.1, 0.25].map((z) => block([0.35, 0.95, 0.3], stone, mirror(side, [1.3, 8.75 - Math.abs(z + 0.1) * 0.4, z + 0.62]), [0, 0, side * 0.45])),
    ]),
    ...joint('head', [
      block([0.55, 0.22, 0.14], sky, mirror(side, [0.52, 7.85, 1.48]), [0, 0, side * -0.18], 3.2),
      block([0.8, 0.28, 0.35], stoneShade, mirror(side, [0.52, 8.15, 1.42]), [0, 0, side * -0.25]),
      rock(0.42, stonePale, mirror(side, [0.55, 6.6, 1.3]), [0.9, 1.4, 0.7]),
    ]),
  ]),
  part(tube(2.15, 1.35, 3, 8), stone, { at: [0, 4.9, -0.55], stretch: [1, 1, 0.75] }),
  part(tube(1.4, 1.6, 0.6, 8), goldDeep, { at: [0, 3.35, -0.45], stretch: [1, 1, 0.85] }),
  block([1.2, 1.8, 0.35], cloth, [0, 2.95, 1.05], [-0.55, 0, 0]),
  block([0.4, 1.4, 0.15], gold, [0, 2.95, 1.32], [-0.55, 0, 0], 1.3),
  part(arc(1.15, 0.17, Math.PI * 2, 12), gold, { at: [0, 6.3, -0.2], turn: [1.15, 0, 0], glow: 1.3 }),
  orb(0.36, sky, [0, 5.35, 1.15], [1, 1.2, 0.6], 2.4),
  ...joint('head', [
    block([2.15, 2.1, 1.7], stone, [0, 7.65, 0.55]),
    block([0.45, 0.9, 0.5], stonePale, [0, 7.45, 1.55], [-0.15, 0, 0]),
    block([0.95, 0.16, 0.12], throneDark, [0, 6.88, 1.45]),
    block([1.95, 0.45, 1.8], gold, [0, 8.95, 0.45], [0, 0, 0], 1.2),
    ...[-2, -1, 0, 1, 2].map((step) => block([0.38, 1.2 - Math.abs(step) * 0.25, 0.4], step % 2 ? sky : gold, [step * 0.5, 9.75 - Math.abs(step) * 0.14, 0.45], [0, 0, -step * 0.14], 1.6)),
  ]),
]

export const look: Creature = { build: silentKing, gait: { style: 'hover', height: 0.05 }, scale: size, burst: { colour: gold, glow: 2.2 }, risen: { look: risen, leftBehind: emptyThrone }, rig }
