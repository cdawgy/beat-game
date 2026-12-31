import { bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const violet = '#c05af0'
const teal = '#2fd0c8'
const blue = '#5a7bff'
const shadow = '#54399c'
const shadowDeep = '#1d1440'
const bark = '#8a5a48'
const barkDark = '#5c3a3c'
const stagHide = '#8a5f8f'
const stagDark = '#4c3060'

const wisp = () => [
  orb(0.34, teal, [0, 0.55, 0], [1, 1, 1], 1.9),
  part(cone(0.3, 0.85, 5), teal, { at: [0, 1.05, -0.15], turn: [-0.35, 0, 0], glow: 1.5 }),
  spike([-0.2, 0.7, -0.05], [-0.42, 1.2, -0.3], 0.15, blue, 1.8),
  spike([0.2, 0.7, -0.05], [0.45, 1.1, -0.25], 0.14, violet, 1.6),
  ...[-1, 1].map((side) => block([0.11, 0.18, 0.08], shadowDeep, mirror(side, [0.13, 0.66, 0.32]))),
  orb(0.09, violet, [-0.55, 0.45, -0.2], [1, 1, 1], 2.4),
  orb(0.07, teal, [0.5, 0.25, 0.1], [1, 1, 1], 2.4),
]

const shade = () => [
  part(cone(0.7, 1.55, 7), shadow, { at: [0, 0.95, 0] }),
  orb(0.46, shadow, [0, 1.75, 0]),
  part(cone(0.36, 0.85, 5), violet, { at: [0, 2.1, -0.38], turn: [-0.85, 0, 0] }),
  orb(0.32, shadowDeep, [0, 1.73, 0.27]),
  ...eyes('#f08cff', 0.13, 1.8, 0.57, 0.14, 3.4),
  band(0.66, 0.05, violet, [0, 0.35, 0], 1.7),
  ...bothSides((side) => [
    limb(mirror(side, [0.35, 1.45, 0]), mirror(side, [0.95, 1.05, 0.6]), 0.2, 0.1, shadow),
    ...[-0.14, 0.14].map((spread) => spike(mirror(side, [0.95, 1.05, 0.6]), mirror(side, [1.05 + spread, 0.75, 1.15]), 0.07, violet, 2)),
    spike(mirror(side, [0.3, 0.4, -0.2]), mirror(side, [0.55, -0.15, -0.6]), 0.16, shadowDeep),
  ]),
]

const antler = (side: number) => [
  limb(mirror(side, [0.22, 2.75, 1.3]), mirror(side, [0.95, 3.35, 0.95]), 0.11, 0.08, teal, 1.7),
  limb(mirror(side, [0.95, 3.35, 0.95]), mirror(side, [1.25, 4.1, 0.55]), 0.08, 0.02, teal, 1.9),
  spike(mirror(side, [0.6, 3.05, 1.12]), mirror(side, [0.6, 3.75, 1.5]), 0.08, teal, 1.9),
  spike(mirror(side, [1, 3.4, 0.92]), mirror(side, [1.75, 3.65, 1.1]), 0.08, teal, 1.9),
]

const direStag = () => [
  orb(0.68, stagHide, [0, 1.45, -0.35], [0.9, 0.9, 1.6]),
  orb(0.62, stagDark, [0, 1.6, 0.4], [1.05, 1.05, 0.95]),
  limb([0, 1.75, 0.7], [0, 2.45, 1.3], 0.34, 0.24, stagHide),
  orb(0.34, stagHide, [0, 2.55, 1.4], [0.95, 0.9, 1.1]),
  limb([0, 2.5, 1.55], [0, 2.3, 2.05], 0.22, 0.14, stagDark),
  ...eyes('#7dfcff', 0.23, 2.65, 1.71, 0.14, 3.2),
  ...[-0.8, -0.35, 0.1].map((z) => spike([0, 1.95, z], [0, 2.45, z - 0.4], 0.14, violet, 1.3)),
  spike([0, 1.6, -1.35], [0, 2, -1.75], 0.2, violet),
  ...bothSides((side) => [
    ...antler(side),
    limb(mirror(side, [0.42, 1.35, 0.5]), mirror(side, [0.55, 0.02, 0.75]), 0.18, 0.09, stagDark),
    limb(mirror(side, [0.42, 1.3, -1]), mirror(side, [0.55, 0.02, -1.15]), 0.18, 0.09, stagDark),
  ]),
]

const thornWitch = () => [
  part(cone(0.75, 1.6, 7), shadow, { at: [0, 0.8, 0] }),
  band(0.7, 0.07, teal, [0, 0.14, 0], 1.3),
  orb(0.34, '#b8e0a0', [0, 1.75, 0.1]),
  ...eyes('#ffd24a', 0.13, 1.8, 0.4, 0.1),
  spike([0, 1.72, 0.35], [0, 1.6, 0.75], 0.09, '#8fc078'),
  part(tube(0.95, 1.05, 0.09, 9), violet, { at: [0, 2.02, 0], turn: [-0.12, 0, 0.08] }),
  part(cone(0.46, 1.15, 6), violet, { at: [0, 2.6, -0.12], turn: [-0.28, 0, 0] }),
  spike([0, 3.05, -0.25], [0.45, 3.2, -0.65], 0.13, violet),
  band(0.43, 0.08, teal, [0, 2.15, 0], 1.5),
  ...[-0.4, 0.4].map((x) => spike([x * 0.8, 1.2, -0.2], [x * 2.2, 1.9, -0.6], 0.12, barkDark)),
  limb([0.35, 1.3, 0.1], [0.95, 1.2, 0.45], 0.14, 0.1, shadow),
  limb([0.95, 0.1, 0.45], [1.05, 2.6, 0.55], 0.08, 0.07, bark),
  ...ringOf(3, (angle) => spike([1.05, 2.6, 0.55], [1.05 + Math.sin(angle) * 0.4, 3.05, 0.55 + Math.cos(angle) * 0.4], 0.07, bark)),
  orb(0.26, teal, [1.05, 2.98, 0.55], [1, 1, 1], 2.6),
]

const treant = () => [
  part(tube(0.75, 1.05, 2.4, 7), bark, { at: [0, 1.9, 0] }),
  ...ringOf(5, (angle) => limb([Math.sin(angle) * 0.6, 1, Math.cos(angle) * 0.6], [Math.sin(angle) * 1.65, 0.05, Math.cos(angle) * 1.65], 0.38, 0.12, barkDark)),
  block([1.1, 0.25, 0.35], barkDark, [0, 2.85, 0.85]),
  ...eyes('#7dfcff', 0.34, 2.62, 1, 0.3, 3.4),
  block([0.6, 0.35, 0.2], shadowDeep, [0, 1.9, 0.9]),
  block([0.34, 0.14, 0.12], teal, [0, 1.85, 1], [0, 0, 0], 2.4),
  ...bothSides((side) => [
    limb(mirror(side, [0.65, 2.6, 0]), mirror(side, [2, 2.35, 0.45]), 0.36, 0.26, bark),
    limb(mirror(side, [2, 2.35, 0.45]), mirror(side, [2.35, 0.95, 1.2]), 0.28, 0.22, bark),
    ...[-0.3, 0.05, 0.4].map((spread) => spike(mirror(side, [2.35, 1, 1.2]), mirror(side, [2.35 + spread, 0.35, 1.9 - Math.abs(spread)]), 0.13, barkDark)),
    spike(mirror(side, [1.6, 2.45, 0.3]), mirror(side, [2.1, 3.4, 0]), 0.14, barkDark),
    rock(0.7, violet, mirror(side, [1.1, 3.45, -1])),
    rock(0.42, blue, mirror(side, [2.15, 3.45, -0.2])),
  ]),
  rock(1.15, teal, [0, 3.75, -1.15], [1.1, 0.8, 1]),
  rock(0.72, blue, [0.3, 3.45, -1.9]),
  rock(0.55, violet, [-0.25, 4.25, -0.95]),
  ...ringOf(5, (angle) => orb(0.11, '#f08cff', [Math.sin(angle) * 1.2, 4.25 - Math.abs(Math.sin(angle)) * 0.4, -1.15 + Math.cos(angle) * 0.9], [1, 1, 1], 2.6)),
]

export const wood = {
  swarmling: { build: wisp, gait: { style: 'hover', height: 0.35, elevation: 0.35 } },
  footman: { build: shade, gait: { style: 'hover', height: 0.2, elevation: 0.3 }, isGhostly: true },
  charger: { build: direStag, gait: { style: 'gallop', height: 0.7 }, scale: 0.92 },
  shooter: { build: thornWitch, gait: { style: 'hover', height: 0.2, elevation: 0.15 } },
  crusher: { build: treant, gait: { style: 'lumber', height: 0.3 } },
} satisfies Partial<Record<EnemyRole, Creature>>
