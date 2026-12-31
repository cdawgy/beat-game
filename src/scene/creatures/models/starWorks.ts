import { bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const copper = '#f0965a'
const copperDark = '#a85c34'
const iron = '#8c9cbc'
const ironDark = '#4a5474'
const blue = '#48c8ff'
const white = '#e0f8ff'
const leather = '#c8a070'

const sparkBug = () => [
  orb(0.3, copper, [0, 0.45, -0.15], [1.05, 0.75, 1.2]),
  orb(0.2, ironDark, [0, 0.45, 0.28]),
  orb(0.2, blue, [0, 0.55, -0.55], [1, 1, 1], 3),
  ...eyes(white, 0.11, 0.52, 0.45, 0.09, 3),
  ...bothSides((side) => [
    ...[-0.3, 0, 0.3].map((z) => limb(mirror(side, [0.22, 0.4, z]), mirror(side, [0.65, 0.04, z * 1.8]), 0.05, 0.03, iron)),
    spike(mirror(side, [0.08, 0.6, 0.38]), mirror(side, [0.36, 1.05, 0.6]), 0.05, blue, 2),
    sheet([mirror(side, [0.05, 0.68, -0.05]), mirror(side, [0.75, 0.95, -0.2]), mirror(side, [0.6, 0.85, -0.65]), mirror(side, [0.1, 0.68, -0.4])], white, 1.3),
  ]),
]

const foundryHand = () => [
  ...bothSides((side) => [
    block([0.24, 0.65, 0.28], ironDark, mirror(side, [0.22, 0.32, 0])),
    limb(mirror(side, [0.42, 1.45, 0]), mirror(side, [0.55, 1.05, 0.45]), 0.14, 0.12, copper),
    orb(0.17, leather, mirror(side, [0.55, 1.05, 0.5])),
  ]),
  block([0.75, 0.85, 0.5], copperDark, [0, 1.15, 0]),
  block([0.6, 0.95, 0.1], leather, [0, 0.95, 0.3]),
  orb(0.32, copper, [0, 1.85, 0.02]),
  block([0.55, 0.5, 0.16], iron, [0, 1.9, 0.3]),
  block([0.36, 0.1, 0.06], blue, [0, 1.94, 0.4], [0, 0, 0], 3.2),
  part(cone(0.34, 0.3, 6), ironDark, { at: [0, 2.2, 0] }),
  limb([0.55, 1.05, 0.5], [0.95, 2.1, 0.75], 0.06, 0.06, leather),
  block([0.3, 0.3, 0.7], iron, [0.97, 2.18, 0.76]),
]

const oreCart = () => [
  block([1.5, 0.7, 1.8], iron, [0, 1.05, -0.1]),
  block([1.7, 0.18, 2], copper, [0, 1.45, -0.1]),
  block([1.2, 0.3, 1.5], ironDark, [0, 0.6, -0.1]),
  ...[[-0.35, -0.5, 0.34], [0.35, -0.2, 0.42], [-0.15, 0.3, 0.3], [0.3, 0.55, 0.26]].map(([x, z, size]) => rock(size, blue, [x, 1.65, z - 0.1], [1, 1, 1], 2.2)),
  ...bothSides((side) => [
    ...[-0.75, 0.6].flatMap((z) => [
      part(tube(0.42, 0.42, 0.18, 8), ironDark, { at: mirror(side, [0.82, 0.42, z]), turn: [0, 0, Math.PI / 2] }),
      part(tube(0.14, 0.14, 0.24, 6), copper, { at: mirror(side, [0.85, 0.42, z]), turn: [0, 0, Math.PI / 2] }),
    ]),
    spike(mirror(side, [0.55, 1, 0.85]), mirror(side, [0.65, 0.9, 1.6]), 0.16, white),
    block([0.34, 0.14, 0.1], white, mirror(side, [0.35, 1.15, 0.85]), [0, 0, side * 0.35], 3),
  ]),
]

const rivetGunner = () => [
  ...[-1, 1].map((side) => limb(mirror(side, [0.2, 0.9, 0]), mirror(side, [0.45, 0.06, 0.05]), 0.14, 0.11, ironDark)),
  orb(0.5, copper, [0, 1.3, -0.05], [1, 1.15, 0.9]),
  ...bothSides((side) => [part(tube(0.2, 0.2, 0.95, 7), iron, { at: mirror(side, [0.26, 1.45, -0.55]) }), orb(0.13, blue, mirror(side, [0.26, 2, -0.55]), [1, 1, 1], 3)]),
  orb(0.3, iron, [0, 2.05, 0.1]),
  block([0.34, 0.13, 0.08], white, [0, 2.08, 0.38], [0, 0, 0], 3),
  part(tube(0.2, 0.24, 0.9, 8), ironDark, { at: [0.35, 1.35, 0.7], turn: [Math.PI / 2, 0, 0] }),
  part(tube(0.11, 0.11, 0.55, 8), copper, { at: [0.35, 1.35, 1.4], turn: [Math.PI / 2, 0, 0] }),
  part(tube(0.34, 0.34, 0.24, 8), iron, { at: [0.35, 1.05, 0.65], turn: [0, 0, Math.PI / 2] }),
  orb(0.14, blue, [0.35, 1.35, 1.72], [1, 1, 1], 2.6),
  limb([-0.45, 1.55, 0], [0.1, 1.25, 0.75], 0.12, 0.1, copperDark),
]

const crucible = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.7, 1.3, 0]), mirror(side, [1.1, 0.2, 0.1]), 0.3, 0.36, ironDark),
    block([0.75, 0.3, 0.9], iron, mirror(side, [1.12, 0.15, 0.2])),
    part(tube(0.24, 0.24, 0.5, 7), copper, { at: mirror(side, [1.65, 2.7, 0]), turn: [0, 0, Math.PI / 2] }),
    limb(mirror(side, [1.85, 2.7, 0]), mirror(side, [2.1, 1.4, 0.7]), 0.25, 0.22, ironDark),
    rock(0.45, iron, mirror(side, [2.1, 1.2, 0.8])),
  ]),
  part(tube(1.5, 0.95, 2, 8), iron, { at: [0, 2.3, 0] }),
  band(1.53, 0.17, copper, [0, 3.3, 0], 1.1),
  band(1.15, 0.12, copper, [0, 1.7, 0], 1.1),
  part(tube(1.3, 1.3, 0.12, 8), blue, { at: [0, 3.34, 0], glow: 2.6 }),
  ...ringOf(5, (angle, index) => orb(0.28, index % 2 ? white : blue, [Math.sin(angle) * 0.7, 3.5 + (index % 3) * 0.22, Math.cos(angle) * 0.7], [1, 1, 1], 2.6)),
  spike([0, 2.9, 1.2], [0, 2.5, 2.1], 0.4, ironDark),
  block([0.14, 1.2, 0.08], blue, [0, 2.2, 1.38], [-0.26, 0, 0], 3),
  ...eyes(white, 0.55, 2.75, 1.36, 0.3, 3.2),
]

export const starWorks = {
  swarmling: { build: sparkBug, gait: { style: 'scuttle', height: 0.2 } },
  footman: { build: foundryHand, gait: { style: 'hop', height: 0.4 } },
  charger: { build: oreCart, gait: { style: 'lumber', height: 0.25 } },
  shooter: { build: rivetGunner, gait: { style: 'hop', height: 0.2 } },
  crusher: { build: crucible, gait: { style: 'stomp', height: 0.4 } },
} satisfies Partial<Record<EnemyRole, Creature>>
