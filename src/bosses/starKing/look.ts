import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const robe = '#f4ecd8'
const robeShade = '#b8ae98'
const night = '#17121f'
const gold = '#ffc83c'
const white = '#fff6c8'
const skin = '#e0c0a0'

const longPoint = (index: number) => (index % 2 ? 'pointsOdd' : 'crown')

const starKing = () => [
  part(cone(1.35, 2.2, 8), robe, { at: [0, 1.15, 0] }),
  band(1.24, 0.14, gold, [0, 0.3, 0], 1.3),
  block([0.34, 1.8, 0.12], night, [0, 1.25, 0.88], [-0.5, 0, 0]),
  part(tube(0.55, 0.8, 0.6, 8), robeShade, { at: [0, 2.2, 0] }),
  orb(0.55, skin, [0, 2.85, 0.1]),
  part(cone(0.45, 0.8, 6), robeShade, { at: [0, 2.45, 0.5], turn: [Math.PI, 0, 0] }),
  ...joint('cloak', [sheet([[0, 2.45, -0.5], [-1.5, 2.3, -0.9], [-2.1, 0.15, -2], [0, 0.3, -2.6], [2.1, 0.15, -2], [1.5, 2.3, -0.9]], night)]),
  ...joint('crown', [
    part(tube(2, 1.15, 0.9, 6), gold, { at: [0, 3.95, 0], glow: 1.15 }),
    band(1.3, 0.16, white, [0, 3.55, 0], 2),
    ...ringOf(6, (angle) => spike([Math.sin(angle + 0.52) * 1.4, 4.3, Math.cos(angle + 0.52) * 1.4], [Math.sin(angle + 0.52) * 1.7, 5.6, Math.cos(angle + 0.52) * 1.7], 0.3, white, 2.2)),
  ]),
  ...ringOf(6, (angle, index) => joint(longPoint(index), [
    spike([Math.sin(angle) * 1.8, 4.2, Math.cos(angle) * 1.8], [Math.sin(angle) * 2.9, 6.9, Math.cos(angle) * 2.9], 0.5, gold, 1.35),
    orb(0.26, white, [Math.sin(angle) * 2.9, 6.95, Math.cos(angle) * 2.9], [1, 1.3, 1], 3),
  ])).flat(),
  ...joint('heart', [rock(0.85, white, [0, 5.4, 0], [1, 1.2, 1], 2.8)]),
  ...bothSides((side) => [
    block([0.15, 0.1, 0.08], night, mirror(side, [0.2, 2.92, 0.62]), [0, 0, side * -0.3]),
    ...joint(sided('arm', side), [
      limb(mirror(side, [0.6, 2.2, 0]), mirror(side, [1.3, 1.5, 0.6]), 0.24, 0.3, robe),
      orb(0.17, skin, mirror(side, [1.35, 1.42, 0.7])),
    ]),
    ...joint(sided('starNear', side), [rock(0.3, white, mirror(side, [2.5, 2.5, 0.5]), [1, 1, 1], 2.4)]),
    ...joint(sided('starFar', side), [rock(0.2, gold, mirror(side, [3, 1.4, -0.6]), [1, 1, 1], 2.4)]),
  ]),
]

export const look: Creature = { build: starKing, gait: { style: 'hover', height: 0.25, elevation: 0.2 }, scale: 1.15, burst: { colour: '#fff0b0', glow: 2 }, rig }
