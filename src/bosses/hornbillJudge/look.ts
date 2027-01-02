import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const gown = '#3c3466'
const gownLit = '#564c8a'
const feather = '#2a2448'
const ivory = '#f0e6cc'
const beak = '#f4cc78'
const beakDark = '#9a7040'
const leg = '#c8b8a0'
const gold = '#ffa94d'
const fly = '#d8ff7a'
const char = '#1c1828'

const tier = (count: number, radius: number, height: number, length: number, width: number, colour: string, from: number) =>
  ringOf(count, (angle) => {
    const at = (reach: number, turn: number, y: number): Triple => [Math.sin(turn) * reach, y, Math.cos(turn) * reach * 0.82]
    const here = angle + from
    return sheet([at(radius, here - width, height), at(radius, here + width, height), at(radius + 0.35, here + width * 0.8, height - length * 0.65), at(radius + 0.55, here, height - length), at(radius + 0.35, here - width * 0.8, height - length * 0.65)], colour)
  })

const wing = (side: number) => [
  limb(mirror(side, [1.25, 5.8, -0.1]), mirror(side, [2.8, 5.6, 0.2]), 0.55, 0.42, gown),
  limb(mirror(side, [2.8, 5.6, 0.2]), mirror(side, [4, 6.2, 0.7]), 0.42, 0.25, gownLit),
  ...[0, 1, 2, 3, 4, 5].map((index) => {
    const x = 1.4 + index * 0.55
    const top = 5.7 + Math.max(0, index - 3) * 0.25
    return sheet([mirror(side, [x - 0.1, top, 0.1]), mirror(side, [x + 0.55, top + 0.1, 0.2]), mirror(side, [x + 0.8, top - 1.6 - index * 0.18, -0.1]), mirror(side, [x + 0.45, top - 2.2 - index * 0.2, -0.2]), mirror(side, [x, top - 1.3, -0.15])], index % 2 ? feather : gownLit)
  }),
  ...[-0.3, 0, 0.3].map((spread) => spike(mirror(side, [4, 6.2, 0.7]), mirror(side, [4.7 + spread * 0.3, 6.6 + spread, 1 + spread]), 0.11, ivory)),
]

const hornbillJudge = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.7, 2.4, 0]), mirror(side, [0.85, 0.3, 0.4]), 0.2, 0.17, leg),
    ...[-0.55, 0, 0.55].map((x) => spike(mirror(side, [0.85, 0.22, 0.4]), mirror(side, [0.85 + x, 0.05, 1.5 - Math.abs(x) * 0.4]), 0.18, beakDark)),
  ]),
  part(tube(1.3, 2.15, 3.2, 9), gown, { at: [0, 3, 0], stretch: [1, 1, 0.82] }),
  part(tube(1.05, 1.35, 1.6, 9), gown, { at: [0, 5.2, 0], stretch: [1, 1, 0.82] }),
  ...tier(9, 1.95, 2.9, 1.7, 0.3, gownLit, 0),
  ...tier(9, 1.62, 4.1, 1.5, 0.3, feather, 0.35),
  ...tier(9, 1.25, 5.4, 1.4, 0.3, gownLit, 0),
  block([0.3, 3, 0.14], gold, [0, 3.7, 1.82], [-0.28, 0, 0], 1.5),
  ...bothSides((side) => [
    ...joint(sided('wing', side), wing(side)),
    block([0.55, 1.7, 0.16], ivory, mirror(side, [0.33, 5.05, 1.32]), [-0.3, 0, side * 0.22]),
  ]),
  part(tube(0.7, 0.95, 0.4, 9), ivory, { at: [0, 6.1, 0.1] }),
  ...joint('neck', [limb([0, 5.9, 0], [0, 7.3, -0.15], 0.55, 0.45, feather)]),
  ...joint('wig', [-1, 0, 1].flatMap((column) => [0, 1, 2].map((row) => orb(0.3 - row * 0.02, ivory, [column * (0.75 + row * 0.12), 7.75 - row * 0.55 - Math.abs(column) * 0.1, -0.6 + row * 0.1])))),
  ...joint('head', [
    rock(0.85, gown, [0, 7.65, 0], [1, 0.95, 1.05]),
    part(cone(0.85, 1.7, 4), beak, { at: [0, 7.75, 1.55], turn: [Math.PI / 2 + 0.1, 0, 0], stretch: [1.15, 1, 1.25] }),
    part(cone(0.55, 1.8, 4), beak, { at: [0, 7.3, 2.85], turn: [Math.PI / 2 + 0.55, 0, 0], stretch: [1.15, 1, 1.2] }),
    spike([0, 7, 3.45], [0, 5.9, 3.55], 0.3, ivory),
    part(cone(0.35, 2, 4), beakDark, { at: [0, 7.05, 1.6], turn: [Math.PI / 2 + 0.28, 0, 0], stretch: [0.7, 1, 0.8] }),
    part(arc(1.05, 0.34, Math.PI, 9), ivory, { at: [0, 8.25, 0.85], turn: [0, Math.PI / 2, 0] }),
    block([0.3, 0.3, 1.5], beakDark, [0, 8.35, 0.8], [0.12, 0, 0]),
    ...bothSides((side) => [
      orb(0.3, ivory, mirror(side, [0.62, 7.95, 0.62]), [0.7, 1, 1]),
      orb(0.17, fly, mirror(side, [0.8, 7.96, 0.72]), [1, 1, 1], 3.2),
      block([0.14, 0.14, 0.8], char, mirror(side, [0.72, 8.32, 0.55]), [0.3, 0, side * 0.2]),
    ]),
  ]),
  ...joint('gavel', [
    limb([4.1, 4.3, 1], [4.15, 7, 0.95], 0.11, 0.11, beakDark),
    part(tube(0.45, 0.45, 1.3, 8), beakDark, { at: [4.15, 7.2, 0.95], turn: [0, 0, Math.PI / 2] }),
    ...[-0.55, 0.55].map((x) => part(tube(0.5, 0.5, 0.18, 8), gold, { at: [4.15 + x, 7.2, 0.95], turn: [0, 0, Math.PI / 2], glow: 1.7 })),
  ]),
]

export const look: Creature = { build: hornbillJudge, gait: { style: 'lumber', height: 0.35 }, burst: { colour: gold, glow: 2 }, rig }
