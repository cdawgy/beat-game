import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const skin = '#e0a878'
const beard = '#e8e0d0'
const rust = '#c06a2c'
const rustDark = '#7a3e1c'
const steel = '#c4c8d4'
const slate = '#3a3c4a'
const fur = '#b08860'
const tail = '#e0a0a0'
const stone = '#b0aab0'
const stoneDark = '#77727c'
const flame = '#ffb040'

const railRat = () => [
  orb(0.36, fur, [0, 0.36, -0.1], [0.85, 0.8, 1.5]),
  orb(0.25, fur, [0, 0.4, 0.55], [1, 0.9, 1.1], 1.15),
  spike([0, 0.38, 0.7], [0, 0.3, 1.1], 0.14, tail),
  ...eyes(flame, 0.13, 0.5, 0.72, 0.11, 3),
  ...bothSides((side) => [
    orb(0.21, tail, mirror(side, [0.26, 0.72, 0.4]), [1, 1, 0.3]),
    block([0.12, 0.26, 0.15], rustDark, mirror(side, [0.28, 0.13, 0.25])),
    block([0.12, 0.26, 0.15], rustDark, mirror(side, [0.28, 0.13, -0.45])),
  ]),
  limb([0, 0.34, -0.6], [-0.25, 0.3, -1.1], 0.08, 0.06, tail),
  limb([-0.25, 0.3, -1.1], [0.1, 0.45, -1.55], 0.06, 0.03, tail),
]

const dwarfBase = (coat: string, coatDark: string) => [
  part(tube(0.46, 0.6, 0.9, 7), coat, { at: [0, 1.05, 0] }),
  part(tube(0.62, 0.62, 0.14, 7), slate, { at: [0, 0.75, 0] }),
  orb(0.38, skin, [0, 1.75, 0.12]),
  part(cone(0.42, 0.95, 5), beard, { at: [0, 1.3, 0.48], turn: [Math.PI - 0.25, 0, 0] }),
  orb(0.11, skin, [0, 1.72, 0.5], [1, 1.2, 1], 1.1),
  ...eyes('#2a1a10', 0.15, 1.85, 0.47, 0.09, 1),
  ...bothSides((side) => [
    block([0.3, 0.6, 0.34], coatDark, mirror(side, [0.26, 0.3, 0])),
    block([0.34, 0.18, 0.5], slate, mirror(side, [0.26, 0.09, 0.08])),
    orb(0.27, coatDark, mirror(side, [0.6, 1.38, 0])),
    limb(mirror(side, [0.66, 1.3, 0]), mirror(side, [0.82, 0.9, 0.4]), 0.17, 0.14, coat),
    orb(0.15, skin, mirror(side, [0.83, 0.86, 0.44])),
  ]),
]

const pickDwarf = () => [
  ...dwarfBase(rust, rustDark),
  part(tube(0.3, 0.44, 0.34, 7), steel, { at: [0, 2.06, 0.05] }),
  orb(0.13, flame, [0, 2.14, 0.4], [1, 1, 0.7], 3),
  limb([0.85, 0.3, 0.45], [0.85, 2.3, 0.65], 0.07, 0.07, '#8a5a2b'),
  spike([0.85, 2.3, 0.65], [0.85, 2.0, 1.55], 0.15, steel, 1.2),
  spike([0.85, 2.3, 0.65], [0.85, 2.05, -0.2], 0.15, steel, 1.2),
]

const lampDwarf = () => [
  ...dwarfBase('#4a7a8a', '#2c4a58'),
  part(cone(0.46, 0.85, 6), '#2c4a58', { at: [0, 2.3, -0.02], turn: [-0.2, 0, 0] }),
  limb([-0.85, 0.9, 0.45], [-0.8, 2.9, 0.55], 0.06, 0.06, slate),
  limb([-0.8, 2.9, 0.55], [-0.3, 3.1, 0.75], 0.05, 0.05, slate),
  block([0.56, 0.1, 0.56], rustDark, [-0.25, 3.02, 0.8]),
  orb(0.3, flame, [-0.25, 2.66, 0.8], [1, 1.2, 1], 3),
  block([0.46, 0.09, 0.46], rustDark, [-0.25, 2.3, 0.8]),
]

const mineCart = () => [
  block([1.5, 0.75, 1.9], rustDark, [0, 0.85, 0]),
  block([1.75, 0.2, 2.15], rust, [0, 1.32, 0]),
  block([1.3, 0.18, 0.2], steel, [0, 0.85, 1.02]),
  ...bothSides((side) => [
    part(tube(0.42, 0.42, 0.22, 8), slate, { at: mirror(side, [0.85, 0.42, 0.65]), turn: [0, 0, Math.PI / 2] }),
    part(tube(0.42, 0.42, 0.22, 8), slate, { at: mirror(side, [0.85, 0.42, -0.65]), turn: [0, 0, Math.PI / 2] }),
    part(tube(0.16, 0.16, 0.26, 6), steel, { at: mirror(side, [0.87, 0.42, 0.65]), turn: [0, 0, Math.PI / 2] }),
    spike(mirror(side, [0.55, 0.85, 1]), mirror(side, [0.75, 0.75, 1.75]), 0.14, steel),
  ]),
  rock(0.45, stone, [-0.3, 1.6, -0.2]),
  rock(0.38, stoneDark, [0.35, 1.55, 0.25]),
  rock(0.3, stone, [0.2, 1.65, -0.55]),
  orb(0.22, flame, [0.05, 1.8, 0.15], [1, 1.3, 1], 2.6),
  ...eyes(flame, 0.35, 1.05, 1.0, 0.22, 3.2),
]

const pillarBearer = () => [
  ...bothSides((side) => [
    block([0.6, 1.1, 0.7], slate, mirror(side, [0.55, 0.55, 0])),
    block([0.75, 0.3, 1], rustDark, mirror(side, [0.55, 0.15, 0.15])),
    limb(mirror(side, [1.15, 2.35, 0.2]), mirror(side, [1.65, 2.9, 0.1]), 0.38, 0.3, rust),
    limb(mirror(side, [1.65, 2.9, 0.1]), mirror(side, [1.25, 3.85, 0]), 0.3, 0.26, skin),
    orb(0.55, rustDark, mirror(side, [1.15, 2.35, 0.1])),
  ]),
  part(tube(1.1, 0.95, 1.5, 7), rust, { at: [0, 1.85, 0] }),
  orb(0.55, skin, [0, 2.75, 0.55]),
  part(cone(0.7, 1.6, 6), beard, { at: [0, 1.95, 0.98], turn: [Math.PI - 0.18, 0, 0] }),
  ...eyes(flame, 0.22, 2.9, 1.03, 0.14, 3),
  part(tube(0.45, 0.62, 0.35, 7), steel, { at: [0, 3.15, 0.5] }),
  part(tube(0.5, 0.5, 4.2, 8), stone, { at: [0, 4.15, -0.1], turn: [0, 0, Math.PI / 2] }),
  ...bothSides((side) => [
    block([0.45, 1.3, 1.3], stoneDark, mirror(side, [2.3, 4.15, -0.1])),
    part(arc(0.53, 0.09, Math.PI * 2, 8), flame, { at: mirror(side, [0.75, 4.15, -0.1]), turn: [0, Math.PI / 2, 0], glow: 1.6 }),
  ]),
  ...ringOf(3, (_, index) => spike([-0.5 + index * 0.5, 1.2, 0.95], [-0.5 + index * 0.5, 0.75, 1.1], 0.14, steel)),
]

export const longHall = {
  swarmling: { build: railRat, gait: { style: 'scuttle', height: 0.18 } },
  footman: { build: pickDwarf, gait: { style: 'hop', height: 0.45 } },
  charger: { build: mineCart, gait: { style: 'gallop', height: 0.22 } },
  shooter: { build: lampDwarf, gait: { style: 'hop', height: 0.22 } },
  crusher: { build: pillarBearer, gait: { style: 'stomp', height: 0.4 } },
} satisfies Partial<Record<EnemyRole, Creature>>
