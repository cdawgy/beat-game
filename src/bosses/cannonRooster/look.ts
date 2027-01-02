import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const iron = '#56648c'
const ironLight = '#8a9cc4'
const ironDark = '#343c60'
const bronze = '#d89838'
const darkBronze = '#7a4a2c'
const gold = '#ffd040'
const aqua = '#3ff0d0'
const orange = '#ff8c2a'
const magenta = '#e858c0'
const violet = '#8a58d8'

const barrel = (angle: number, rise: number) => {
  const from: [number, number, number] = [Math.sin(angle) * 0.8, 4.2, -1.6]
  const to: [number, number, number] = [Math.sin(angle) * (3.4 + rise), 4.6 + Math.cos(angle) * (2.8 + rise), -3.8 - Math.cos(angle) * 0.4]
  const share = (at: number): [number, number, number] => [from[0] + (to[0] - from[0]) * at, from[1] + (to[1] - from[1]) * at, from[2] + (to[2] - from[2]) * at]
  return [
    limb(from, to, 0.34, 0.48, darkBronze, 1, 7),
    limb(share(0.42), share(0.5), 0.52, 0.52, ironDark, 1, 7),
    limb(share(0.9), share(1.03), 0.6, 0.6, gold, 1.2, 7),
    limb(share(1.02), share(1.06), 0.32, 0.32, orange, 2.6, 7),
  ]
}

const rooster = () => [
  ...bothSides((side) => [
    ...joint(sided('leg', side), [
      limb(mirror(side, [0.85, 2.6, 0]), mirror(side, [1.2, 1.3, -0.45]), 0.42, 0.26, ironDark),
      limb(mirror(side, [1.2, 1.3, -0.45]), mirror(side, [1.3, 0.25, 0.2]), 0.22, 0.2, bronze),
      ...[-0.55, 0, 0.55].map((spread) => limb(mirror(side, [1.3, 0.28, 0.2]), mirror(side, [1.3 + spread, 0.08, 1.3]), 0.18, 0.08, bronze)),
      spike(mirror(side, [1.3, 0.28, 0.1]), mirror(side, [1.4, 0.15, -0.8]), 0.16, gold),
      spike(mirror(side, [1.35, 1, -0.3]), mirror(side, [2.1, 1.25, -0.8]), 0.17, gold, 1.4),
    ]),
    ...joint(sided('wing', side), [
      sheet([mirror(side, [1.5, 4.2, 0.9]), mirror(side, [3.6, 4.3, -0.2]), mirror(side, [2.6, 3.2, -0.3]), mirror(side, [3.2, 2.7, -1.4]), mirror(side, [1.7, 2.7, -1])], violet),
      sheet([mirror(side, [1.55, 4.3, 0.8]), mirror(side, [3.75, 3.8, -1.2]), mirror(side, [2.4, 3.6, -0.9]), mirror(side, [2.7, 3, -2.2]), mirror(side, [1.6, 3.2, -1.2])], aqua, 1.2),
      limb(mirror(side, [1.4, 4.2, 0.9]), mirror(side, [3.6, 4.32, -0.2]), 0.3, 0.1, ironLight),
      rock(0.7, iron, mirror(side, [1.55, 4.05, 0.5])),
    ]),
  ]),
  rock(2, iron, [0, 3.4, -0.3], [0.95, 0.95, 1.15]),
  rock(1.35, ironLight, [0, 3.2, 0.9], [0.95, 1.05, 0.9]),
  part(arc(1.7, 0.16, Math.PI * 2, 12), bronze, { at: [0, 3.4, -0.4] }),
  ...ringOf(6, (angle) => orb(0.16, gold, [Math.sin(angle) * 1.5, 3.4 + Math.cos(angle) * 1.5, 1.05], [1, 1, 1], 1.5)),
  ...joint('neck', [limb([0, 4.2, 1.1], [0, 8.4, 1.4], 0.85, 0.55, iron, 1, 7)]),
  ...joint('head', [
    ...ringOf(10, (angle) => spike([Math.sin(angle) * 0.55, 5.3, 1.55 + Math.cos(angle) * 0.4], [Math.sin(angle) * 1.4, 4.25, 1.3 + Math.cos(angle) * 1.15], 0.3, gold, 1.15)),
    rock(0.8, ironLight, [0, 6.3, 2.05], [0.95, 1, 1.05]),
    part(cone(0.42, 1.35, 4), gold, { at: [0, 6.2, 3.25], turn: [1.7, 0, 0] }),
    block([0.35, 0.16, 0.8], bronze, [0, 5.85, 2.95], [0.3, 0, 0]),
    ...bothSides((side) => [
      block([0.14, 0.34, 0.34], '#fff4a0', mirror(side, [0.68, 6.45, 2.45]), [0, side * 0.5, 0], 3.2),
      block([0.2, 0.16, 0.6], ironDark, mirror(side, [0.68, 6.75, 2.45]), [0.3, side * 0.5, 0]),
      orb(0.28, magenta, mirror(side, [0.3, 5.45, 2.65]), [0.8, 1.6, 0.8], 1.2),
    ]),
    ...[[0.95, 0.75], [0.4, 1.05], [-0.25, 1.05], [-0.85, 0.9]].map(([x, height]) => spike([0, 6.9, x + 1.1], [0, 6.9 + height * 1.3, x + 0.75], 0.45, orange, 1.4, 4)),
  ].map((piece) => piece.translate(0, 2.4, -0.5))),
  ...joint('tail', [-1.55, -0.95, -0.32, 0.32, 0.95, 1.55].flatMap((angle) => barrel(angle, Math.abs(angle) < 0.5 ? 0.4 : 0))),
  ...joint('bigBarrel', barrel(0, 0.9)),
]

export const look: Creature = { build: rooster, gait: { style: 'stomp', height: 0.4 }, burst: { colour: orange, glow: 2 }, rig }
