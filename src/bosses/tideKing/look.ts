import type { Creature } from '../../scene/creatures/creature'
import { cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, eyes, limb, mirror, orb, ringOf, sheet, spike } from '../../scene/creatures/shapes'

const water = '#2a9ae0'
const waterDeep = '#1c5ab8'
const foam = '#c8fff4'
const bone = '#f4f0d0'
const gold = '#ffd24a'
const acid = '#b4ff30'

const tideKing = () => [
  ...joint('wave', [
    part(cone(2.6, 2.4, 9), waterDeep, { at: [0, 1.2, 0] }),
    ...ringOf(9, (angle) => spike([Math.sin(angle) * 2.1, 0.3, Math.cos(angle) * 2.1], [Math.sin(angle) * 3, 1.5, Math.cos(angle) * 3], 0.45, foam, 1.1)),
  ]),
  part(tube(1.55, 0.8, 2.6, 8), water, { at: [0, 3.4, 0] }),
  ...joint('ribs', [
    limb([0, 2.2, 0.4], [0, 4.7, 0.55], 0.22, 0.22, bone),
    ...[3, 3.55, 4.1].flatMap((y) => [-1, 1].map((side) => limb(mirror(side, [0.1, y, 1.05]), mirror(side, [1.25, y + 0.35, 0.55]), 0.16, 0.08, bone))),
    orb(0.5, acid, [0, 3.7, 0.75], [1, 1.2, 0.7], 2.6),
  ]),
  ...joint('head', [
    orb(0.9, bone, [0, 5.75, 0.3], [1, 1, 0.95]),
    block([0.75, 0.4, 0.55], bone, [0, 4.95, 0.75]),
    ...[-0.24, 0, 0.24].map((x) => block([0.12, 0.2, 0.08], '#102040', [x, 4.95, 1.05])),
    ...eyes(acid, 0.36, 5.85, 1.12, 0.34, 3.6),
  ]),
  ...joint('crown', [
    band(0.85, 0.18, gold, [0, 6.45, 0.25], 1.3),
    ...ringOf(7, (angle) => spike([Math.sin(angle) * 0.85, 6.45, Math.cos(angle) * 0.85 + 0.25], [Math.sin(angle) * 1.35, 7.9, Math.cos(angle) * 1.35 + 0.25], 0.22, gold, 1.5)),
  ]),
  ...[-1, 1].flatMap((side) => [
    orb(0.95, waterDeep, mirror(side, [1.85, 4.6, 0])),
    spike(mirror(side, [1.9, 5.1, -0.1]), mirror(side, [3.2, 6.6, -0.5]), 0.4, bone),
    ...joint(sided('arm', side), [
      limb(mirror(side, [2.2, 4.4, 0.1]), mirror(side, [3.3, 3, 0.7]), 0.55, 0.45, water),
      limb(mirror(side, [3.3, 3, 0.7]), mirror(side, [3.3, 2.3, 2]), 0.45, 0.65, water),
      orb(0.7, foam, mirror(side, [3.3, 2.25, 2.15])),
      ...[-0.35, 0, 0.35].map((spread) => spike(mirror(side, [3.3 + spread, 2.15, 2.5]), mirror(side, [3.3 + spread * 1.9, 1.7, 3.4]), 0.18, bone)),
    ]),
    ...joint('cloak', [sheet([mirror(side, [1.2, 4.8, -0.8]), mirror(side, [3.8, 5.8, -1.9]), mirror(side, [3, 3.6, -1.8]), mirror(side, [3.6, 1.6, -2]), mirror(side, [1.4, 2.4, -1.4])], waterDeep, 1.2)]),
  ]),
  ...joint('trident', [
    limb([3.3, 0.2, 2], [3.3, 7.4, 2], 0.14, 0.14, gold),
    block([1.5, 0.2, 0.2], gold, [3.3, 7.4, 2], [0, 0, 0], 1.2),
    ...[-0.65, 0, 0.65].map((x) => spike([3.3 + x, 7.4, 2], [3.3 + x * 1.1, x ? 8.5 : 8.9, 2], 0.2, acid, 2)),
  ]),
]

export const look: Creature = { build: tideKing, gait: { style: 'hover', height: 0.25 }, scale: 1, burst: { colour: '#b4ff60', glow: 1.8 }, rig }
