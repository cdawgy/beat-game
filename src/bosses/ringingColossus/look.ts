import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, rock, spike } from '../../scene/creatures/shapes'

const bronze = '#d8943c'
const brass = '#ffc45a'
const slate = '#6b7890'
const slateDark = '#3c4458'
const orange = '#ff8a24'
const rope = '#c8a870'
const glow = '#fff27a'

const ringingColossus = () => [
  rock(1.6, slate, [0, 3.5, 0], [1.2, 1, 0.9]),
  rock(1.0, slateDark, [0, 2.2, 0], [1.1, 0.8, 0.9]),
  block([2.6, 0.45, 1.5], slateDark, [0, 4.55, 0]),
  ...joint('bell', [
    part(tube(0.9, 1.6, 1.8, 10), bronze, { at: [0, 5.8, 0.1], glow: 1.15 }),
    part(cone(0.9, 0.55, 10), brass, { at: [0, 6.98, 0.1], glow: 1.2 }),
    band(1.62, 0.18, brass, [0, 4.95, 0.1], 1.4),
    band(1.25, 0.09, brass, [0, 5.75, 0.1], 1.4),
    band(0.4, 0.12, slateDark, [0, 7.35, 0.1]),
    ...bothSides((side) => [block([0.42, 0.18, 0.12], glow, mirror(side, [0.42, 5.9, 1.38]), [0, side * 0.25, side * 0.3], 3.4)]),
  ]),
  ...joint('clapper', [
    orb(0.42, orange, [0, 4.55, 0.95], [1, 1, 1], 2.6),
    part(tube(0.28, 0.28, 0.9, 8), slateDark, { at: [0, 4.95, 1.2] }),
    orb(0.36, brass, [0, 4.45, 1.35], [1, 1, 1], 1.5),
  ]),
  ...bothSides((side) => [
    ...joint(sided('arm', side), [
      rock(0.8, slate, mirror(side, [2.1, 4.35, 0])),
      limb(mirror(side, [2.3, 4.1, 0]), mirror(side, [3.0, 2.6, 0.4]), 0.5, 0.4, slateDark),
      limb(mirror(side, [3.0, 2.6, 0.4]), mirror(side, [2.9, 1.3, 1.1]), 0.42, 0.55, slate),
    ]),
    ...joint(sided('fist', side), [
      rock(0.65, slateDark, mirror(side, [2.9, 1.1, 1.2])),
      band(0.52, 0.12, brass, mirror(side, [2.92, 1.75, 0.9]), 1.4),
    ]),
    ...joint('legs', [
      limb(mirror(side, [0.8, 1.9, 0]), mirror(side, [1.15, 0.2, 0.1]), 0.55, 0.5, slateDark),
      block([1.1, 0.45, 1.5], slate, mirror(side, [1.2, 0.22, 0.2])),
    ]),
    ...joint('bellsSmall', [
      limb(mirror(side, [2.2, 4.8, -0.2]), mirror(side, [2.3, 6.2, -0.4]), 0.08, 0.08, rope),
      part(cone(0.42, 0.65, 8), brass, { at: mirror(side, [2.3, 6.35, -0.4]), glow: 1.35 }),
    ]),
    spike(mirror(side, [1.0, 4.7, -0.5]), mirror(side, [1.8, 6.4, -1.2]), 0.28, slate),
  ]),
  ...ringOf(5, (angle) => orb(0.14, orange, [Math.sin(angle) * 1.0, 3.3 + Math.cos(angle) * 0.85, 1.35], [1, 1, 1], 2.2)),
]

export const look: Creature = { build: ringingColossus, gait: { style: 'stomp', height: 0.35 }, burst: { colour: '#ffc060', glow: 2 }, rig }
