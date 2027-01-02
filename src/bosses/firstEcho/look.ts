import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const white = '#f6f4ff'
const shade = '#b8b4d8'
const moon = '#aab8ff'
const ink = '#2a2440'
const deepRed = '#9a1c34'

const firstEcho = () => [
  part(tube(0.85, 0.6, 1.7, 7), white, { at: [0, 3.2, 0], glow: 1.15 }),
  part(tube(0.62, 0.7, 0.45, 7), shade, { at: [0, 2.25, 0] }),
  ...joint('head', [
    orb(0.62, white, [0, 4.75, 0.05], [0.95, 1.1, 0.95], 1.35),
    band(0.95, 0.09, moon, [0, 5.0, -0.35], 2),
    part(cone(0.3, 0.9, 5), white, { at: [0, 5.75, -0.15], turn: [-0.45, 0, 0], glow: 1.3 }),
  ]),
  block([0.9, 0.14, 0.1], ink, [0, 2.45, 0.66]),
  orb(0.24, deepRed, [0, 3.35, 0.82], [1, 1.3, 0.6], 2),
  ...bothSides((side) => [
    rock(0.45, shade, mirror(side, [1.05, 3.95, 0])),
    ...joint(side > 0 ? 'shieldArm' : 'bladeArm', [
      limb(mirror(side, [1.1, 3.8, 0]), mirror(side, [1.65, 2.85, 0.35]), 0.24, 0.2, white, 1.1),
      limb(mirror(side, [1.65, 2.85, 0.35]), mirror(side, [1.7, 2.1, 0.95]), 0.2, 0.17, shade),
    ]),
    ...joint(sided('leg', side), [
      limb(mirror(side, [0.35, 2.15, 0]), mirror(side, [0.55, 1.15, 0.1]), 0.3, 0.22, white),
      limb(mirror(side, [0.55, 1.15, 0.1]), mirror(side, [0.6, 0.15, 0]), 0.22, 0.18, shade),
      block([0.5, 0.26, 0.8], white, mirror(side, [0.62, 0.13, 0.15]), [0, 0, 0], 1.1),
    ]),
  ]),
  ...joint('bladeArm', [
    limb([-1.7, 2.1, 0.95], [-1.9, 4.4, 1.25], 0.1, 0.1, shade),
    block([1.0, 0.65, 0.65], moon, [-1.9, 4.5, 1.25], [0, 0, 0.15], 1.5),
  ]),
  ...joint('shieldArm', [
    part(arc(0.85, 0.09, Math.PI * 1.1, 9), white, { at: [1.75, 2.15, 1.1], turn: [0, 0, -0.55 * Math.PI], glow: 1.6 }),
    limb([1.75, 1.2, 1.1], [1.75, 3.1, 1.1], 0.02, 0.02, moon, 2),
  ]),
  ...joint('weapons', [-2.0, -1.2, -0.45, 0.45, 1.2, 2.0].flatMap((turn, index) => {
    const x = Math.sin(turn) * 2.6
    const y = 3.9 + Math.cos(turn) * 2.1
    const tip: [number, number, number] = [x * 1.38, 3.9 + (y - 3.9) * 1.55, -0.9]
    return [
      limb([x, y, -0.9], tip, 0.09, 0.07, index % 2 ? moon : white, 1.8),
      index % 2 ? orb(0.3, moon, tip, [1, 1, 1], 2.2) : spike(tip, [tip[0] * 1.15, tip[1] + Math.cos(turn) * 0.7, -0.9], 0.24, white, 1.9),
    ]
  })),
  ...joint('cloak', [sheet([[0, 4.1, -0.55], [-1.3, 3.9, -0.8], [-1.9, 0.5, -1.7], [-0.6, 1.2, -1.5], [0, 0.35, -1.9], [0.6, 1.2, -1.5], [1.9, 0.5, -1.7], [1.3, 3.9, -0.8]], shade, 1.1)]),
  ...ringOf(5, (angle) => block([0.22, 0.32, 0.03], white, [Math.sin(angle) * 2.0, 1.0 + Math.cos(angle * 2) * 0.35, Math.cos(angle) * 2.0], [angle, angle * 2, 0.4], 1.6)),
]

export const look: Creature = { build: firstEcho, gait: { style: 'hover', height: 0.15, elevation: 0.1 }, scale: 1.1, burst: { colour: '#ffffff', glow: 2.2 }, rig }
