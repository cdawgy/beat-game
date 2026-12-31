import { arc, bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const stone = '#beb8cc'
const stoneDark = '#807a98'
const wool = '#ece4d0'
const amber = '#ffb84d'
const mint = '#7df0d0'
const rose = '#e480c4'
const violet = '#8a62b8'
const skin = '#c09070'
const dark = '#2c2838'

const pebbleChick = () => [
  rock(0.36, stone, [0, 0.48, -0.06], [1, 0.95, 1.15]),
  rock(0.24, wool, [0, 0.86, 0.2]),
  spike([0, 0.83, 0.38], [0, 0.78, 0.68], 0.1, amber, 1.6),
  ...eyes(dark, 0.14, 0.94, 0.38, 0.09, 1),
  ...[-0.1, 0, 0.1].map((x) => spike([x, 1.05, 0.18], [x * 2.4, 1.35, 0.02], 0.05, mint, 1.8)),
  ...bothSides((side) => [
    sheet([mirror(side, [0.28, 0.62, 0.1]), mirror(side, [0.66, 0.78, -0.2]), mirror(side, [0.56, 0.55, -0.32]), mirror(side, [0.3, 0.38, -0.2])], stoneDark),
    limb(mirror(side, [0.14, 0.25, 0]), mirror(side, [0.18, 0.04, 0.05]), 0.05, 0.04, amber),
    block([0.16, 0.05, 0.24], amber, mirror(side, [0.18, 0.03, 0.12])),
  ]),
  spike([0, 0.55, -0.4], [0, 0.82, -0.72], 0.12, stoneDark),
]

const flagWarden = () => [
  ...bothSides((side) => [
    block([0.24, 0.6, 0.28], dark, mirror(side, [0.18, 0.3, 0])),
    limb(mirror(side, [0.38, 1.5, 0]), mirror(side, [0.68, 1.1, 0.2]), 0.14, 0.12, violet),
    orb(0.13, skin, mirror(side, [0.7, 1.08, 0.22])),
    block([0.14, 0.34, 0.1], amber, mirror(side, [0.3, 2.02, 0]), [0, 0, side * 0.2], 1.3),
    limb(mirror(side, [0.3, 1.86, 0]), mirror(side, [0.38, 1.55, 0.08]), 0.035, 0.035, mint, 1.5),
  ]),
  part(tube(0.34, 0.72, 0.95, 4), violet, { at: [0, 1.08, 0], turn: [0, Math.PI / 4, 0] }),
  part(tube(0.57, 0.64, 0.12, 4), amber, { at: [0, 0.82, 0], turn: [0, Math.PI / 4, 0], glow: 1.4 }),
  part(tube(0.47, 0.51, 0.08, 4), mint, { at: [0, 1.14, 0], turn: [0, Math.PI / 4, 0], glow: 1.4 }),
  orb(0.3, skin, [0, 1.84, 0]),
  ...eyes('#fff6c0', 0.12, 1.86, 0.28, 0.09, 2.8),
  part(tube(0.18, 0.34, 0.34, 8), rose, { at: [0, 2.16, -0.02], glow: 1.1 }),
  orb(0.13, wool, [0, 2.4, -0.02]),
  limb([0.74, 0.1, 0.3], [0.74, 3.35, 0.15], 0.055, 0.045, wool),
  sheet([[0.74, 3.3, 0.15], [1.75, 3.1, 0.1], [1.5, 2.85, 0.12], [1.8, 2.55, 0.1], [0.74, 2.55, 0.17]], amber, 1.6),
  sheet([[0.76, 3.05, 0.2], [1.4, 2.95, 0.18], [1.4, 2.78, 0.18], [0.76, 2.82, 0.22]], mint, 1.8),
  orb(0.1, amber, [0.74, 3.42, 0.15], [1, 1, 1], 2.4),
]

const stoneLlama = () => [
  rock(0.62, stone, [0, 1.02, -0.45], [0.95, 0.85, 1.45]),
  rock(0.5, stone, [0, 1.06, 0.4], [1, 0.9, 1]),
  block([1.22, 0.14, 0.95], violet, [0, 1.56, -0.42]),
  block([1.26, 0.15, 0.2], amber, [0, 1.56, -0.2], [0, 0, 0], 1.5),
  block([1.26, 0.15, 0.2], mint, [0, 1.56, -0.66], [0, 0, 0], 1.5),
  ...bothSides((side) => [
    block([0.08, 0.5, 0.9], violet, mirror(side, [0.62, 1.34, -0.42]), [0, 0, side * 0.1]),
    orb(0.11, rose, mirror(side, [0.66, 1.04, -0.05]), [1, 1.4, 1], 1.5),
    orb(0.11, amber, mirror(side, [0.66, 1.04, -0.8]), [1, 1.4, 1], 1.7),
    ...[0.55, -0.95].flatMap((z) => [limb(mirror(side, [0.36, 0.85, z]), mirror(side, [0.42, 0.12, z * 1.12]), 0.17, 0.11, stoneDark), block([0.24, 0.14, 0.3], dark, mirror(side, [0.42, 0.07, z * 1.12 + 0.05]))]),
    spike(mirror(side, [0.17, 1.82, 1.6]), mirror(side, [0.3, 2.3, 1.3]), 0.1, wool),
  ]),
  limb([0, 1.1, 0.7], [0, 1.62, 1.55], 0.33, 0.21, stone),
  rock(0.3, wool, [0, 1.66, 1.78], [0.95, 0.85, 1.15]),
  block([0.26, 0.22, 0.34], stone, [0, 1.56, 2.1], [0.2, 0, 0]),
  ...eyes(amber, 0.2, 1.74, 2.02, 0.1, 3),
  spike([0, 1.2, -1.3], [0, 1.45, -1.75], 0.2, wool),
]

const slingShepherd = () => [
  ...bothSides((side) => [limb(mirror(side, [0.14, 0.95, 0]), mirror(side, [0.24, 0.05, 0.05]), 0.09, 0.06, dark), block([0.16, 0.1, 0.3], stoneDark, mirror(side, [0.24, 0.05, 0.12]))]),
  part(tube(0.2, 0.38, 0.85, 6), rose, { at: [0, 1.3, 0] }),
  part(tube(0.3, 0.33, 0.1, 6), mint, { at: [0, 1.14, 0], glow: 1.5 }),
  orb(0.24, skin, [0, 1.93, 0]),
  ...eyes(dark, 0.1, 1.94, 0.22, 0.08, 1),
  part(tube(0.72, 0.78, 0.07, 10), wool, { at: [0, 2.14, 0] }),
  part(tube(0.24, 0.3, 0.24, 8), amber, { at: [0, 2.28, 0], glow: 1.2 }),
  limb([-0.25, 1.65, 0], [-0.75, 1.35, 0.3], 0.09, 0.06, rose),
  limb([0.25, 1.65, 0], [0.7, 2.25, 0.1], 0.09, 0.06, rose),
  orb(0.11, skin, [0.7, 2.28, 0.1]),
  limb([0.7, 2.3, 0.1], [1.35, 2.75, -0.35], 0.03, 0.03, wool, 1.4),
  part(arc(0.55, 0.035, Math.PI * 1.6, 12), wool, { at: [0.85, 2.75, 0], turn: [Math.PI / 2, 0, 0], glow: 1.4 }),
  rock(0.17, mint, [1.38, 2.75, -0.35], [1, 1, 1], 2.4),
  rock(0.22, stoneDark, [-0.78, 1.3, 0.34]),
]

const boulderAlpaca = () => [
  rock(1.45, wool, [0, 2.05, -0.35], [1.05, 0.95, 1.1]),
  ...ringOf(7, (angle, index) => rock(0.66, index % 2 ? stone : wool, [Math.sin(angle) * 1.2, 2.35 + (index % 3) * 0.28, -0.4 + Math.cos(angle) * 1.15])),
  rock(0.85, stone, [0, 3.25, -0.55], [1.2, 0.75, 1]),
  ...bothSides((side) => [
    ...[0.6, -1.15].flatMap((z) => [limb(mirror(side, [0.85, 1.4, z]), mirror(side, [1, 0.2, z * 1.1]), 0.42, 0.34, stoneDark), block([0.75, 0.3, 0.85], dark, mirror(side, [1, 0.15, z * 1.1 + 0.08]))]),
    spike(mirror(side, [0.26, 3.6, 1.35]), mirror(side, [0.55, 4.25, 1.1]), 0.17, stone),
    orb(0.17, rose, mirror(side, [0.5, 3.1, 1.6]), [1, 1.5, 1], 1.6),
    limb(mirror(side, [0.55, 2.9, 1.1]), mirror(side, [1.35, 2.5, 0.3]), 0.09, 0.09, amber, 1.5),
  ]),
  limb([0, 2.4, 0.85], [0, 3.15, 1.45], 0.6, 0.42, stoneDark),
  rock(0.52, stoneDark, [0, 3.35, 1.6]),
  block([0.46, 0.38, 0.45], stone, [0, 3.18, 2.05], [0.15, 0, 0]),
  block([0.2, 0.06, 0.05], dark, [0, 3.12, 2.29]),
  ...eyes(amber, 0.27, 3.45, 2.04, 0.15, 3),
  rock(0.26, stone, [0, 3.85, 1.5], [1.4, 0.8, 1]),
  part(arc(0.62, 0.11, Math.PI * 2, 10), violet, { at: [0, 2.85, 1.2], turn: [0.9, 0, 0] }),
  orb(0.2, mint, [0, 2.32, 1.55], [1, 1, 0.7], 2.4),
]

export const highPastures = {
  swarmling: { build: pebbleChick, gait: { style: 'hop', height: 0.5 } },
  footman: { build: flagWarden, gait: { style: 'hop', height: 0.4 } },
  charger: { build: stoneLlama, gait: { style: 'gallop', height: 0.45 } },
  shooter: { build: slingShepherd, gait: { style: 'flutter', height: 0.2, elevation: 0.15 }, wings: { root: 0.3, floor: 2.4, strength: 0.3 } },
  crusher: { build: boulderAlpaca, gait: { style: 'stomp', height: 0.3 } },
} satisfies Partial<Record<EnemyRole, Creature>>
