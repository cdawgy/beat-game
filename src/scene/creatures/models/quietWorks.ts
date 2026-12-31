import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const steel = '#3e5058'
const steelLight = '#90a8b0'
const bone = '#f4eedc'
const brass = '#d0a850'
const brassDark = '#8a6c30'
const mint = '#60ffc0'
const skin = '#d8a07c'
const coral = '#d0704a'

const ballBearing = () => [
  orb(0.52, steel, [0, 0.55, 0], [1, 1, 1]),
  band(0.54, 0.11, brass, [0, 0.55, 0], 1.2),
  part(arc(0.54, 0.08, Math.PI * 2, 10), steelLight, { at: [0, 0.55, 0], turn: [0, Math.PI / 2, 0] }),
  block([0.46, 0.14, 0.1], mint, [0, 0.72, 0.46], [-0.4, 0, 0], 3),
  ...ringOf(4, (angle) => orb(0.13, bone, [Math.sin(angle + 0.8) * 0.68, 0.14, Math.cos(angle + 0.8) * 0.68])),
]

const labDwarf = () => [
  part(cone(0.78, 1.6, 7), bone, { at: [0, 0.95, 0] }),
  part(tube(0.4, 0.5, 0.5, 7), bone, { at: [0, 1.45, 0] }),
  block([0.1, 1.1, 0.1], steel, [0, 1.05, 0.55], [-0.3, 0, 0]),
  orb(0.4, skin, [0, 2.05, 0.05]),
  orb(0.3, coral, [0, 1.75, 0.3], [1.1, 0.9, 0.7]),
  band(0.42, 0.07, steel, [0, 2.15, 0.02]),
  ...bothSides((side) => [
    part(arc(0.14, 0.055, Math.PI * 2, 7), brass, { at: mirror(side, [0.17, 2.14, 0.42]) }),
    block([0.17, 0.15, 0.05], mint, mirror(side, [0.17, 2.14, 0.4]), [0, 0, 0], 2.8),
    orb(0.2, coral, mirror(side, [0.32, 2.45, -0.05]), [0.8, 1.2, 0.8]),
    block([0.26, 0.3, 0.42], steel, mirror(side, [0.24, 0.15, 0.08])),
    limb(mirror(side, [0.45, 1.6, 0]), mirror(side, [0.78, 1.2, 0.42]), 0.15, 0.13, bone),
    orb(0.13, skin, mirror(side, [0.8, 1.16, 0.46])),
  ]),
  part(cone(0.3, 0.45, 7), mint, { at: [0.82, 1.3, 0.62], glow: 2 }),
  part(tube(0.08, 0.1, 0.35, 6), steelLight, { at: [0.82, 1.68, 0.62] }),
]

const pistonHound = () => [
  part(tube(0.5, 0.5, 1.7, 8), steel, { at: [0, 1.2, -0.1], turn: [Math.PI / 2, 0, 0] }),
  ...[-0.6, 0.4].map((z) => part(arc(0.52, 0.09, Math.PI * 2, 8), brass, { at: [0, 1.2, z] })),
  block([0.7, 0.55, 0.75], bone, [0, 1.6, 1.05]),
  block([0.44, 0.32, 0.6], steelLight, [0, 1.42, 1.6]),
  block([0.46, 0.1, 0.55], brassDark, [0, 1.2, 1.55], [0.2, 0, 0]),
  ...eyes(mint, 0.19, 1.72, 1.44, 0.16, 3.2),
  ...bothSides((side) => [
    spike(mirror(side, [0.26, 1.85, 0.85]), mirror(side, [0.45, 2.45, 0.7]), 0.15, steel),
    ...[0.55, -0.75].flatMap((z) => [
      limb(mirror(side, [0.45, 1.15, z]), mirror(side, [0.85, 0.75, z + 0.15]), 0.13, 0.13, steelLight),
      limb(mirror(side, [0.85, 0.75, z + 0.15]), mirror(side, [0.78, 0.15, z]), 0.2, 0.2, brass),
      block([0.3, 0.14, 0.45], steel, mirror(side, [0.78, 0.07, z + 0.1])),
    ]),
  ]),
  limb([0, 1.35, -1], [0, 2.15, -1.45], 0.09, 0.06, steelLight),
  orb(0.17, mint, [0, 2.25, -1.5], [1, 1, 1], 2.6),
]

const needleArm = () => [
  part(tube(0.45, 0.65, 0.4, 8), bone, { at: [0, 0.45, 0] }),
  ...ringOf(3, (angle) => limb([Math.sin(angle) * 0.4, 0.5, Math.cos(angle) * 0.4], [Math.sin(angle) * 1.05, 0.06, Math.cos(angle) * 1.05], 0.11, 0.07, steel)),
  orb(0.28, brass, [0, 0.85, 0]),
  limb([0, 0.85, 0], [0, 2.35, -0.75], 0.16, 0.13, steel),
  orb(0.24, brass, [0, 2.35, -0.75]),
  limb([0, 2.35, -0.75], [0, 2.75, 0.55], 0.13, 0.11, steelLight),
  orb(0.34, bone, [0, 2.75, 0.55]),
  orb(0.17, mint, [0, 2.8, 0.85], [1, 1, 0.6], 3.4),
  spike([0, 2.6, 0.7], [0, 1.9, 2.1], 0.14, '#f0f8ff', 1.4),
  part(tube(0.2, 0.2, 0.5, 7), mint, { at: [0, 3.15, 0.35], glow: 1.5 }),
]

const counterweight = () => [
  ...bothSides((side) => [
    block([0.38, 4.1, 0.38], steel, mirror(side, [1.45, 2.4, 0])),
    block([0.8, 0.35, 1.3], brassDark, mirror(side, [1.45, 0.18, 0.1])),
    orb(0.22, mint, mirror(side, [1.45, 4.75, 0]), [1, 1, 1], 2.6),
    limb(mirror(side, [1.45, 2.6, 0.1]), mirror(side, [2.2, 1.5, 0.75]), 0.2, 0.17, steelLight),
    part(tube(0.36, 0.36, 0.55, 8), brass, { at: mirror(side, [2.25, 1.2, 0.85]) }),
  ]),
  block([3.4, 0.4, 0.5], steel, [0, 4.4, 0]),
  part(arc(0.42, 0.13, Math.PI * 2, 8), brassDark, { at: [0, 4.05, 0.1] }),
  limb([0, 4.15, 0.1], [0, 3.2, 0.1], 0.07, 0.07, steelLight),
  part(tube(0.55, 1.15, 1.95, 8), brass, { at: [0, 2.2, 0.1] }),
  part(tube(1.18, 1.18, 0.25, 8), brassDark, { at: [0, 1.2, 0.1] }),
  part(tube(0.34, 0.34, 0.3, 8), brassDark, { at: [0, 3.3, 0.1] }),
  ...eyes(mint, 0.33, 2.4, 1.02, 0.24, 3.2),
  block([0.7, 0.12, 0.2], steel, [0, 1.85, 1.1]),
]

export const quietWorks = {
  swarmling: { build: ballBearing, gait: { style: 'scuttle', height: 0.14 } },
  footman: { build: labDwarf, gait: { style: 'hop', height: 0.4 } },
  charger: { build: pistonHound, gait: { style: 'gallop', height: 0.55 } },
  shooter: { build: needleArm, gait: { style: 'lumber', height: 0.12 } },
  crusher: { build: counterweight, gait: { style: 'stomp', height: 0.45 } },
} satisfies Partial<Record<EnemyRole, Creature>>
