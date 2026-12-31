import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const amber = '#ffc23a'
const amberDeep = '#d9801c'
const crabShell = '#ff9a4a'
const coat = '#c9a0e8'
const coatDark = '#7a5aa8'
const skin = '#b8f0d8'
const pikeBack = '#9fd84a'
const pikeBelly = '#f4f0c0'
const sailcloth = '#f0e2bc'
const timber = '#a8724a'

const cutpurseCrab = () => [
  orb(0.42, crabShell, [0, 0.55, 0], [1.35, 0.65, 0.9]),
  ...eyes('#fff6c0', 0.16, 0.95, 0.3, 0.13, 3),
  ...bothSides((side) => [
    limb(mirror(side, [0.14, 0.7, 0.25]), mirror(side, [0.17, 0.95, 0.3]), 0.04, 0.04, crabShell),
    ...[-0.25, 0.05, 0.32].map((z) => limb(mirror(side, [0.4, 0.5, z - 0.1]), mirror(side, [0.9, 0.04, z]), 0.08, 0.03, amberDeep)),
    limb(mirror(side, [0.45, 0.6, 0.2]), mirror(side, [0.75, 0.75, 0.6]), 0.1, 0.1, crabShell),
    spike(mirror(side, [0.75, 0.75, 0.6]), mirror(side, [0.6, 1.05, 1]), 0.14, crabShell),
    spike(mirror(side, [0.75, 0.75, 0.6]), mirror(side, [0.55, 0.62, 1.05]), 0.1, crabShell),
  ]),
  orb(0.32, '#8a5a2b', [0, 0.98, -0.25], [1, 1.1, 1]),
  band(0.14, 0.06, amber, [0, 1.3, -0.25], 1.8),
  orb(0.11, amber, [0.18, 1.3, -0.15], [1, 0.4, 1], 2.2),
]

const drownedTrader = () => [
  part(cone(0.75, 1.75, 7), coat, { at: [0, 0.9, 0] }),
  part(tube(0.34, 0.5, 0.7, 7), coatDark, { at: [0, 1.75, 0] }),
  orb(0.34, skin, [0, 2.35, 0.08]),
  ...eyes('#fff6c0', 0.13, 2.38, 0.38, 0.11, 3),
  part(tube(0.72, 0.72, 0.1, 8), amberDeep, { at: [0, 2.64, 0] }),
  part(cone(0.42, 0.5, 8), amber, { at: [0, 2.9, 0] }),
  block([0.9, 0.95, 0.65], timber, [0, 1.75, -0.65]),
  block([0.98, 0.14, 0.72], amberDeep, [0, 2.25, -0.65]),
  orb(0.24, amber, [-0.2, 2.45, -0.65], [1, 1, 1], 1.5),
  orb(0.2, '#40e0d0', [0.25, 2.42, -0.65], [1, 1, 1], 1.5),
  ...bothSides((side) => [
    limb(mirror(side, [0.38, 1.95, 0]), mirror(side, [0.8, 1.35, 0.45]), 0.16, 0.12, coat),
    orb(0.13, skin, mirror(side, [0.82, 1.3, 0.5])),
    block([0.24, 0.16, 0.45], '#3a2a44', mirror(side, [0.26, 0.08, 0.2])),
  ]),
  part(arc(0.22, 0.05, Math.PI * 2, 8), amber, { at: [0.82, 1.05, 0.52], glow: 1.4 }),
  part(arc(0.22, 0.05, Math.PI * 2, 8), amber, { at: [-0.82, 1.05, 0.52], glow: 1.4 }),
]

const pike = () => [
  orb(0.55, pikeBack, [0, 1.05, 0], [0.75, 0.9, 2.1]),
  orb(0.42, pikeBelly, [0, 0.86, 0.1], [0.7, 0.65, 2]),
  spike([0, 1.15, 0.8], [0, 1.12, 2.15], 0.34, pikeBack),
  spike([0, 0.9, 0.8], [0, 0.72, 1.95], 0.24, pikeBelly),
  ...[1.15, 1.4, 1.65].map((z) => spike([0, 1.02, z], [0, 0.84, z + 0.05], 0.05, '#ffffff')),
  ...eyes(amber, 0.26, 1.3, 1.05, 0.17, 3),
  sheet([[0, 1.45, 0.2], [0, 2.15, -0.45], [0, 1.95, -0.85], [0, 1.4, -0.7]], amber),
  sheet([[0, 1.05, -1.1], [0, 1.85, -1.95], [0, 1.1, -1.6], [0, 0.35, -1.95]], amber),
  ...[-0.6, -0.15, 0.3].map((z) => block([0.86, 0.5, 0.12], '#5f8a2a', [0, 1.1, z])),
  ...bothSides((side) => [sheet([mirror(side, [0.35, 0.9, 0.35]), mirror(side, [1.15, 0.45, -0.25]), mirror(side, [0.4, 0.7, -0.2])], amber)]),
  limb([0, 0.7, 0], [0, 0.05, 0.1], 0.09, 0.2, '#2f9a90'),
]

const lampSeller = () => [
  part(cone(0.65, 1.55, 6), '#2fa8a0', { at: [0, 0.8, 0] }),
  orb(0.36, '#2fa8a0', [0, 1.75, 0]),
  orb(0.28, skin, [0, 1.95, 0.22]),
  part(cone(0.42, 0.6, 6), '#1c6a70', { at: [0, 2.35, 0], turn: [-0.2, 0, 0] }),
  ...eyes(amber, 0.11, 1.98, 0.47, 0.1, 3.2),
  limb([-0.15, 1.6, -0.3], [0, 3.5, -0.2], 0.08, 0.07, timber),
  limb([-1.25, 3.4, -0.2], [1.25, 3.4, -0.2], 0.07, 0.07, timber),
  ...[-1.2, 0, 1.2].flatMap((x) => {
    const y = x ? 2.8 : 3.75
    return [orb(0.3, amber, [x, y, -0.2], [1, 1.2, 1], 2.4), part(cone(0.3, 0.22, 6), amberDeep, { at: [x, y + 0.42, -0.2] }), band(0.2, 0.05, amberDeep, [x, y - 0.32, -0.2])]
  }),
  ...bothSides((side) => [limb(mirror(side, [0.32, 1.65, 0]), mirror(side, [0.6, 1.2, 0.55]), 0.12, 0.09, '#2fa8a0'), block([0.2, 0.12, 0.34], '#123a40', mirror(side, [0.22, 0.06, 0.25]))]),
  orb(0.2, amber, [0.62, 1.15, 0.65], [1, 1, 1], 2.6),
]

const stallGiant = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.55, 1.7, 0]), mirror(side, [0.65, 0.15, 0.1]), 0.36, 0.32, coatDark),
    block([0.75, 0.3, 0.95], '#3a2a44', mirror(side, [0.66, 0.15, 0.2])),
    limb(mirror(side, [0.95, 3, 0]), mirror(side, [1.85, 2.1, 0.4]), 0.34, 0.3, skin),
    limb(mirror(side, [1.85, 2.1, 0.4]), mirror(side, [1.8, 1, 1.1]), 0.3, 0.36, skin),
    rock(0.45, amberDeep, mirror(side, [1.8, 0.95, 1.15])),
  ]),
  rock(1.05, coat, [0, 2.45, 0], [1.05, 1.05, 0.85]),
  block([1.7, 0.2, 1.5], timber, [0, 1.6, 0.15]),
  orb(0.5, skin, [0, 3.55, 0.45]),
  ...eyes(amber, 0.19, 3.62, 0.9, 0.16, 3.2),
  block([0.55, 0.14, 0.1], '#1c2a38', [0, 3.3, 0.9]),
  ...bothSides((side) => [limb(mirror(side, [1.25, 2.6, -0.45]), mirror(side, [1.25, 4.9, -0.45]), 0.13, 0.13, timber)]),
  ...[-1.2, -0.72, -0.24, 0.24, 0.72, 1.2].map((x, index) => block([0.48, 0.14, 1.9], index % 2 ? sailcloth : amber, [x, 4.95, -0.15], [0.18, 0, 0])),
  ...ringOf(6, (_, index) => spike([-1.2 + index * 0.48, 4.78, 0.78], [-1.2 + index * 0.48, 4.25, 0.82], 0.24, index % 2 ? sailcloth : amber)),
  orb(0.3, amber, [1.5, 4.1, 0.5], [1, 1.2, 1], 2.4),
]

export const sunkenMarket = {
  swarmling: { build: cutpurseCrab, gait: { style: 'scuttle', height: 0.2 } },
  footman: { build: drownedTrader, gait: { style: 'lumber', height: 0.3 } },
  charger: { build: pike, gait: { style: 'gallop', height: 0.4 } },
  shooter: { build: lampSeller, gait: { style: 'hop', height: 0.25 } },
  crusher: { build: stallGiant, gait: { style: 'stomp', height: 0.4 }, scale: 0.92 },
} satisfies Partial<Record<EnemyRole, Creature>>
