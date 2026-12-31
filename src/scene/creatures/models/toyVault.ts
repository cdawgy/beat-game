import { bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const blue = '#3a80ff'
const yellow = '#ffd83a'
const green = '#40e070'
const violet = '#a860f0'
const white = '#f4f6ff'
const tin = '#b8c4d8'
const dark = '#202848'
const cyan = '#70f0ff'

const pixelBug = () => [
  ...[[0, 0], [-1, 0], [1, 0], [0, 1], [0, -1], [-1, -1], [1, -1]].map(([x, z]) => block([0.32, 0.32, 0.32], green, [x * 0.33, 0.5, z * 0.33])),
  block([0.32, 0.32, 0.32], green, [0, 0.83, -0.16]),
  ...eyes(white, 0.2, 0.62, 0.5, 0.17, 2.4),
  ...bothSides((side) => [
    block([0.14, 0.14, 0.14], yellow, mirror(side, [0.3, 0.9, 0.3]), [0, 0, 0], 2),
    block([0.14, 0.14, 0.14], yellow, mirror(side, [0.45, 1.05, 0.45]), [0, 0, 0], 2),
    ...[-0.35, 0, 0.35].map((z) => block([0.14, 0.34, 0.14], green, mirror(side, [0.55, 0.17, z]))),
  ]),
]

const tinSoldier = () => [
  ...bothSides((side) => [
    block([0.3, 0.9, 0.36], white, mirror(side, [0.22, 0.45, 0])),
    block([0.34, 0.22, 0.52], dark, mirror(side, [0.22, 0.11, 0.08])),
    orb(0.19, yellow, mirror(side, [0.58, 1.95, 0])),
    limb(mirror(side, [0.6, 1.85, 0]), mirror(side, [0.68, 1.1, 0.15]), 0.13, 0.11, blue),
  ]),
  part(tube(0.42, 0.34, 1.05, 8), blue, { at: [0, 1.5, 0] }),
  block([0.12, 0.9, 0.1], yellow, [0, 1.55, 0.4]),
  orb(0.32, tin, [0, 2.35, 0]),
  ...eyes(dark, 0.13, 2.4, 0.29, 0.09, 1),
  part(tube(0.3, 0.34, 0.9, 8), dark, { at: [0, 3, 0] }),
  orb(0.17, cyan, [0, 3.6, 0], [1, 1.3, 1], 2.4),
  block([0.1, 2.4, 0.1], '#c89848', [0.85, 1.5, 0.35]),
  part(cone(0.16, 0.55, 4), white, { at: [0.85, 2.95, 0.35], glow: 1.3 }),
  part(tube(0.28, 0.28, 0.1, 8), yellow, { at: [0, 1.6, -0.55], turn: [Math.PI / 2, 0, 0] }),
  block([0.14, 0.6, 0.06], yellow, [0, 1.6, -0.62]),
]

const racingBlock = () => [
  block([1.2, 0.5, 2.3], yellow, [0, 0.75, 0]),
  block([0.9, 0.55, 1], blue, [0, 1.25, -0.25]),
  block([0.7, 0.3, 0.6], cyan, [0, 1.38, 0.15], [-0.4, 0, 0], 1.6),
  block([1.9, 0.14, 0.45], violet, [0, 1.7, -1.1]),
  ...bothSides((side) => [
    block([0.12, 0.6, 0.25], violet, mirror(side, [0.55, 1.35, -1.1])),
    ...[0.75, -0.75].map((z) => block([0.4, 0.75, 0.75], dark, mirror(side, [0.85, 0.4, z]))),
    ...[0.75, -0.75].map((z) => block([0.1, 0.3, 0.3], white, mirror(side, [1.08, 0.4, z]), [0, 0, 0], 1.4)),
    block([0.3, 0.22, 0.12], white, mirror(side, [0.35, 0.82, 1.2]), [0, 0, side * 0.3], 3),
  ]),
  block([1, 0.14, 0.12], dark, [0, 0.58, 1.18]),
]

const popGunner = () => [
  part(tube(0.75, 0.9, 0.7, 8), violet, { at: [0, 0.35, 0] }),
  ...[0.8, 0.98, 1.16].map((height, index) => part(tube(0.34 - index * 0.04, 0.34 - index * 0.04, 0.09, 8), tin, { at: [index % 2 ? 0.07 : -0.07, height, 0] })),
  block([0.95, 0.75, 0.8], green, [0, 1.65, 0]),
  orb(0.46, white, [0, 2.45, 0]),
  ...eyes(dark, 0.17, 2.52, 0.42, 0.13, 1),
  orb(0.13, cyan, [0, 2.32, 0.47], [1, 1, 1], 2.4),
  part(cone(0.42, 0.8, 8), yellow, { at: [0, 3.15, -0.05], turn: [-0.15, 0, 0] }),
  orb(0.13, violet, [0, 3.6, -0.12]),
  part(tube(0.22, 0.22, 1.2, 8), dark, { at: [0.55, 1.75, 0.75], turn: [Math.PI / 2, 0, 0] }),
  part(tube(0.38, 0.22, 0.35, 8), yellow, { at: [0.55, 1.75, 1.45], turn: [Math.PI / 2, 0, 0] }),
  orb(0.22, cyan, [0.55, 1.75, 1.75], [1, 1, 1], 3),
  limb([0.45, 1.85, 0.1], [0.62, 1.7, 0.6], 0.13, 0.11, green),
  limb([-0.45, 1.85, 0.1], [0.4, 1.55, 0.75], 0.13, 0.11, green),
]

const stackGolem = () => [
  ...bothSides((side) => [
    block([0.85, 1.2, 0.95], blue, mirror(side, [0.65, 0.6, 0])),
    block([1.2, 1.1, 1.2], yellow, mirror(side, [1.95, 2.55, 0.1]), [0, side * 0.3, 0]),
    block([0.7, 0.9, 0.7], blue, mirror(side, [2.05, 1.55, 0.35])),
    block([1.3, 1, 1.3], violet, mirror(side, [2.05, 0.75, 0.6]), [0, side * -0.25, 0]),
    part(tube(0.2, 0.2, 0.2, 8), yellow, { at: mirror(side, [1.95, 3.2, 0.1]) }),
  ]),
  block([2.4, 0.8, 1.5], violet, [0, 1.6, 0]),
  block([2.1, 1, 1.35], green, [0.08, 2.5, 0], [0, 0.12, 0]),
  block([1.6, 0.6, 1.2], blue, [-0.1, 3.3, 0], [0, -0.14, 0]),
  block([1.15, 1.05, 1], white, [0, 4.15, 0.1], [0, 0.1, 0]),
  ...eyes(cyan, 0.26, 4.25, 0.64, 0.26, 3.4),
  block([0.55, 0.16, 0.1], dark, [0, 3.85, 0.64]),
  ...[-0.25, 0.25].map((x) => part(tube(0.17, 0.17, 0.22, 8), white, { at: [x, 4.8, 0.1] })),
  block([0.6, 0.6, 0.12], cyan, [0, 2.45, 0.72], [0, 0, Math.PI / 4], 2.4),
]

export const toyVault = {
  swarmling: { build: pixelBug, gait: { style: 'scuttle', height: 0.2 } },
  footman: { build: tinSoldier, gait: { style: 'hop', height: 0.35 } },
  charger: { build: racingBlock, gait: { style: 'gallop', height: 0.18 } },
  shooter: { build: popGunner, gait: { style: 'hop', height: 0.5 } },
  crusher: { build: stackGolem, gait: { style: 'stomp', height: 0.45 } },
} satisfies Partial<Record<EnemyRole, Creature>>
