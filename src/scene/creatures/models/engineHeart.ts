import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const iron = '#a0a8c0'
const ironDark = '#4c5266'
const brass = '#d0ac60'
const white = '#f4f8ff'
const molten = '#ffc040'
const skin = '#d8a880'
const beard = '#e06830'
const robe = '#5a48a8'
const spark = '#90f0ff'

const looseGear = () => [
  part(tube(0.56, 0.56, 0.42, 10), brass, { at: [0, 0.62, 0], turn: [0, 0, Math.PI / 2] }),
  ...ringOf(7, (angle) => block([0.42, 0.2, 0.2], brass, [0, 0.62 + Math.cos(angle) * 0.62, Math.sin(angle) * 0.62], [angle, 0, 0])),
  part(tube(0.25, 0.25, 0.5, 8), ironDark, { at: [0, 0.62, 0], turn: [0, 0, Math.PI / 2] }),
  ...bothSides((side) => [
    orb(0.15, white, mirror(side, [0.27, 0.62, 0]), [0.6, 1, 1], 3),
    limb(mirror(side, [0.16, 0.5, 0]), mirror(side, [0.42, 0.06, 0.15]), 0.07, 0.05, iron),
  ]),
]

const ironDwarf = () => [
  part(tube(0.6, 0.66, 1, 6), iron, { at: [0, 1.1, 0] }),
  block([0.3, 0.3, 0.12], molten, [0, 1.25, 0.6], [0, 0, Math.PI / 4], 2.4),
  orb(0.34, skin, [0, 1.85, 0.12]),
  part(cone(0.46, 0.9, 5), beard, { at: [0, 1.45, 0.52], turn: [Math.PI - 0.3, 0, 0] }),
  ...eyes(white, 0.14, 1.93, 0.43, 0.1, 3),
  part(tube(0.24, 0.45, 0.42, 6), ironDark, { at: [0, 2.2, 0.08] }),
  block([0.1, 0.45, 0.75], brass, [0, 2.55, 0.05]),
  ...bothSides((side) => [
    block([0.34, 0.6, 0.4], ironDark, mirror(side, [0.3, 0.3, 0])),
    block([0.4, 0.2, 0.55], iron, mirror(side, [0.3, 0.1, 0.08])),
    orb(0.34, brass, mirror(side, [0.72, 1.55, 0])),
    limb(mirror(side, [0.76, 1.45, 0]), mirror(side, [0.9, 1, 0.35]), 0.17, 0.15, iron),
  ]),
  block([0.14, 1, 0.95], ironDark, [-1.02, 1.05, 0.45]),
  part(arc(0.26, 0.07, Math.PI * 2, 6), molten, { at: [-1.1, 1.05, 0.45], turn: [0, Math.PI / 2, 0], glow: 1.6 }),
  limb([0.95, 0.7, 0.45], [0.95, 2.1, 0.6], 0.08, 0.08, brass),
  block([0.3, 0.55, 0.75], ironDark, [0.95, 2.25, 0.62]),
]

const warDrill = () => [
  block([1.3, 0.85, 1.7], ironDark, [0, 1, -0.4]),
  block([1, 0.55, 0.9], brass, [0, 1.65, -0.65]),
  part(tube(0.62, 0.72, 0.5, 8), iron, { at: [0, 1.05, 0.65], turn: [Math.PI / 2, 0, 0] }),
  part(cone(0.66, 1.8, 8), white, { at: [0, 1.05, 1.8], turn: [Math.PI / 2, 0, 0] }),
  ...[1.15, 1.6, 2.05].map((z, index) => part(arc(0.55 - index * 0.16, 0.08, Math.PI * 2, 8), ironDark, { at: [0, 1.05, z] })),
  orb(0.22, molten, [0, 2.1, -0.4], [1, 1, 1], 3.2),
  ...bothSides((side) => [
    block([0.42, 0.6, 2.1], iron, mirror(side, [0.85, 0.34, -0.35])),
    ...[-1.05, -0.35, 0.35].map((z) => part(tube(0.28, 0.28, 0.48, 8), ironDark, { at: mirror(side, [0.85, 0.34, z]), turn: [0, 0, Math.PI / 2] })),
    part(tube(0.14, 0.18, 0.8, 6), iron, { at: mirror(side, [0.45, 1.95, -1.05]), turn: [-0.25, 0, 0] }),
    block([0.18, 0.18, 0.08], spark, mirror(side, [0.3, 1.75, -0.19]), [0, 0, 0], 3),
  ]),
]

const coilMage = () => [
  part(cone(0.82, 1.9, 7), robe, { at: [0, 0.95, 0] }),
  orb(0.3, skin, [0, 2.05, 0.08]),
  part(cone(0.3, 0.6, 5), white, { at: [0, 1.72, 0.34], turn: [Math.PI - 0.3, 0, 0] }),
  ...eyes(spark, 0.12, 2.1, 0.36, 0.1, 3.4),
  ...[2.35, 2.62, 2.89].map((height, index) => part(arc(0.46 - index * 0.1, 0.09, Math.PI * 2, 9), brass, { at: [0, height, 0], turn: [Math.PI / 2, 0, 0], glow: 1.2 })),
  limb([0, 2.2, 0], [0, 3.2, 0], 0.08, 0.06, ironDark),
  orb(0.25, spark, [0, 3.4, 0], [1, 1, 1], 3.4),
  ...bothSides((side) => [
    limb(mirror(side, [0.3, 1.6, 0]), mirror(side, [0.85, 1.5, 0.45]), 0.17, 0.13, robe),
    orb(0.22, spark, mirror(side, [0.95, 1.55, 0.55]), [1, 1, 1], 3),
    spike(mirror(side, [0.95, 1.7, 0.55]), mirror(side, [1.3, 2.3, 0.5]), 0.07, white, 2.4),
    part(arc(0.3, 0.06, Math.PI * 2, 7), iron, { at: mirror(side, [0.95, 1.55, 0.55]), turn: [0.5, side * 0.6, 0] }),
  ]),
]

const sideCog = (side: number) => [
  part(tube(1.05, 1.05, 0.45, 10), brass, { at: mirror(side, [1.85, 3.1, -0.1]), turn: [0, 0, Math.PI / 2] }),
  ...ringOf(8, (angle) => block([0.4, 0.38, 0.38], brass, mirror(side, [1.85, 3.1 + Math.cos(angle) * 1.15, -0.1 + Math.sin(angle) * 1.15]), [angle, 0, 0])),
  orb(0.3, molten, mirror(side, [2.15, 3.1, -0.1]), [0.6, 1, 1], 2.6),
]

const gearTitan = () => [
  part(tube(1, 0.75, 1.7, 8), ironDark, { at: [0, 2.4, 0] }),
  part(arc(0.62, 0.16, Math.PI * 2, 10), white, { at: [0, 2.5, 0.95], glow: 1.6 }),
  orb(0.38, molten, [0, 2.5, 0.92], [1, 1, 0.6], 3),
  block([0.95, 0.7, 0.8], iron, [0, 3.7, 0.25]),
  ...eyes(white, 0.22, 3.78, 0.68, 0.2, 3.4),
  part(cone(0.36, 0.8, 4), brass, { at: [0, 4.4, 0.2] }),
  ...bothSides((side) => [
    ...sideCog(side),
    limb(mirror(side, [0.55, 1.6, 0]), mirror(side, [0.95, 0.25, 0.15]), 0.36, 0.3, iron),
    block([0.85, 0.35, 1.15], ironDark, mirror(side, [1, 0.17, 0.3])),
    limb(mirror(side, [2.05, 2.4, 0.15]), mirror(side, [2.3, 1.2, 0.8]), 0.28, 0.34, iron),
    block([0.8, 0.75, 0.85], ironDark, mirror(side, [2.35, 0.9, 0.9])),
    block([0.82, 0.14, 0.87], white, mirror(side, [2.35, 1.28, 0.9]), [0, 0, 0], 1.4),
  ]),
]

export const engineHeart = {
  swarmling: { build: looseGear, gait: { style: 'scuttle', height: 0.24 } },
  footman: { build: ironDwarf, gait: { style: 'hop', height: 0.35 } },
  charger: { build: warDrill, gait: { style: 'gallop', height: 0.2 } },
  shooter: { build: coilMage, gait: { style: 'hover', height: 0.25, elevation: 0.3 } },
  crusher: { build: gearTitan, gait: { style: 'stomp', height: 0.45 } },
} satisfies Partial<Record<EnemyRole, Creature>>
