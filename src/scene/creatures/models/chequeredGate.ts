import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const ink = '#1c1830'
const inkBlue = '#2c3a9a'
const violet = '#5a2c90'
const teal = '#14707a'
const coat = '#2a2440'
const skin = '#b88468'
const green = '#1f9a68'
const gold = '#e8a820'
const paper = '#d8cca0'
const leather = '#6a2c70'
const leatherTwo = '#1f4a6a'
const horse = '#34285c'

const inkBlot = () => [
  rock(0.42, ink, [0, 0.36, 0], [1.1, 0.75, 1]),
  ...ringOf(7, (angle, index) => orb(0.2 - (index % 3) * 0.04, index % 2 ? ink : violet, [Math.sin(angle) * (0.55 + (index % 3) * 0.14), 0.12, Math.cos(angle) * (0.55 + (index % 3) * 0.14)], [1, 0.6, 1])),
  orb(0.2, inkBlue, [0.05, 0.68, -0.1]),
  spike([0.05, 0.75, -0.1], [-0.1, 1.15, -0.35], 0.12, ink),
  ...eyes('#ffffff', 0.17, 0.52, 0.42, 0.17, 2.4),
]

const customsClerk = () => [
  ...bothSides((side) => [block([0.26, 0.6, 0.28], ink, mirror(side, [0.2, 0.3, 0])), block([0.3, 0.14, 0.44], ink, mirror(side, [0.2, 0.07, 0.08]))]),
  part(tube(0.3, 0.55, 1.15, 7), coat, { at: [0, 1.15, 0] }),
  block([0.14, 0.75, 0.1], paper, [0, 1.3, 0.38], [-0.2, 0, 0]),
  orb(0.3, skin, [0, 1.95, 0.02]),
  part(tube(0.3, 0.32, 0.2, 8), ink, { at: [0, 2.22, 0] }),
  part(tube(0.55, 0.55, 0.08, 8), green, { at: [0, 2.14, 0.3], stretch: [1, 1, 1], glow: 1.3 }),
  ...eyes('#fff0c0', 0.12, 1.96, 0.3, 0.09),
  limb([-0.32, 1.6, 0], [-0.75, 1.2, 0.35], 0.11, 0.09, coat),
  block([0.6, 0.75, 0.14], leatherTwo, [-0.8, 1.2, 0.5], [-0.4, 0.2, 0]),
  block([0.46, 0.6, 0.05], paper, [-0.78, 1.24, 0.6], [-0.4, 0.2, 0]),
  limb([0.32, 1.6, 0], [0.8, 1.55, 0.35], 0.11, 0.09, coat),
  limb([0.82, 1.9, 0.4], [0.82, 1.45, 0.4], 0.11, 0.11, '#7a4a20'),
  block([0.55, 0.3, 0.55], ink, [0.82, 1.25, 0.4]),
  block([0.6, 0.08, 0.6], gold, [0.82, 1.42, 0.4]),
]

const stampHorse = () => [
  rock(0.66, horse, [0, 1.25, -0.5], [0.85, 0.85, 1.55]),
  limb([0, 1.35, 0.25], [0, 1.45, 1.15], 0.38, 0.26, horse),
  block([0.95, 0.8, 0.8], ink, [0, 1.25, 1.5]),
  block([1.05, 0.16, 0.9], gold, [0, 0.82, 1.5]),
  limb([0, 1.65, 1.5], [0, 2.1, 1.35], 0.14, 0.14, '#7a4a20'),
  orb(0.2, gold, [0, 2.15, 1.33], [1, 1, 1], 1.4),
  ...eyes('#fff0c0', 0.3, 1.45, 1.92, 0.15, 3),
  ...bothSides((side) => [
    spike(mirror(side, [0.3, 1.7, 1.2]), mirror(side, [0.45, 2.15, 1.05]), 0.13, horse),
    ...[0.15, -1.15].flatMap((z) => [
      limb(mirror(side, [0.35, 1, z]), mirror(side, [0.45, 0.2, z + 0.12]), 0.17, 0.11, horse),
      block([0.32, 0.22, 0.36], gold, mirror(side, [0.45, 0.11, z + 0.14])),
    ]),
  ]),
  ...[0.75, 0.35, -0.05].map((z, index) => spike([0, 1.7, z], [0, 2.1 - index * 0.05, z - 0.35], 0.18, violet)),
  sheet([[0, 1.35, -1.4], [0.35, 1.45, -2.2], [0, 1.15, -2], [-0.35, 1.45, -2.2]], violet),
  block([0.95, 0.1, 0.9], leatherTwo, [0, 1.8, -0.45]),
]

const quillThrower = () => [
  ...bothSides((side) => [limb(mirror(side, [0.14, 1, 0]), mirror(side, [0.35, 0.05, 0.1]), 0.08, 0.06, ink), block([0.2, 0.1, 0.36], gold, mirror(side, [0.35, 0.05, 0.18]))]),
  part(tube(0.22, 0.34, 0.9, 6), violet, { at: [0, 1.35, 0] }),
  orb(0.28, skin, [0, 2.05, 0.1]),
  part(cone(0.3, 0.55, 6), ink, { at: [0, 2.45, 0.06] }),
  ...eyes('#fff0c0', 0.12, 2.08, 0.36, 0.1),
  ...[-1.25, -0.75, -0.25, 0.25, 0.75, 1.25].flatMap((angle, index) => {
    const tip: [number, number, number] = [Math.sin(angle) * 1.75, 1.5 + Math.cos(angle) * 1.6, -0.75]
    const side: [number, number, number] = [Math.cos(angle) * 0.24, -Math.sin(angle) * 0.24, 0]
    const mid: [number, number, number] = [tip[0] * 0.65, 1.5 + (tip[1] - 1.5) * 0.65, -0.55]
    return [
      sheet([[0, 1.5, -0.3], [mid[0] + side[0], mid[1] + side[1], mid[2]], tip, [mid[0] - side[0], mid[1] - side[1], mid[2]]], index % 2 ? teal : inkBlue, 1.15),
      orb(0.09, gold, tip, [1, 1, 1], 1.8),
    ]
  }),
  limb([0.22, 1.65, 0], [0.7, 1.9, 0.4], 0.1, 0.07, violet),
  limb([0.7, 1.9, -0.05], [0.7, 1.9, 1.15], 0.04, 0.02, paper),
  spike([0.7, 1.9, 1.1], [0.7, 1.9, 1.55], 0.12, gold, 1.6),
  limb([-0.22, 1.65, 0], [-0.55, 1.2, 0.2], 0.1, 0.07, violet),
]

const tome = (size: [number, number, number], colour: string, at: [number, number, number], turn = 0) => [
  block(size, colour, at, [0, turn, 0]),
  block([size[0] * 0.92, size[1] * 0.6, size[2] + 0.06], paper, at, [0, turn, 0]),
  block([size[0] * 0.1, size[1] + 0.06, size[2] + 0.1], gold, [at[0] - size[0] * 0.32, at[1], at[2]], [0, turn, 0]),
]

const ledgerGolem = () => [
  ...bothSides((side) => [
    ...tome([1, 0.55, 1.1], leatherTwo, mirror(side, [0.75, 0.3, 0])),
    ...tome([0.85, 0.55, 0.9], leather, mirror(side, [0.75, 0.9, 0]), side * 0.2),
    ...tome([1.7, 0.6, 1.3], side > 0 ? leather : leatherTwo, mirror(side, [1.85, 3.55, 0]), side * 0.25),
    limb(mirror(side, [1.95, 3.3, 0]), mirror(side, [2.4, 1.9, 0.5]), 0.3, 0.3, ink),
    ...tome([1.15, 0.9, 1.25], side > 0 ? leatherTwo : leather, mirror(side, [2.5, 1.45, 0.7]), side * 0.15),
  ]),
  ...tome([2.3, 0.65, 1.5], leather, [0, 1.55, 0], 0.08),
  ...tome([2.6, 0.7, 1.65], leatherTwo, [0, 2.25, 0], -0.12),
  ...tome([2.4, 0.65, 1.55], inkBlue, [0, 2.95, 0], 0.1),
  ...tome([1.2, 0.8, 1], ink, [0, 3.75, 0.35]),
  block([0.34, 0.14, 0.1], '#ffd860', [-0.28, 3.82, 0.92], [0, 0, 0], 3.2),
  block([0.34, 0.14, 0.1], '#ffd860', [0.28, 3.82, 0.92], [0, 0, 0], 3.2),
  ...[-0.4, 0.45].map((x, index) => block([0.8, 0.14, 1], paper, [x, 4.3 + index * 0.16, -0.2], [0, x, x * 0.5])),
  sheet([[0.2, 2.6, 0.9], [0.55, 2.5, 0.95], [0.45, 1.1, 1.05], [0.3, 1.4, 1], [0.15, 1.15, 1.05]], gold, 1.3),
]

const gavelWing = (side: number) => [
  sheet([mirror(side, [0.22, 1, 0.1]), mirror(side, [1.1, 1.2, 0.35]), mirror(side, [2.05, 1.08, -0.1]), mirror(side, [1.5, 1.03, -0.25]), mirror(side, [1.55, 1, -0.65]), mirror(side, [0.9, 0.99, -0.5]), mirror(side, [0.25, 0.97, -0.4])], coat),
  limb(mirror(side, [0.22, 1.03, 0.1]), mirror(side, [1.1, 1.23, 0.35]), 0.11, 0.07, violet),
  limb(mirror(side, [1.1, 1.23, 0.35]), mirror(side, [2.05, 1.1, -0.1]), 0.07, 0.02, violet),
  sheet([mirror(side, [0.85, 1.14, 0.1]), mirror(side, [1.4, 1.14, 0.1]), mirror(side, [1.1, 1.08, -0.4])], paper),
]

const gavelMagpie = () => [
  orb(0.34, ink, [0, 0.98, -0.05], [0.95, 0.95, 1.45]),
  orb(0.24, violet, [0, 1.16, 0.45]),
  spike([0, 1.12, 0.6], [0, 0.95, 0.95], 0.1, gold),
  ...eyes('#fff0c0', 0.13, 1.24, 0.64, 0.1, 3),
  ...bothSides(gavelWing),
  limb([0, 1.3, 0.4], [0, 1.5, 0.85], 0.07, 0.07, '#7a4a20'),
  part(tube(0.24, 0.24, 1.15, 8), '#8a4a20', { at: [0, 1.55, 0.95], turn: [0, 0, Math.PI / 2] }),
  ...bothSides((side) => [part(arc(0.25, 0.05, Math.PI * 2, 8), gold, { at: mirror(side, [0.42, 1.55, 0.95]), turn: [0, Math.PI / 2, 0], glow: 1.4 })]),
  sheet([[0, 0.98, -0.4], [-0.4, 0.98, -1.55], [0, 0.98, -1.25], [0.4, 0.98, -1.55]], violet),
]

export const chequeredGate = {
  swarmling: { build: inkBlot, gait: { style: 'hop', height: 0.5 } },
  footman: { build: customsClerk, gait: { style: 'hop', height: 0.5 } },
  charger: { build: stampHorse, gait: { style: 'gallop', height: 0.5 } },
  shooter: { build: quillThrower, gait: { style: 'hop', height: 0.45 } },
  crusher: { build: ledgerGolem, gait: { style: 'lumber', height: 0.3 } },
  drifter: { build: gavelMagpie, gait: { style: 'flutter', height: 0.3, elevation: 1.5 }, wings: { root: 0.3, floor: 0.6, strength: 1.1 } },
} satisfies Partial<Record<EnemyRole, Creature>>
