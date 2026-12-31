import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const wax = '#f0e0c0'
const flame = '#ffc860'
const shade = '#8878c0'
const suit = '#b06888'
const brass = '#f0c050'
const amber = '#c87838'
const wood = '#8a4a30'
const ebony = '#4a3a60'
const ivory = '#f4ecd8'

const candleShade = () => [
  part(tube(0.5, 0.52, 0.08, 7), '#c89848', { at: [0, 0.06, 0] }),
  part(tube(0.24, 0.24, 0.07, 7), wax, { at: [0, 0.98, 0], glow: 1.2 }),
  ...bothSides((side) => [orb(0.09, wax, mirror(side, [0.55, 0.44, 0.22]), [1, 1, 1], 1.3)]),
  part(cone(0.48, 0.55, 7), shade, { at: [0, 0.3, 0] }),
  part(tube(0.19, 0.21, 0.55, 7), wax, { at: [0, 0.72, 0], glow: 1.15 }),
  ...[0.3, 2.4, 4.4].map((angle, index) => orb(0.08, wax, [Math.sin(angle) * 0.2, 0.9 - index * 0.14, Math.cos(angle) * 0.2], [1, 1.7, 1], 1.2)),
  spike([0, 1, 0], [0.06, 1.5, -0.08], 0.16, flame, 2.6, 5),
  orb(0.14, '#fff6d0', [0, 1.08, 0], [1, 1, 1], 2.8),
  ...eyes('#202050', 0.09, 0.76, 0.2, 0.09, 1),
  ...bothSides((side) => [limb(mirror(side, [0.18, 0.62, 0]), mirror(side, [0.52, 0.45, 0.2]), 0.06, 0.04, shade)]),
]

const lateGuest = () => [
  ...bothSides((side) => [
    block([0.2, 0.7, 0.24], ebony, mirror(side, [0.17, 0.35, 0])),
    limb(mirror(side, [0.36, 1.55, 0]), mirror(side, [0.55, 1.05, 0.25]), 0.11, 0.09, suit),
  ]),
  part(tube(0.4, 0.3, 0.95, 7), suit, { at: [0, 1.18, 0], stretch: [1, 1, 0.78] }),
  block([0.14, 0.5, 0.06], ivory, [0, 1.4, 0.3], [-0.08, 0, 0], 1.3),
  orb(0.3, shade, [0, 1.92, 0]),
  ...eyes('#fff0b0', 0.12, 1.94, 0.28, 0.11, 3.2),
  part(tube(0.4, 0.4, 0.06, 9), ebony, { at: [0, 2.14, 0] }),
  orb(0.3, ebony, [0, 2.22, 0], [1, 0.95, 1]),
  part(tube(0.31, 0.31, 0.08, 8), brass, { at: [0, 2.2, 0], glow: 1.4 }),
  band(0.28, 0.1, brass, [0, 1.66, 0], 1.3),
  sheet([[0.18, 1.68, -0.1], [0.45, 1.6, -0.45], [0.75, 1.25, -0.8], [0.45, 1.3, -0.55]], brass, 1.3),
  part(cone(0.18, 0.24, 6), '#a0e8ff', { at: [0.57, 1.18, 0.35], turn: [Math.PI, 0, 0], glow: 2 }),
  limb([0.57, 0.95, 0.35], [0.57, 1.08, 0.35], 0.025, 0.025, ivory),
]

const doubleBass = () => [
  rock(0.66, amber, [0, 0.95, -0.75], [1.15, 0.7, 1.05]),
  rock(0.36, amber, [0, 0.98, -0.05], [1, 0.8, 1]),
  rock(0.5, amber, [0, 1, 0.5], [1.15, 0.7, 1]),
  block([0.18, 0.1, 1.6], ebony, [0, 1.48, 0.55], [-0.08, 0, 0]),
  limb([0, 1.15, 0.85], [0, 1.45, 1.75], 0.15, 0.13, wood),
  part(arc(0.24, 0.11, Math.PI * 1.7, 10), wood, { at: [0, 1.6, 1.98], turn: [0, Math.PI / 2, 0] }),
  ...[-0.07, 0.07].map((x) => block([0.028, 0.028, 2.3], '#fff0c0', [x, 1.58, 0.35], [-0.08, 0, 0], 2)),
  block([0.55, 0.14, 0.12], brass, [0, 1.56, -0.65], [0, 0, 0], 1.6),
  ...bothSides((side) => [
    block([0.09, 0.05, 0.6], ebony, mirror(side, [0.36, 1.42, -0.75]), [0, side * 0.2, 0]),
    orb(0.13, '#a0f0ff', mirror(side, [0.19, 1.42, 1.55]), [1, 1, 1], 3),
    ...[0.45, -0.85].map((z) => limb(mirror(side, [0.45, 0.85, z]), mirror(side, [0.82, 0.05, z + 0.25]), 0.12, 0.08, wood)),
    limb(mirror(side, [0.08, 1.7, 1.9]), mirror(side, [0.42, 1.78, 1.85]), 0.05, 0.08, ivory),
  ]),
  spike([0, 0.95, -1.4], [0, 0.6, -2], 0.1, brass, 1.4),
]

const trumpeter = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.1, 0.95, 0]), mirror(side, [0.28, 0.08, 0.05]), 0.09, 0.06, ebony),
    block([0.16, 0.1, 0.32], ivory, mirror(side, [0.28, 0.06, 0.12])),
    limb(mirror(side, [0.24, 1.5, 0]), mirror(side, [0.1, 1.6, 0.55]), 0.09, 0.07, shade),
    sheet([mirror(side, [0.12, 1.45, -0.12]), mirror(side, [0.9, 2, -0.3]), mirror(side, [1.15, 1.6, -0.35]), mirror(side, [0.8, 1.55, -0.3]), mirror(side, [0.9, 1.1, -0.35]), mirror(side, [0.15, 1.15, -0.15])], '#68a0e8', 1.3),
  ]),
  part(tube(0.24, 0.16, 0.7, 6), suit, { at: [0, 1.25, 0] }),
  orb(0.26, shade, [0, 1.85, 0]),
  ...eyes('#fff0b0', 0.11, 1.92, 0.22, 0.1, 3),
  part(tube(0.28, 0.28, 0.1, 8), ebony, { at: [0, 2.1, -0.02], turn: [-0.15, 0, 0] }),
  limb([0, 1.7, 0.25], [0, 1.72, 1.15], 0.07, 0.07, brass, 1.4),
  part(cone(0.42, 0.55, 9), brass, { at: [0, 1.73, 1.4], turn: [-Math.PI / 2, 0, 0], glow: 1.5 }),
  part(arc(0.14, 0.05, Math.PI * 2, 8), brass, { at: [0, 1.6, 0.65], turn: [0, Math.PI / 2, 0], glow: 1.3 }),
  ...[0.5, 0.65, 0.8].map((z) => part(tube(0.04, 0.04, 0.2, 5), ivory, { at: [0, 1.85, z] })),
]

const grandPiano = () => [
  block([2.6, 0.8, 1.6], ebony, [0, 1.7, 0.55]),
  block([1.9, 0.8, 0.9], ebony, [-0.35, 1.7, -0.65]),
  part(tube(0.85, 0.85, 0.8, 10), ebony, { at: [-0.5, 1.7, -1.15] }),
  block([2.7, 0.14, 1.7], brass, [0, 1.28, 0.55], [0, 0, 0], 1.2),
  block([2.5, 0.16, 2.6], '#6a5090', [0.45, 3.05, -0.45], [0, 0, 0.62]),
  block([2.2, 0.06, 2.3], brass, [0.5, 2.98, -0.45], [0, 0, 0.62], 1.1),
  limb([0.7, 2.1, 0], [1.05, 3.4, 0], 0.05, 0.05, brass, 1.4),
  block([2.5, 0.2, 0.55], ivory, [0, 1.95, 1.6], [0, 0, 0], 1.2),
  ...[-0.95, -0.67, -0.11, 0.17, 0.45, 1.01].map((x) => block([0.14, 0.14, 0.32], '#1a1428', [x, 2.08, 1.5])),
  block([2.4, 0.5, 0.2], '#1c1230', [0, 1.45, 1.4]),
  ...[-1.05, -0.7, -0.35, 0, 0.35, 0.7, 1.05].map((x, index) => spike([x, 1.85, 1.62], [x, index % 2 ? 1.45 : 1.32, 1.66], 0.12, ivory, 1.3)),
  ...[-0.9, -0.3, 0.3, 0.9].map((x) => spike([x, 1.2, 1.62], [x, 1.6, 1.66], 0.12, ivory, 1.3)),
  ...bothSides((side) => [
    orb(0.22, flame, mirror(side, [0.55, 2.42, 1.15]), [1.1, 0.8, 0.6], 3.2),
    block([0.55, 0.14, 0.18], brass, mirror(side, [0.58, 2.66, 1.18]), [0, 0, side * 0.35], 1.3),
    limb(mirror(side, [1.1, 1.35, 1]), mirror(side, [1.6, 0.2, 1.4]), 0.25, 0.14, ebony),
    rock(0.22, brass, mirror(side, [1.62, 0.18, 1.45]), [1, 0.8, 1], 1.4),
  ]),
  limb([-0.5, 1.35, -1.2], [-0.6, 0.2, -1.65], 0.25, 0.14, ebony),
  rock(0.22, brass, [-0.6, 0.18, -1.68], [1, 0.8, 1], 1.4),
  part(tube(0.05, 0.05, 0.5, 5), brass, { at: [-1.05, 2.35, 0.3] }),
  ...ringOf(3, (angle) => orb(0.1, flame, [-1.05 + Math.sin(angle) * 0.2, 2.72, 0.3 + Math.cos(angle) * 0.2], [0.8, 1.6, 0.8], 2.8)),
]

export const blueCellar = {
  swarmling: { build: candleShade, gait: { style: 'hop', height: 0.45 } },
  footman: { build: lateGuest, gait: { style: 'hop', height: 0.55 } },
  charger: { build: doubleBass, gait: { style: 'gallop', height: 0.4 } },
  shooter: { build: trumpeter, gait: { style: 'flutter', height: 0.3, elevation: 0.5 }, wings: { root: 0.22, floor: 1, strength: 1 } },
  crusher: { build: grandPiano, gait: { style: 'stomp', height: 0.3 } },
} satisfies Partial<Record<EnemyRole, Creature>>
