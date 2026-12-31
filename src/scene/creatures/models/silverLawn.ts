import type { EnemyRole } from '../../../world/state'
import type { Creature } from '../creature'
import { arc, bothSides, cone, part, tube } from '../parts'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'

const silver = '#c8d0f0'
const white = '#f4f6ff'
const pink = '#ff8ad8'
const gold = '#ffd070'
const lilac = '#b09aff'
const steel = '#8890b8'
const night = '#34365c'
const hide = '#e0a878'
const moss = '#8ed0c0'

const glitterMoth = () => [
  ...bothSides((side) => [
    sheet([mirror(side, [0.08, 0.9, 0.1]), mirror(side, [0.55, 1.05, 0.65]), mirror(side, [1.05, 1.05, 0.45]), mirror(side, [0.75, 0.95, -0.02])], white, 1.3),
    sheet([mirror(side, [0.08, 0.88, -0.1]), mirror(side, [0.75, 0.95, -0.15]), mirror(side, [0.65, 0.95, -0.72]), mirror(side, [0.2, 0.9, -0.5])], pink, 1.4),
    orb(0.1, gold, mirror(side, [0.68, 1.07, 0.42]), [1, 0.4, 1], 2.2),
    spike(mirror(side, [0.08, 1.02, 0.35]), mirror(side, [0.34, 1.35, 0.7]), 0.035, silver, 1.6),
  ]),
  orb(0.17, lilac, [0, 0.9, 0.18]),
  orb(0.19, steel, [0, 0.85, -0.2], [0.8, 0.8, 1.6]),
  ...eyes(gold, 0.09, 0.97, 0.33, 0.08),
]

const silverDancer = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.16, 0.7, 0]), mirror(side, [0.26, 0.05, side * 0.2]), 0.11, 0.07, night),
    block([0.18, 0.1, 0.34], white, mirror(side, [0.26, 0.05, side * 0.26])),
  ]),
  part(cone(0.82, 0.55, 9), silver, { at: [0, 0.82, 0], glow: 1.1 }),
  part(arc(0.74, 0.05, Math.PI * 2, 9), pink, { at: [0, 0.6, 0], turn: [Math.PI / 2, 0, 0], glow: 1.8 }),
  part(tube(0.26, 0.18, 0.6, 6), lilac, { at: [0, 1.3, 0] }),
  orb(0.27, hide, [0, 1.8, 0.03]),
  orb(0.3, white, [0, 1.92, -0.1], [1, 0.85, 1]),
  orb(0.17, white, [0, 2.0, -0.45]),
  ...eyes(night, 0.1, 1.82, 0.27, 0.07, 1),
  limb([-0.24, 1.5, 0], [-0.65, 2.0, 0.1], 0.08, 0.06, hide),
  limb([-0.65, 2.0, 0.1], [-0.6, 2.55, 0.15], 0.06, 0.05, hide),
  orb(0.13, gold, [-0.6, 2.62, 0.15], [1, 1, 1], 2),
  limb([0.24, 1.45, 0], [0.9, 1.2, 0.25], 0.08, 0.05, hide),
  orb(0.11, pink, [0.95, 1.18, 0.27], [1, 1, 1], 1.8),
]

const rollerFaun = () => [
  ...bothSides((side) => [
    ...[0.75, -0.85].flatMap((z) => [
      part(tube(0.24, 0.24, 0.16, 8), pink, { at: mirror(side, [0.45, 0.24, z]), turn: [0, 0, Math.PI / 2], glow: 1.5 }),
      block([0.24, 0.14, 0.55], silver, mirror(side, [0.45, 0.48, z])),
      limb(mirror(side, [0.45, 0.55, z]), mirror(side, [0.3, 1.05, z * 0.6]), 0.11, 0.17, hide),
    ]),
    limb(mirror(side, [0.3, 1.5, 0.75]), mirror(side, [0.7, 1.05, -0.2]), 0.11, 0.08, hide),
    spike(mirror(side, [0.18, 1.95, 1.3]), mirror(side, [0.5, 2.15, 0.6]), 0.13, gold, 1.5),
    sheet([mirror(side, [0.25, 1.55, 0.4]), mirror(side, [0.7, 1.45, -0.9]), mirror(side, [0.3, 1.4, -0.6])], pink, 1.3),
  ]),
  rock(0.55, '#c08a60', [0, 1.15, -0.45], [0.85, 0.75, 1.4]),
  part(tube(0.34, 0.42, 1.0, 6), lilac, { at: [0, 1.38, 0.45], turn: [1.15, 0, 0] }),
  orb(0.32, hide, [0, 1.7, 1.12]),
  spike([0, 1.55, 1.3], [0, 1.2, 1.6], 0.16, white),
  ...eyes(night, 0.13, 1.76, 1.42, 0.09, 1),
  spike([0, 1.3, -1.15], [0, 1.85, -1.6], 0.2, white, 1.2),
]

const mirrorArcher = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.14, 0.9, 0]), mirror(side, [0.3, 0.05, 0]), 0.09, 0.05, steel),
    block([0.16, 0.08, 0.3], white, mirror(side, [0.3, 0.04, 0.08])),
  ]),
  part(tube(0.24, 0.15, 0.75, 6), night, { at: [0, 1.25, 0] }),
  block([0.3, 0.3, 0.1], silver, [0, 1.38, 0.2], [0, 0, Math.PI / 4], 1.4),
  orb(0.24, white, [0, 1.82, 0]),
  ...eyes(pink, 0.09, 1.84, 0.23, 0.08),
  spike([0, 1.98, 0], [0, 2.45, -0.25], 0.14, silver, 1.2),
  part(arc(1.0, 0.07, Math.PI, 10), gold, { at: [0, 1.35, 0.45], turn: [Math.PI / 2, 0, 0], glow: 1.6 }),
  block([1.98, 0.02, 0.02], white, [0, 1.35, 0.45], [0, 0, 0], 2),
  limb([0, 1.35, 0.2], [0, 1.35, 1.75], 0.035, 0.035, white, 1.8),
  spike([0, 1.35, 1.7], [0, 1.35, 2.1], 0.12, pink, 2.4),
  limb([-0.22, 1.5, 0], [-0.15, 1.35, 1.0], 0.07, 0.05, silver),
  limb([0.22, 1.5, 0], [0.4, 1.35, 0.3], 0.07, 0.05, silver),
  part(tube(0.55, 0.55, 0.08, 8), white, { at: [0, 1.5, -0.45], turn: [Math.PI / 2 - 0.5, 0, 0], glow: 1.3 }),
  part(arc(0.56, 0.06, Math.PI * 2, 8), steel, { at: [0, 1.5, -0.45], turn: [-0.5, 0, 0] }),
]

const platformTroll = () => [
  ...bothSides((side) => [
    block([1.1, 0.45, 1.5], pink, mirror(side, [0.95, 0.22, 0.25]), [0, 0, 0], 1.3),
    block([1.0, 0.18, 1.4], white, mirror(side, [0.95, 0.53, 0.25])),
    part(cone(0.75, 1.3, 7), lilac, { at: mirror(side, [0.95, 1.2, 0.1]) }),
    part(cone(0.65, 1.1, 6), white, { at: mirror(side, [1.55, 3.6, -0.1]), turn: [0, 0, -side * 1.9], glow: 1.1 }),
    limb(mirror(side, [1.35, 3.25, 0]), mirror(side, [2.2, 2.2, 0.55]), 0.42, 0.34, moss),
    limb(mirror(side, [2.2, 2.2, 0.55]), mirror(side, [2.25, 1.2, 1.15]), 0.34, 0.3, moss),
    rock(0.5, moss, mirror(side, [2.28, 1.0, 1.25])),
    part(arc(0.42, 0.11, Math.PI * 2, 8), gold, { at: mirror(side, [2.24, 1.45, 1.05]), turn: [1.0, 0, 0], glow: 1.5 }),
    orb(0.95, lilac, mirror(side, [0.95, 4.95, -0.1]), [1, 1, 1], 1.05),
  ]),
  rock(1.35, '#6a70b8', [0, 2.6, 0], [1.1, 1.05, 0.85]),
  block([0.35, 1.5, 0.12], gold, [0, 2.85, 1.15], [-0.15, 0, 0], 1.5),
  band(1.15, 0.18, gold, [0, 1.85, 0], 1.3),
  orb(0.72, moss, [0, 4.1, 0.55]),
  orb(1.25, lilac, [0, 5.15, -0.35], [1.15, 0.95, 1], 1.05),
  ...ringOf(7, (angle) => orb(0.14, angle > 3 ? pink : white, [Math.sin(angle) * 1.2, 5.55, -0.35 + Math.cos(angle) * 1.0], [1, 1, 1], 2.2)),
  spike([0, 4.0, 1.15], [0, 3.8, 1.65], 0.24, moss),
  block([1.25, 0.26, 0.14], night, [0, 4.32, 1.2]),
  ...eyes(gold, 0.32, 4.32, 1.3, 0.2),
  block([0.6, 0.14, 0.1], white, [0, 3.65, 1.12]),
]

export const silverLawn = {
  swarmling: { build: glitterMoth, gait: { style: 'flutter', height: 0.25 }, wings: { root: 0.15, floor: 0.7, strength: 0.7 }, burst: { colour: pink, glow: 1.8 } },
  footman: { build: silverDancer, gait: { style: 'hop', height: 0.6 } },
  charger: { build: rollerFaun, gait: { style: 'gallop', height: 0.15 } },
  shooter: { build: mirrorArcher, gait: { style: 'hover', height: 0.15, elevation: 0.5 } },
  crusher: { build: platformTroll, gait: { style: 'stomp', height: 0.4 }, scale: 0.85 },
} satisfies Partial<Record<EnemyRole, Creature>>
