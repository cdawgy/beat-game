import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, sheet, spike } from '../../scene/creatures/shapes'

const gown = '#4a1c5c'
const gownDark = '#2a1038'
const flame = '#ff9a1a'
const gold = '#ffc83c'
const ash = '#4c4458'
const face = '#f4ecde'

const dancer = () => [
  ...joint('gown', [
    part(cone(1.75, 2.4, 10), gown, { at: [0, 2.1, 0] }),
    band(1.62, 0.15, gold, [0, 1.05, 0], 1.4),
  ]),
  ...joint('hem', ringOf(8, (angle) => spike([Math.sin(angle) * 1.45, 1.25, Math.cos(angle) * 1.45], [Math.sin(angle) * 2.15, 1.85, Math.cos(angle) * 2.15], 0.32, flame, 2))),
  limb([-0.3, 1.3, 0], [-0.3, 0.15, 0.1], 0.14, 0.09, gownDark),
  limb([0.3, 1.4, 0], [1, 0.8, 0.9], 0.14, 0.09, gownDark),
  part(tube(0.5, 0.36, 1.2, 8), gownDark, { at: [0, 3.55, 0] }),
  band(0.45, 0.1, gold, [0, 3.05, 0], 1.4),
  orb(0.2, flame, [0, 3.7, 0.45], [1, 1.2, 0.7], 3),
  part(cone(0.95, 0.55, 9), face, { at: [0, 4.2, 0], turn: [Math.PI, 0, 0] }),
  ...joint('head', [
    orb(0.48, face, [0, 4.75, 0.05], [1, 1.1, 1]),
    orb(0.5, ash, [0, 4.95, -0.18], [1.05, 1, 0.95]),
  ]),
  ...joint('crown', [
    band(0.46, 0.11, gold, [0, 5.25, 0], 1.6),
    ...ringOf(6, (angle) => spike([Math.sin(angle) * 0.46, 5.25, Math.cos(angle) * 0.46], [Math.sin(angle) * 0.82, 6.15, Math.cos(angle) * 0.82], 0.15, gold, 1.7)),
    orb(0.17, flame, [0, 5.6, 0], [1, 1.6, 1], 3.2),
  ]),
  ...bothSides((side) => [
    ...joint('head', [block([0.16, 0.09, 0.08], flame, mirror(side, [0.18, 4.82, 0.5]), [0, 0, side * 0.3], 3)]),
    ...joint(sided('arm', side), [orb(0.32, gown, mirror(side, [0.62, 4, 0]))]),
  ]),
  ...joint('armLeft', [
    limb([-0.65, 4, 0], [-1.7, 4.7, 0.2], 0.16, 0.11, ash),
    limb([-1.7, 4.7, 0.2], [-1.3, 5.7, 0.4], 0.11, 0.08, face),
  ]),
  ...joint('armRight', [
    limb([0.65, 4, 0], [1.6, 3.4, 0.5], 0.16, 0.11, ash),
    limb([1.6, 3.4, 0.5], [2.4, 3.8, 0.9], 0.11, 0.08, face),
  ]),
  ...joint('cape', [sheet([[0, 4, -0.4], [-1.5, 3.3, -1.3], [-1.9, 1.2, -2.1], [-0.4, 1.8, -2.4], [0.5, 0.9, -2.2], [1.8, 1.6, -1.9], [1.3, 3.4, -1.2]], flame, 1.2)]),
]

export const look: Creature = { build: dancer, gait: { style: 'hover', height: 0.35, elevation: 0.05 }, scale: 1.05, burst: { colour: '#ffb040', glow: 1.8 }, rig }
