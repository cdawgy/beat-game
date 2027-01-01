import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, sheet, spike } from '../../scene/creatures/shapes'

const gold = '#ffc82e'
const robe = '#6a37a8'
const robeDark = '#43237a'
const soulGreen = '#5dff9b'
const bone = '#e4e0c8'

const soulSkull = (at: [number, number, number]) => {
  const [x, y, z] = at
  return [
    orb(0.4, bone, at, [1, 1, 1], 1.2),
    ...[-1, 1].map((side) => block([0.15, 0.12, 0.08], soulGreen, [x + side * 0.15, y + 0.05, z + 0.34], [0, 0, 0], 3.4)),
    spike([x, y, z - 0.25], [x, y + 0.5, z - 1.1], 0.3, soulGreen, 1.7),
  ]
}

const lich = () => [
  part(cone(1.9, 3.9, 9), robe, { at: [0, 2, 0] }),
  part(tube(0.9, 1.35, 0.7, 9), robeDark, { at: [0, 3.4, 0] }),
  band(1.72, 0.14, soulGreen, [0, 0.45, 0], 1.6),
  band(1.02, 0.15, gold, [0, 3.65, 0], 1.3),
  block([0.3, 2.6, 0.12], gold, [0, 2, 1.25], [-0.45, 0, 0]),
  orb(0.42, soulGreen, [0, 3.05, 1.25], [1, 1.2, 0.7], 3),
  ...joint('head', [
    orb(0.75, bone, [0, 4.4, 0.2], [1, 1, 1], 1.15),
    block([0.5, 0.28, 0.45], bone, [0, 3.8, 0.55]),
    band(0.66, 0.13, gold, [0, 4.95, -0.25], 1.3),
    ...ringOf(7, (angle) => spike([Math.sin(angle) * 0.66, 4.95, Math.cos(angle) * 0.66 - 0.25], [Math.sin(angle) * 1.05, 6.25, Math.cos(angle) * 1.05 - 0.25], 0.17, gold, 1.35)),
    orb(0.2, soulGreen, [0, 5.05, 0.85], [1, 1, 1], 3.2),
  ]),
  ...joint('cloak', [sheet([[0, 3.9, -0.6], [-1.8, 5.6, -0.9], [-1.5, 4, -1], [-2.7, 3.9, -1.2], [-1.6, 3, -1], [-2, 0.4, -2], [0, 0.6, -2.3], [2, 0.4, -2], [1.6, 3, -1], [2.7, 3.9, -1.2], [1.5, 4, -1], [1.8, 5.6, -0.9]], robeDark, 1.2)]),
  ...bothSides((side) => [
    ...joint('head', [block([0.28, 0.24, 0.14], soulGreen, mirror(side, [0.27, 4.48, 0.86]), [0, 0, side * 0.35], 3.6)]),
    spike(mirror(side, [0.9, 3.6, 0]), mirror(side, [2.4, 4.9, -0.2]), 0.42, bone),
    spike(mirror(side, [1, 3.5, -0.3]), mirror(side, [2.6, 3.95, -0.9]), 0.3, bone),
    ...joint(sided('arm', side), [limb(mirror(side, [0.9, 3.4, 0]), mirror(side, [2.1, 2.9, 0.85]), 0.3, 0.45, robe), ...[-0.18, 0.06, 0.3].map((spread) => spike(mirror(side, [2.1, 2.9, 0.85]), mirror(side, [2.3 + spread, 2.6, 1.6]), 0.09, bone))]),
    ...joint(sided('skull', side), soulSkull(mirror(side, [3.1, 3.6, -0.4]))),
  ]),
  ...joint('skullBack', soulSkull([0, 5.6, -1.9])),
  ...joint('staff', [
    limb([2.3, 0.2, 0.9], [2.2, 6, 0.9], 0.13, 0.13, '#8a6a3c'),
    band(0.75, 0.13, gold, [2.2, 6.3, 0.9], 1.4),
    orb(0.52, soulGreen, [2.2, 6.3, 0.9], [1, 1, 1], 3.2),
    ...ringOf(4, (angle) => spike([2.2 + Math.sin(angle) * 0.7, 6.3, 0.9 + Math.cos(angle) * 0.7], [2.2 + Math.sin(angle) * 1.25, 6.9, 0.9 + Math.cos(angle) * 1.25], 0.14, gold, 1.5)),
  ]),
]

export const look: Creature = { build: lich, gait: { style: 'hover', height: 0.3, elevation: 0.2 }, scale: 1.3, burst: { colour: '#8dffcf', glow: 1.7 }, rig }
