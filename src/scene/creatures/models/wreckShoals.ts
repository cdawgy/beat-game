import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const ratFur = '#c9b49a'
const ratDark = '#8a6a58'
const ratTail = '#f0a8a0'
const rope = '#f0d490'
const shirt = '#f2efe0'
const stripe = '#2a5a9a'
const drowned = '#8fe8c0'
const boarHide = '#e89a50'
const boarDark = '#9a5a30'
const tusk = '#fff4d8'
const brass = '#ffc848'
const gunIron = '#5a6478'
const timber = '#b07a48'

const bilgeRat = () => [
  orb(0.34, ratFur, [0, 0.42, -0.05], [0.85, 0.85, 1.4]),
  orb(0.25, ratFur, [0, 0.55, 0.45], [1, 0.95, 1.1]),
  spike([0, 0.52, 0.6], [0, 0.45, 1.05], 0.16, ratDark),
  orb(0.07, ratTail, [0, 0.45, 1.05]),
  ...eyes('#d8ff60', 0.13, 0.66, 0.65, 0.1, 3.2),
  ...bothSides((side) => [
    orb(0.19, ratTail, mirror(side, [0.24, 0.85, 0.35]), [1, 1, 0.3]),
    block([0.14, 0.24, 0.18], ratDark, mirror(side, [0.24, 0.12, 0.25])),
    block([0.14, 0.24, 0.18], ratDark, mirror(side, [0.26, 0.12, -0.4])),
  ]),
  limb([0, 0.4, -0.5], [0.45, 0.25, -1], 0.08, 0.05, ratTail),
  limb([0.45, 0.25, -1], [0.1, 0.85, -1.35], 0.05, 0.02, ratTail),
]

const coil = (x: number, y: number, z: number, radius: number) => part(arc(radius, 0.07, Math.PI * 2, 9), rope, { at: [x, y, z], turn: [Math.PI / 2, 0, 0] })

const ropeHand = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.22, 1.05, 0]), mirror(side, [0.3, 0.08, 0.05]), 0.17, 0.13, stripe),
    block([0.26, 0.14, 0.4], '#3a2c28', mirror(side, [0.3, 0.07, 0.14])),
  ]),
  part(tube(0.42, 0.34, 0.95, 7), shirt, { at: [0, 1.5, 0] }),
  ...[1.25, 1.55, 1.85].map((y) => band(0.4, 0.06, stripe, [0, y, 0])),
  orb(0.32, drowned, [0, 2.3, 0.05]),
  ...eyes('#ffffc0', 0.12, 2.32, 0.34, 0.11, 3.2),
  part(cone(0.36, 0.34, 7), '#e8a040', { at: [0, 2.63, -0.02], turn: [-0.2, 0, 0] }),
  limb([-0.42, 1.9, 0], [-0.95, 2.35, 0.2], 0.14, 0.11, drowned),
  limb([0.42, 1.9, 0], [0.85, 1.35, 0.4], 0.14, 0.11, drowned),
  ...[0.22, 0.3, 0.38].map((radius, index) => coil(0.92, 1.25 - index * 0.07, 0.45, radius)),
  limb([-0.95, 2.35, 0.2], [-1.55, 2.95, 0], 0.05, 0.05, rope),
  part(arc(0.32, 0.07, Math.PI * 2, 9), rope, { at: [-1.6, 3.25, 0] }),
]

const shipsBoar = () => [
  orb(0.75, boarHide, [0, 1.1, -0.2], [1, 0.95, 1.35]),
  orb(0.55, boarHide, [0, 1.15, 0.8], [1, 0.95, 0.95]),
  part(tube(0.26, 0.34, 0.35, 8), '#ffc0a0', { at: [0, 0.95, 1.38], turn: [Math.PI / 2, 0, 0] }),
  ...eyes('#d8ff60', 0.27, 1.38, 1.24, 0.14, 3),
  ...[-0.8, -0.45, -0.1, 0.25, 0.6].map((z) => spike([0, 1.65, z], [0, 2.3, z - 0.35], 0.15, boarDark)),
  ...bothSides((side) => [
    spike(mirror(side, [0.3, 0.88, 1.25]), mirror(side, [0.68, 1.35, 1.6]), 0.13, tusk, 1.2),
    spike(mirror(side, [0.35, 1.55, 0.7]), mirror(side, [0.75, 2, 0.5]), 0.17, boarDark),
    limb(mirror(side, [0.5, 0.8, 0.5]), mirror(side, [0.55, 0.05, 0.65]), 0.2, 0.13, boarDark),
    limb(mirror(side, [0.5, 0.8, -0.8]), mirror(side, [0.55, 0.05, -0.95]), 0.22, 0.13, boarDark),
  ]),
  part(arc(0.6, 0.12, Math.PI * 2, 10), brass, { at: [0, 1.15, 0.42], glow: 1.1 }),
  limb([0, 1.2, -1.15], [0, 1.7, -1.55], 0.07, 0.04, ratTail),
]

const gunner = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.25, 0.9, -0.2]), mirror(side, [0.35, 0.08, -0.25]), 0.18, 0.14, '#6a4a80'),
    part(tube(0.42, 0.42, 0.18, 9), timber, { at: mirror(side, [0.68, 0.42, 0.55]), turn: [0, 0, Math.PI / 2] }),
    part(arc(0.42, 0.06, Math.PI * 2, 9), gunIron, { at: mirror(side, [0.79, 0.42, 0.55]), turn: [0, Math.PI / 2, 0] }),
    limb(mirror(side, [0.45, 1.6, -0.3]), mirror(side, [0.45, 1.15, 0.2]), 0.13, 0.1, drowned),
  ]),
  part(tube(0.4, 0.46, 0.85, 7), '#b86adf', { at: [0, 1.3, -0.3] }),
  orb(0.32, drowned, [0, 2.02, -0.22]),
  ...eyes('#ffffc0', 0.12, 2.05, 0.07, 0.11, 3.2),
  part(tube(0.5, 0.5, 0.08, 3), '#2a2436', { at: [0, 2.33, -0.22] }),
  part(cone(0.3, 0.4, 5), '#2a2436', { at: [0, 2.52, -0.22] }),
  block([0.75, 0.32, 1.1], timber, [0, 0.68, 0.55]),
  limb([0, 1, 0], [0, 1.2, 1.55], 0.34, 0.26, gunIron, 1, 8),
  band(0.3, 0.07, brass, [0, 1.19, 1.5], 1.2),
  orb(0.2, '#fff2a0', [0, 1.21, 1.62], [1, 1, 0.6], 2.6),
  orb(0.2, gunIron, [0.55, 0.2, -0.55]),
  orb(0.2, gunIron, [0.2, 0.2, -0.75]),
]

const anchorBearer = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.5, 1.7, 0]), mirror(side, [0.7, 0.2, 0.1]), 0.38, 0.3, '#3a6a9a'),
    block([0.7, 0.3, 0.95], '#2a2430', mirror(side, [0.72, 0.15, 0.2])),
    limb(mirror(side, [0.9, 3.05, 0]), mirror(side, [1.55, 2.2, 0.3]), 0.4, 0.3, drowned),
  ]),
  rock(1.05, shirt, [0, 2.45, 0], [1.15, 1.05, 0.85]),
  ...[2.05, 2.55].map((y) => band(1.08, 0.12, stripe, [0, y, 0])),
  orb(0.45, drowned, [0, 3.65, 0.3]),
  ...eyes('#ffffc0', 0.17, 3.7, 0.72, 0.14, 3.4),
  orb(0.42, '#e8e0c8', [0, 3.38, 0.5], [1, 0.8, 0.7]),
  limb([1.55, 2.2, 0.3], [1.5, 1.6, 0.9], 0.3, 0.3, drowned),
  limb([-1.55, 2.2, 0.3], [-1.9, 3.2, 0.3], 0.3, 0.28, drowned),
  limb([-1.9, 1.2, 0.3], [-1.9, 5.2, 0.3], 0.19, 0.19, gunIron),
  part(arc(0.4, 0.14, Math.PI * 2, 9), gunIron, { at: [-1.9, 5.6, 0.3] }),
  block([1.7, 0.22, 0.24], timber, [-1.9, 4.75, 0.3]),
  part(arc(1.15, 0.2, Math.PI, 9), gunIron, { at: [-1.9, 2.3, 0.3], turn: [0, 0, Math.PI] }),
  ...bothSides((side) => [spike([-1.9 + side * 1.15, 2.2, 0.3], [-1.9 + side * 1.35, 3.15, 0.3], 0.34, brass)]),
  ...ringOf(5, (_, index) => part(arc(0.17, 0.06, Math.PI * 2, 6), gunIron, { at: [1.5 - index * 0.38, 1.6 - Math.sin((index / 4) * Math.PI) * 0.35, 0.95], turn: [index % 2 ? 0 : Math.PI / 2, 0, 0] })),
]

export const wreckShoals = {
  swarmling: { build: bilgeRat, gait: { style: 'scuttle', height: 0.18 } },
  footman: { build: ropeHand, gait: { style: 'hop', height: 0.35 } },
  charger: { build: shipsBoar, gait: { style: 'gallop', height: 0.6 } },
  shooter: { build: gunner, gait: { style: 'hop', height: 0.18 } },
  crusher: { build: anchorBearer, gait: { style: 'stomp', height: 0.4 }, scale: 0.92 },
} satisfies Partial<Record<EnemyRole, Creature>>
