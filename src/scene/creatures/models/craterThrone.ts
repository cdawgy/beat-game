import { bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const white = '#f6f0e0'
const silver = '#b8bcd0'
const gold = '#ffc83c'
const star = '#fff2b0'
const night = '#2a2438'
const violet = '#8a70c8'

const starMite = () => [
  orb(0.28, star, [0, 0.5, 0], [1, 1, 1], 1.7),
  ...bothSides((side) => [
    spike(mirror(side, [0.15, 0.55, 0]), mirror(side, [0.75, 0.75, 0]), 0.14, gold, 1.5),
    spike(mirror(side, [0.12, 0.4, 0]), mirror(side, [0.45, 0.02, 0.1]), 0.13, gold, 1.3),
  ]),
  spike([0, 0.65, 0], [0, 1.25, 0], 0.14, gold, 1.5),
  spike([0, 0.5, -0.15], [0, 0.55, -0.85], 0.14, gold, 1.5),
  ...eyes(night, 0.11, 0.55, 0.26, 0.1, 1),
]

const crownGuard = () => [
  ...bothSides((side) => [
    block([0.22, 0.75, 0.26], silver, mirror(side, [0.2, 0.38, 0])),
    orb(0.25, gold, mirror(side, [0.55, 1.65, 0])),
    limb(mirror(side, [0.5, 1.55, 0]), mirror(side, [0.65, 1.05, 0.35]), 0.11, 0.09, white),
  ]),
  part(tube(0.48, 0.32, 0.95, 6), white, { at: [0, 1.25, 0] }),
  block([0.14, 0.8, 0.08], gold, [0, 1.25, 0.45]),
  part(tube(0.26, 0.3, 0.5, 6), silver, { at: [0, 2.02, 0] }),
  block([0.4, 0.08, 0.06], night, [0, 2.05, 0.3]),
  ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.22, 2.25, Math.cos(angle) * 0.22], [Math.sin(angle) * 0.4, 2.7, Math.cos(angle) * 0.4], 0.09, gold, 1.6)),
  limb([0.7, 0.2, 0.45], [0.7, 2.7, 0.45], 0.05, 0.05, gold),
  spike([0.7, 2.7, 0.45], [0.7, 3.4, 0.45], 0.17, star, 2),
  block([0.6, 0.9, 0.12], gold, [-0.7, 1.15, 0.5]),
]

const cometRider = () => [
  rock(0.72, white, [0, 1, 0.45], [1, 0.95, 1.1], 1.3),
  ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.4, 1 + Math.cos(angle) * 0.4, 0], [Math.sin(angle) * 0.75, 1 + Math.cos(angle) * 0.75, -2.1], 0.3, gold, 1.8)),
  spike([0, 1, 0], [0, 1, -2.7], 0.42, star, 2),
  spike([0, 1, 1.1], [0, 0.95, 1.95], 0.34, gold, 1.4),
  ...eyes(night, 0.3, 1.2, 1.15, 0.17, 1),
  block([0.55, 0.75, 0.4], night, [0, 1.95, 0.1], [0.4, 0, 0]),
  orb(0.28, silver, [0, 2.5, 0.35]),
  block([0.3, 0.07, 0.06], star, [0, 2.52, 0.62], [0, 0, 0], 3),
  spike([0, 2.7, 0.3], [0, 3.15, -0.25], 0.14, violet),
  limb([0.3, 2.1, 0.2], [0.7, 1.8, 0.8], 0.09, 0.07, night),
  limb([0.7, 1.7, 0.3], [0.7, 1.9, 2.2], 0.07, 0.03, silver),
  sheet([[0, 2.2, -0.1], [-0.85, 2.3, -1.1], [-0.1, 1.9, -0.85], [0.85, 2.3, -1.1]], violet),
]

const courtAstrologer = () => [
  part(cone(0.85, 1.7, 7), violet, { at: [0, 0.85, 0] }),
  part(tube(0.24, 0.34, 0.45, 7), violet, { at: [0, 1.75, 0] }),
  orb(0.28, '#e8c0a0', [0, 2.15, 0.02]),
  part(cone(0.3, 0.75, 6), white, { at: [0, 1.75, 0.3], turn: [Math.PI, 0, 0] }),
  part(cone(0.36, 1.15, 6), night, { at: [0, 2.9, -0.1], turn: [-0.18, 0, 0] }),
  part(tube(0.55, 0.55, 0.06, 8), night, { at: [0, 2.33, 0] }),
  orb(0.13, star, [0, 3.55, -0.22], [1, 1, 1], 3),
  ...eyes(night, 0.1, 2.2, 0.28, 0.07, 1),
  limb([0.3, 1.85, 0], [0.55, 1.5, 0.55], 0.1, 0.09, violet),
  limb([0.55, 1.2, 0.3], [0.55, 1.95, 1.35], 0.12, 0.2, gold, 1.2),
  orb(0.17, star, [0.55, 2.02, 1.42], [1, 1, 1], 3),
  band(0.45, 0.05, gold, [-0.85, 1.9, 0.2], 1.6),
  band(0.45, 0.05, silver, [-0.85, 1.9, 0.2], 1.4),
  orb(0.16, star, [-0.85, 1.9, 0.2], [1, 1, 1], 3),
  limb([-0.3, 1.85, 0], [-0.75, 1.45, 0.2], 0.1, 0.09, violet),
]

const executioner = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.45, 1.6, 0]), mirror(side, [0.75, 0.15, 0]), 0.36, 0.3, night),
    block([0.7, 0.32, 0.9], silver, mirror(side, [0.77, 0.16, 0.15])),
    rock(0.55, gold, mirror(side, [1.2, 3.05, 0])),
    limb(mirror(side, [1.2, 2.9, 0]), mirror(side, [0.9, 2.1, 0.95]), 0.3, 0.24, white),
  ]),
  part(tube(1.1, 0.65, 1.7, 7), white, { at: [0, 2.35, 0] }),
  block([1.45, 0.32, 1.05], gold, [0, 1.6, 0]),
  orb(0.44, night, [0, 3.45, 0.15]),
  part(cone(0.6, 1.1, 7), night, { at: [0, 4, 0.05] }),
  ...eyes(star, 0.17, 3.5, 0.55, 0.14, 3.2),
  limb([0.95, 1.5, 1.15], [-1.7, 3.8, 0.7], 0.14, 0.14, silver),
  sheet([[-1.5, 3.65, 0.75], [-1.45, 4.95, 0.75], [-2.55, 4.45, 0.75], [-2.85, 3.5, 0.75], [-2.35, 2.75, 0.75]], star, 1.5),
  spike([-1.75, 3.8, 0.7], [-1.1, 4.45, 0.7], 0.2, gold, 1.4),
]

export const craterThrone = {
  swarmling: { build: starMite, gait: { style: 'hop', height: 0.4 }, scale: 1.2 },
  footman: { build: crownGuard, gait: { style: 'hop', height: 0.4 } },
  charger: { build: cometRider, gait: { style: 'hover', height: 0.2, elevation: 0.3 } },
  shooter: { build: courtAstrologer, gait: { style: 'hover', height: 0.2 } },
  crusher: { build: executioner, gait: { style: 'stomp', height: 0.4 } },
} satisfies Partial<Record<EnemyRole, Creature>>
