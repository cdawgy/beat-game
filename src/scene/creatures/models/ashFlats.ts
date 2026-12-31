import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const bone = '#ece4d0'
const oldBone = '#b8ac98'
const dust = '#cdb894'
const clay = '#c08660'
const clayDark = '#8a5c48'
const char = '#2e2836'
const ember = '#ffcf7a'
const scale = '#d8c290'

const dustHopper = () => [
  orb(0.26, dust, [0, 0.42, -0.05], [0.9, 0.8, 1.35]),
  orb(0.19, bone, [0, 0.5, 0.34]),
  ...eyes(ember, 0.1, 0.56, 0.5, 0.1, 3),
  ...bothSides((side) => [
    limb(mirror(side, [0.18, 0.42, -0.2]), mirror(side, [0.55, 0.95, -0.42]), 0.08, 0.05, clayDark),
    limb(mirror(side, [0.55, 0.95, -0.42]), mirror(side, [0.58, 0.04, -0.2]), 0.05, 0.03, clayDark),
    limb(mirror(side, [0.16, 0.34, 0.15]), mirror(side, [0.36, 0.03, 0.34]), 0.05, 0.03, clayDark),
    spike(mirror(side, [0.07, 0.62, 0.38]), mirror(side, [0.34, 1.0, 0.7]), 0.035, bone),
  ]),
  spike([0, 0.42, -0.4], [0, 0.55, -0.8], 0.12, oldBone),
]

const clayWalker = () => [
  ...bothSides((side) => [
    part(tube(0.14, 0.18, 0.65, 6), clayDark, { at: [side * 0.2, 0.34, 0] }),
    block([0.3, 0.12, 0.4], oldBone, mirror(side, [0.21, 0.06, 0.08])),
    limb(mirror(side, [0.36, 1.35, 0]), mirror(side, [0.62, 0.9, 0.12]), 0.14, 0.11, clay),
    orb(0.16, clayDark, mirror(side, [0.64, 0.78, 0.15])),
  ]),
  part(tube(0.44, 0.3, 0.85, 7), clay, { at: [0, 1.05, 0], stretch: [1, 1, 0.8] }),
  part(tube(0.47, 0.47, 0.09, 7), bone, { at: [0, 1.38, 0], stretch: [1, 1, 0.8] }),
  block([0.06, 0.4, 0.04], ember, [0.06, 1.05, 0.31], [0, 0, 0.35], 2),
  block([0.05, 0.24, 0.04], ember, [-0.07, 0.92, 0.29], [0, 0, -0.5], 2),
  part(tube(0.28, 0.2, 0.14, 7), clayDark, { at: [0, 1.52, 0] }),
  orb(0.36, clay, [0, 1.85, 0], [1, 0.95, 1]),
  part(tube(0.22, 0.18, 0.18, 8), clay, { at: [0, 2.18, 0] }),
  part(arc(0.22, 0.05, Math.PI * 2, 8), bone, { at: [0, 2.28, 0], turn: [Math.PI / 2, 0, 0] }),
  part(tube(0.17, 0.17, 0.03, 8), char, { at: [0, 2.28, 0] }),
  ...eyes(ember, 0.13, 1.88, 0.34, 0.12, 3),
  ...bothSides((side) => [part(arc(0.12, 0.045, Math.PI, 5), clayDark, { at: [side * 0.34, 1.9, 0], turn: [0, Math.PI / 2, -side * Math.PI / 2] })]),
]

const boneAntelope = () => [
  limb([0, 1.05, -0.95], [0, 1.15, 0.6], 0.11, 0.13, bone),
  ...[-0.65, -0.3, 0.05, 0.4].map((z, index) => part(arc(0.3 + index * 0.02, 0.05, Math.PI, 7), bone, { at: [0, 0.9, z] })),
  ...[-0.65, -0.3, 0.05, 0.4].map((z) => spike([0, 1.2, z], [0, 1.48, z - 0.16], 0.07, oldBone)),
  rock(0.3, oldBone, [0, 1.02, -0.95], [1.1, 0.9, 0.9]),
  limb([0, 1.15, 0.6], [0, 1.42, 1.15], 0.14, 0.11, bone),
  rock(0.25, bone, [0, 1.45, 1.3], [0.85, 0.85, 1.1]),
  part(cone(0.17, 0.55, 5), bone, { at: [0, 1.32, 1.68], turn: [Math.PI / 2 + 0.25, 0, 0] }),
  ...eyes(ember, 0.16, 1.52, 1.48, 0.1, 3),
  ...bothSides((side) => [
    limb(mirror(side, [0.13, 1.64, 1.22]), mirror(side, [0.45, 2.15, 0.75]), 0.09, 0.07, dust),
    limb(mirror(side, [0.45, 2.15, 0.75]), mirror(side, [0.72, 2.3, 0.05]), 0.07, 0.04, dust),
    spike(mirror(side, [0.72, 2.3, 0.05]), mirror(side, [0.68, 2.55, -0.4]), 0.045, dust),
    spike(mirror(side, [0.22, 1.55, 1.2]), mirror(side, [0.6, 1.6, 1.05]), 0.08, oldBone),
    ...[0.45, -0.85].flatMap((z) => [
      limb(mirror(side, [0.24, 0.95, z]), mirror(side, [0.36, 0.5, z + (z > 0 ? 0.3 : -0.3)]), 0.1, 0.06, bone),
      limb(mirror(side, [0.36, 0.5, z + (z > 0 ? 0.3 : -0.3)]), mirror(side, [0.38, 0.05, z + (z > 0 ? 0.45 : -0.1)]), 0.06, 0.05, oldBone),
    ]),
  ]),
]

const coil = (radius: number, height: number) => part(arc(radius, 0.13, Math.PI * 2, 10), scale, { at: [0, height, -0.15], turn: [Math.PI / 2, 0, 0] })

const spittingCobra = () => [
  coil(0.46, 0.17), coil(0.3, 0.4),
  spike([0.45, 0.16, -0.35], [1.0, 0.08, -0.7], 0.14, scale),
  limb([0, 0.45, -0.3], [0, 1.0, -0.28], 0.18, 0.16, scale),
  limb([0, 1.0, -0.28], [0, 1.55, -0.05], 0.16, 0.15, scale),
  limb([0, 1.55, -0.05], [0, 1.95, 0.12], 0.15, 0.13, scale),
  ...bothSides((side) => [
    sheet([mirror(side, [0.04, 1.55, -0.1]), mirror(side, [0.1, 1.15, -0.2]), mirror(side, [0.62, 1.5, -0.3]), mirror(side, [0.85, 1.95, -0.3]), mirror(side, [0.5, 2.25, -0.15]), mirror(side, [0.08, 2.05, 0.05])], bone),
    orb(0.13, char, mirror(side, [0.46, 1.84, -0.2]), [1, 1.3, 0.5]),
    orb(0.06, ember, mirror(side, [0.46, 1.86, -0.12]), [1, 1, 1], 2.6),
    spike(mirror(side, [0.08, 1.95, 0.4]), mirror(side, [0.09, 1.7, 0.46]), 0.035, bone),
  ]),
  ...[0.75, 1.15, 1.5].map((y, index) => block([0.24, 0.07, 0.06], bone, [0, y, -0.12 + index * 0.1], [-0.2, 0, 0])),
  rock(0.21, dust, [0, 2.04, 0.22], [1, 0.75, 1.25]),
  ...eyes(ember, 0.11, 2.1, 0.43, 0.09, 3.2),
  orb(0.07, '#eaffc8', [0, 1.95, 0.62], [1, 1, 1], 2.6),
]

const tortoiseSkull = () => [
  part(tube(0.55, 1.45, 0.75, 9), oldBone, { at: [0, 1.5, -0.2], stretch: [1, 1, 1.1] }),
  part(tube(1.5, 1.35, 0.3, 9), bone, { at: [0, 1.02, -0.2], stretch: [1, 1, 1.1] }),
  part(tube(1.2, 1.2, 0.3, 9), char, { at: [0, 0.82, -0.2], stretch: [1, 1, 1.05] }),
  rock(0.42, dust, [0, 1.95, -0.2]),
  spike([0, 2.1, -0.2], [0, 2.75, -0.4], 0.24, bone),
  ...ringOf(6, (angle) => [
    rock(0.3, dust, [Math.sin(angle) * 0.92, 1.58, -0.2 + Math.cos(angle) * 0.98], [1, 0.7, 1]),
    spike([Math.sin(angle) * 0.92, 1.66, -0.2 + Math.cos(angle) * 0.98], [Math.sin(angle) * 1.35, 2.2, -0.2 + Math.cos(angle) * 1.45], 0.16, bone),
  ]).flat(),
  rock(0.58, bone, [0, 1.15, 1.6], [1, 0.82, 1.05]),
  block([0.62, 0.3, 0.5], bone, [0, 0.82, 2.02]),
  block([0.66, 0.16, 0.62], oldBone, [0, 0.55, 1.9], [0.18, 0, 0]),
  ...[-0.22, -0.07, 0.08, 0.23].map((x) => spike([x, 0.72, 2.24], [x, 0.56, 2.24], 0.06, bone)),
  ...bothSides((side) => [
    orb(0.19, char, mirror(side, [0.3, 1.3, 2.05]), [1, 0.9, 0.7]),
    orb(0.09, ember, mirror(side, [0.3, 1.3, 2.18]), [1, 1, 1], 3.2),
    ...[0.75, -1.05].flatMap((z) => [
      limb(mirror(side, [1, 0.95, z]), mirror(side, [1.5, 0.3, z + 0.2]), 0.36, 0.3, dust),
      rock(0.34, oldBone, mirror(side, [1.52, 0.24, z + 0.24]), [1, 0.75, 1.1]),
      ...[-0.18, 0.18].map((x) => spike(mirror(side, [1.52 + x, 0.2, z + 0.45]), mirror(side, [1.55 + x, 0.04, z + 0.8]), 0.07, bone)),
    ]),
  ]),
  spike([0, 0.9, -1.7], [0, 0.45, -2.4], 0.28, dust),
]

export const ashFlats = {
  swarmling: { build: dustHopper, gait: { style: 'hop', height: 0.55 } },
  footman: { build: clayWalker, gait: { style: 'lumber', height: 0.3 } },
  charger: { build: boneAntelope, gait: { style: 'gallop', height: 0.45 } },
  shooter: { build: spittingCobra, gait: { style: 'scuttle', height: 0.2 } },
  crusher: { build: tortoiseSkull, gait: { style: 'stomp', height: 0.25 } },
} satisfies Partial<Record<EnemyRole, Creature>>
