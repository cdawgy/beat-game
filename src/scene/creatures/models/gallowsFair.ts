import { bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, rock, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const cream = '#f6e6c0'
const mustard = '#f0bc30'
const teal = '#40c0b0'
const plum = '#9a46a0'
const wood = '#d89c54'
const dark = '#33203a'
const thread = '#fff6d8'
const skin = '#e8a880'

const windUpMouse = () => [
  orb(0.34, cream, [0, 0.36, -0.05], [0.95, 0.85, 1.35]),
  spike([0, 0.36, 0.32], [0, 0.3, 0.8], 0.19, cream),
  orb(0.08, plum, [0, 0.3, 0.82]),
  ...eyes(dark, 0.13, 0.48, 0.5, 0.09, 1),
  limb([0, 0.55, -0.15], [0, 1, -0.15], 0.05, 0.05, mustard),
  ...bothSides((side) => [
    band(0.17, 0.06, mustard, mirror(side, [0.19, 1.05, -0.15]), 1.3),
    orb(0.19, plum, mirror(side, [0.26, 0.66, 0.25]), [1, 1, 0.3]),
    part(tube(0.15, 0.15, 0.12, 8), dark, { at: mirror(side, [0.33, 0.16, -0.2]), turn: [0, 0, Math.PI / 2] }),
  ]),
  limb([0, 0.3, -0.5], [0.2, 0.55, -1.05], 0.05, 0.02, teal),
]

const marionette = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.18, 1.05, 0]), mirror(side, [0.3, 0.55, 0.12]), 0.1, 0.08, wood),
    limb(mirror(side, [0.3, 0.55, 0.12]), mirror(side, [0.26, 0.05, 0]), 0.08, 0.07, wood),
    limb(mirror(side, [0.32, 1.6, 0]), mirror(side, [0.8, 1.4, 0.15]), 0.08, 0.07, wood),
    limb(mirror(side, [0.8, 1.4, 0.15]), mirror(side, [0.85, 1.9, 0.45]), 0.07, 0.06, wood),
    orb(0.13, cream, mirror(side, [0.85, 1.95, 0.45])),
    limb(mirror(side, [0.85, 1.95, 0.45]), mirror(side, [0.5, 3.2, 0]), 0.022, 0.022, thread, 2),
    orb(0.09, plum, mirror(side, [0.15, 2.1, 0.33])),
  ]),
  block([0.55, 0.7, 0.36], teal, [0, 1.38, 0]),
  block([0.4, 0.2, 0.3], plum, [0, 0.98, 0]),
  orb(0.4, cream, [0, 2.1, 0]),
  part(cone(0.34, 0.5, 5), mustard, { at: [0, 2.55, 0] }),
  ...eyes(dark, 0.14, 2.18, 0.37, 0.1, 1),
  block([0.3, 0.06, 0.08], dark, [0, 1.95, 0.36]),
  block([1.1, 0.09, 0.14], wood, [0, 3.25, 0]),
  limb([0, 2.75, 0], [0, 3.2, 0], 0.022, 0.022, thread, 2),
]

const hobbyHorse = () => [
  limb([0, 0.25, -1.1], [0, 1.65, 0.4], 0.11, 0.11, wood),
  part(tube(0.22, 0.22, 0.14, 8), dark, { at: [0, 0.22, -1.15], turn: [0, 0, Math.PI / 2] }),
  limb([0, 1.5, 0.3], [0, 2.3, 0.65], 0.36, 0.26, cream),
  block([0.46, 0.5, 0.95], cream, [0, 2.3, 1], [0.35, 0, 0]),
  orb(0.2, plum, [0, 2.1, 1.48]),
  ...[0, 1, 2, 3].map((index) => spike([0, 1.7 + index * 0.27, 0.15 + index * 0.12], [0, 2.15 + index * 0.27, -0.35 + index * 0.12], 0.15, mustard, 1.2)),
  ...bothSides((side) => [
    spike(mirror(side, [0.15, 2.6, 0.75]), mirror(side, [0.28, 3.05, 0.65]), 0.11, cream),
    block([0.1, 0.16, 0.16], dark, mirror(side, [0.25, 2.45, 1.05])),
    limb(mirror(side, [0.24, 2.05, 1.3]), mirror(side, [0.3, 1.2, 0.2]), 0.035, 0.035, teal),
  ]),
  block([0.6, 0.6, 0.4], plum, [0, 1.15, -0.25], [0.7, 0, 0]),
  orb(0.28, skin, [0, 1.75, -0.45]),
  part(cone(0.3, 0.45, 6), teal, { at: [0, 2.15, -0.45] }),
]

const knifeThrower = () => [
  ...[-1, 1].map((side) => block([0.16, 0.8, 0.2], dark, mirror(side, [0.18, 0.4, 0]))),
  part(tube(0.34, 0.24, 0.85, 7), plum, { at: [0, 1.22, 0] }),
  band(0.28, 0.08, mustard, [0, 0.84, 0], 1.2),
  orb(0.3, skin, [0, 1.92, 0.02]),
  part(tube(0.24, 0.26, 0.4, 7), dark, { at: [0, 2.32, 0] }),
  part(tube(0.45, 0.45, 0.06, 8), dark, { at: [0, 2.13, 0] }),
  block([0.42, 0.07, 0.1], dark, [0, 1.82, 0.3]),
  ...eyes(thread, 0.11, 1.97, 0.3, 0.08, 2),
  limb([-0.3, 1.55, 0], [-0.9, 2.05, 0], 0.1, 0.08, plum),
  limb([0.3, 1.55, 0], [0.75, 1.15, 0.5], 0.1, 0.08, plum),
  ...[-0.5, 0, 0.5].map((turn) => spike([-0.9, 2.15, 0], [-0.9 + turn, 3.05 - Math.abs(turn) * 0.3, 0], 0.11, '#e8f4ff', 1.8)),
  spike([0.75, 1.15, 0.55], [0.75, 1.15, 1.35], 0.11, '#e8f4ff', 1.8),
  block([0.1, 0.1, 0.3], wood, [0.75, 1.15, 0.5]),
]

const strongMan = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.35, 1.45, 0]), mirror(side, [0.65, 0.1, 0]), 0.3, 0.2, dark),
    block([0.55, 0.28, 0.75], wood, mirror(side, [0.67, 0.14, 0.14])),
    orb(0.55, skin, mirror(side, [1.15, 2.95, 0])),
    limb(mirror(side, [1.2, 2.9, 0]), mirror(side, [1.85, 2.6, 0.1]), 0.34, 0.26, skin),
    limb(mirror(side, [1.85, 2.6, 0.1]), mirror(side, [1.25, 3.9, 0.15]), 0.28, 0.24, skin),
  ]),
  part(tube(1.2, 0.55, 1.6, 8), skin, { at: [0, 2.35, 0] }),
  part(tube(0.72, 0.6, 0.75, 8), mustard, { at: [0, 1.6, 0] }),
  ...[-0.35, 0.35].map((x) => block([0.2, 1.3, 0.14], mustard, [x, 2.5, 0.85], [-0.25, 0, x])),
  orb(0.42, skin, [0, 3.45, 0.15]),
  block([0.85, 0.14, 0.14], dark, [0, 3.28, 0.55]),
  ...eyes(dark, 0.15, 3.55, 0.54, 0.11, 1),
  limb([-1.9, 4.1, 0.15], [1.9, 4.1, 0.15], 0.12, 0.12, '#c8d0e0'),
  ...bothSides((side) => [rock(0.68, plum, mirror(side, [2.15, 4.1, 0.15])), band(0.55, 0.09, mustard, mirror(side, [2.15, 4.1, 0.15]), 1.3)]),
]

export const gallowsFair = {
  swarmling: { build: windUpMouse, gait: { style: 'scuttle', height: 0.14 } },
  footman: { build: marionette, gait: { style: 'hop', height: 0.6 } },
  charger: { build: hobbyHorse, gait: { style: 'gallop', height: 0.7 } },
  shooter: { build: knifeThrower, gait: { style: 'hop', height: 0.2 } },
  crusher: { build: strongMan, gait: { style: 'stomp', height: 0.35 } },
} satisfies Partial<Record<EnemyRole, Creature>>
