import type { EnemyRole } from '../../../world/state'
import type { Creature } from '../creature'
import { arc, bothSides, part, tube } from '../parts'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, spike } from '../shapes'

const sugar = '#fbeef6'
const pink = '#ffb0d0'
const ginger = '#e8a04c'
const icing = '#ffffff'
const mint = '#7ce8b0'
const gold = '#ffd76a'
const dark = '#3a2030'
const china = '#e8e0f0'
const blue = '#8aa8ff'
const silver = '#b8b4d8'
const glass = '#4a9868'
const cork = '#d8a870'
const jelly = '#60e0a0'

const sugarMouse = () => [
  rock(0.34, sugar, [0, 0.34, -0.05], [0.95, 0.85, 1.3]),
  spike([0, 0.34, 0.25], [0, 0.3, 0.78], 0.22, sugar),
  orb(0.07, pink, [0, 0.3, 0.76], [1, 1, 1], 1.4),
  ...eyes(dark, 0.12, 0.48, 0.5, 0.08, 1),
  ...bothSides((side) => [
    part(tube(0.19, 0.19, 0.06, 7), pink, { at: mirror(side, [0.24, 0.66, 0.2]), turn: [Math.PI / 2 - 0.3, 0, 0], glow: 1.15 }),
    spike(mirror(side, [0.2, 0.2, 0.2]), mirror(side, [0.32, 0, 0.35]), 0.07, pink),
  ]),
  limb([0, 0.3, -0.45], [0.28, 0.25, -0.85], 0.05, 0.04, pink, 1.2),
  limb([0.28, 0.25, -0.85], [0, 0.55, -1.2], 0.04, 0.02, pink, 1.2),
]

const gingerbreadGuard = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.18, 0.8, 0]), mirror(side, [0.4, 0.12, 0]), 0.19, 0.2, ginger, 1, 6),
    block([0.34, 0.08, 0.44], icing, mirror(side, [0.42, 0.22, 0.03])),
    limb(mirror(side, [0.25, 1.35, 0]), mirror(side, [0.85, 1.22, 0.05]), 0.17, 0.18, ginger, 1, 6),
    block([0.1, 0.34, 0.34], icing, mirror(side, [0.74, 1.23, 0.05])),
  ]),
  part(tube(0.34, 0.42, 0.8, 7), ginger, { at: [0, 1.1, 0], stretch: [1, 1, 0.6] }),
  ...[0.95, 1.2].map((y) => orb(0.09, mint, [0, y, 0.28], [1, 1, 1], 1.6)),
  part(tube(0.42, 0.42, 0.3, 8), ginger, { at: [0, 1.85, 0], turn: [Math.PI / 2, 0, 0] }),
  ...eyes(icing, 0.15, 1.92, 0.19, 0.1, 1.6),
  block([0.3, 0.06, 0.06], icing, [0, 1.7, 0.18]),
  part(tube(0.24, 0.3, 0.45, 7), blue, { at: [0, 2.4, 0] }),
  band(0.27, 0.05, gold, [0, 2.25, 0], 1.6),
  limb([0.9, 0.1, 0.25], [0.9, 2.3, 0.25], 0.05, 0.05, china, 1.2),
  part(tube(0.28, 0.28, 0.1, 8), mint, { at: [0.9, 2.45, 0.25], turn: [Math.PI / 2, 0, 0], glow: 1.4 }),
  part(arc(0.16, 0.05, Math.PI * 1.5, 8), icing, { at: [0.9, 2.45, 0.32], glow: 1.4 }),
]

const runawayTrolley = () => [
  block([1.15, 0.14, 2.5], silver, [0, 0.62, 0]),
  block([1.15, 0.14, 2.5], silver, [0, 1.3, 0]),
  ...bothSides((side) =>
    [-1.1, 1.1].flatMap((z) => [
      limb(mirror(side, [0.55, 0.3, z]), mirror(side, [0.55, 1.45, z]), 0.07, 0.07, gold, 1.3),
      part(arc(0.24, 0.1, Math.PI * 2, 8), dark, { at: mirror(side, [0.68, 0.34, z]), turn: [0, Math.PI / 2, 0] }),
      orb(0.1, gold, mirror(side, [0.72, 0.34, z]), [1, 1, 1], 1.6),
    ]),
  ),
  limb([-0.55, 1.45, -1.2], [0.55, 1.45, -1.2], 0.07, 0.07, gold, 1.3),
  orb(0.46, blue, [0, 1.8, -0.5], [1, 0.9, 1], 1.1),
  spike([0, 1.8, -0.2], [0, 2.3, 0.3], 0.13, blue),
  orb(0.13, gold, [0, 2.3, -0.5], [1, 1, 1], 1.8),
  part(tube(0.45, 0.5, 0.4, 9), pink, { at: [0, 1.57, 0.6] }),
  part(tube(0.32, 0.34, 0.3, 9), sugar, { at: [0, 1.9, 0.6] }),
  orb(0.14, gold, [0, 2.14, 0.6], [1, 1, 1], 2.2),
  ...[-0.3, 0.3].map((x) => part(tube(0.19, 0.13, 0.3, 7), china, { at: [x, 0.85, 0.7] })),
  rock(0.3, mint, [0, 0.88, -0.4], [1.3, 0.8, 1.3]),
  ...eyes(gold, 0.28, 0.78, 1.29, 0.18, 3),
  block([0.55, 0.08, 0.08], dark, [0, 0.58, 1.29]),
]

const corkPopper = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.16, 0.45, 0]), mirror(side, [0.26, 0.05, 0.08]), 0.08, 0.06, silver),
    block([0.18, 0.1, 0.32], dark, mirror(side, [0.26, 0.05, 0.15])),
    limb(mirror(side, [0.3, 1.0, 0]), mirror(side, [0.72, 1.15, 0.25]), 0.07, 0.05, silver),
    orb(0.11, sugar, mirror(side, [0.74, 1.17, 0.27])),
  ]),
  part(tube(0.34, 0.34, 0.85, 8), glass, { at: [0, 0.92, 0] }),
  part(tube(0.13, 0.34, 0.45, 8), glass, { at: [0, 1.57, 0] }),
  part(tube(0.13, 0.13, 0.35, 8), gold, { at: [0, 1.96, 0], glow: 1.4 }),
  part(tube(0.355, 0.355, 0.42, 8), china, { at: [0, 0.92, 0] }),
  ...eyes(dark, 0.12, 1.04, 0.35, 0.1, 1),
  block([0.2, 0.08, 0.06], dark, [0, 0.83, 0.34]),
  part(tube(0.17, 0.13, 0.26, 7), cork, { at: [0.12, 2.6, 0.12], turn: [0.3, 0, -0.35] }),
  ...[[-0.06, 2.24, 0.02], [0.14, 2.3, -0.08], [-0.02, 2.4, 0.14], [-0.22, 2.3, 0.1]].map(([x, y, z], index) => orb(0.08 + (index % 2) * 0.04, sugar, [x, y, z], [1, 1, 1], 1.8)),
]

const jellyColossus = () => [
  part(tube(2.5, 2.7, 0.3, 12), china, { at: [0, 0.15, 0] }),
  part(tube(1.75, 2.2, 1.7, 10), jelly, { at: [0, 1.15, 0] }),
  part(tube(1.35, 1.7, 1.35, 10), '#50d0c8', { at: [0, 2.65, 0] }),
  part(tube(0.85, 1.25, 1.15, 10), jelly, { at: [0, 3.9, 0] }),
  ...ringOf(10, (angle) => orb(0.4, jelly, [Math.sin(angle) * 1.95, 1.25, Math.cos(angle) * 1.95], [1, 2, 1], 1.1)),
  ...ringOf(8, (angle) => orb(0.3, '#a0f0d8', [Math.sin(angle) * 1.45, 2.95, Math.cos(angle) * 1.45], [1, 1.8, 1], 1.15)),
  orb(0.95, sugar, [0, 4.6, 0], [1, 0.55, 1], 1.05),
  orb(0.55, gold, [0, 5.25, 0], [1, 1, 1], 1.7),
  limb([0, 5.7, 0], [0.35, 6.25, -0.2], 0.08, 0.05, glass),
  ...eyes(dark, 0.5, 2.9, 1.55, 0.38, 1),
  block([1.0, 0.24, 0.2], dark, [0, 2.15, 1.75]),
  ...bothSides((side) => [
    orb(0.14, icing, mirror(side, [0.42, 3.02, 1.68]), [1, 1, 1], 2.6),
    limb(mirror(side, [1.5, 2.6, 0.3]), mirror(side, [2.75, 1.9, 0.9]), 0.45, 0.32, jelly),
    orb(0.55, '#50d0c8', mirror(side, [2.85, 1.8, 0.95])),
  ]),
]

export const endlessTable = {
  swarmling: { build: sugarMouse, gait: { style: 'scuttle', height: 0.15 }, burst: { colour: sugar, glow: 1.5 } },
  footman: { build: gingerbreadGuard, gait: { style: 'stomp', height: 0.45 } },
  charger: { build: runawayTrolley, gait: { style: 'gallop', height: 0.12 } },
  shooter: { build: corkPopper, gait: { style: 'hop', height: 0.45 } },
  crusher: { build: jellyColossus, gait: { style: 'stomp', height: 0.45 }, isGhostly: true, scale: 0.8, burst: { colour: jelly, glow: 1.6 } },
} satisfies Partial<Record<EnemyRole, Creature>>
