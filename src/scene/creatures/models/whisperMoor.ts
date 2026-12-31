import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const heather = '#c77dff'
const heatherDeep = '#7a3fa8'
const peat = '#8a5f4a'
const peatDark = '#5a3a30'
const silver = '#e4e9f6'
const moss = '#9fd07a'
const reed = '#e8d58a'
const glint = '#f6e9ff'

const heatherImp = () => [
  orb(0.34, heatherDeep, [0, 0.55, 0], [1, 1.1, 0.95]),
  orb(0.3, silver, [0, 1.05, 0.08], [1, 0.9, 0.95], 1.1),
  ...eyes('#ffe86a', 0.12, 1.08, 0.35, 0.11, 3),
  ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.18, 1.2, Math.cos(angle) * 0.18], [Math.sin(angle) * 0.45, 1.75, Math.cos(angle) * 0.45], 0.14, heather, 1.5)),
  spike([0, 1.25, 0], [0, 2, -0.1], 0.14, heather, 1.8),
  ...bothSides((side) => [
    spike(mirror(side, [0.22, 1.1, 0]), mirror(side, [0.7, 1.35, -0.15]), 0.11, silver),
    limb(mirror(side, [0.25, 0.65, 0.05]), mirror(side, [0.6, 0.45, 0.3]), 0.08, 0.06, silver),
    limb(mirror(side, [0.15, 0.35, 0]), mirror(side, [0.3, 0.05, 0.12]), 0.1, 0.08, silver),
  ]),
]

const peatWalker = () => [
  part(tube(0.42, 0.56, 1.1, 6), peat, { at: [0, 1.35, 0] }),
  rock(0.52, peatDark, [0, 2, 0], [1.3, 0.75, 0.9]),
  rock(0.4, peat, [0, 2.45, 0.2], [1, 0.95, 0.95]),
  ...eyes('#baff7a', 0.14, 2.48, 0.58, 0.12, 3),
  rock(0.42, moss, [0, 2.72, 0.05], [1.2, 0.5, 1.1], 1.1),
  ...[-0.22, 0.04, 0.26].map((x, index) => spike([x, 2.8, 0], [x * 2, 3.3 + index * 0.12, -0.15], 0.08, heather, 1.5)),
  ...bothSides((side) => [
    limb(mirror(side, [0.55, 2.05, 0]), mirror(side, [0.95, 1.3, 0.2]), 0.2, 0.17, peat),
    limb(mirror(side, [0.95, 1.3, 0.2]), mirror(side, [0.9, 0.55, 0.5]), 0.17, 0.22, peatDark),
    orb(0.22, moss, mirror(side, [0.7, 2.25, -0.05]), [1.2, 0.8, 1], 1.1),
    limb(mirror(side, [0.25, 0.9, 0]), mirror(side, [0.34, 0.1, 0.05]), 0.22, 0.18, peatDark),
    block([0.36, 0.18, 0.55], peatDark, mirror(side, [0.36, 0.09, 0.14])),
  ]),
]

const moorHound = () => [
  orb(0.52, silver, [0, 1.05, 0.15], [0.9, 1, 1.35]),
  orb(0.38, heatherDeep, [0, 0.95, -0.7], [0.9, 0.95, 1.2]),
  orb(0.36, silver, [0, 1.55, 0.95], [0.95, 0.9, 1.05], 1.1),
  spike([0, 1.45, 1.1], [0, 1.35, 1.85], 0.23, silver),
  orb(0.09, '#2a1640', [0, 1.37, 1.82]),
  ...eyes('#ffd23a', 0.17, 1.68, 1.24, 0.12, 3.4),
  ...[-0.4, -0.05, 0.3, 0.65].map((z) => spike([0, 1.45, z], [0, 1.95, z - 0.35], 0.16, heather, 1.4)),
  ...bothSides((side) => [
    spike(mirror(side, [0.2, 1.8, 0.85]), mirror(side, [0.42, 2.35, 0.7]), 0.13, heatherDeep),
    limb(mirror(side, [0.32, 0.95, 0.55]), mirror(side, [0.42, 0.05, 0.85]), 0.14, 0.08, silver),
    limb(mirror(side, [0.3, 0.95, -0.75]), mirror(side, [0.4, 0.5, -1.05]), 0.17, 0.11, heatherDeep),
    limb(mirror(side, [0.4, 0.5, -1.05]), mirror(side, [0.38, 0.05, -0.85]), 0.11, 0.08, silver),
  ]),
  limb([0, 1.05, -1.05], [0, 1.75, -1.75], 0.12, 0.03, heather, 1.3),
]

const reedPiper = () => [
  part(cone(0.62, 1.5, 7), heatherDeep, { at: [0, 0.85, 0] }),
  part(tube(0.24, 0.36, 0.5, 6), heather, { at: [0, 1.75, 0] }),
  orb(0.32, silver, [0, 2.25, 0.05], [1, 1, 1], 1.1),
  part(cone(0.48, 0.75, 6), reed, { at: [0, 2.8, -0.02], turn: [-0.12, 0, 0] }),
  part(arc(0.46, 0.06, Math.PI * 2, 8), reed, { at: [0, 2.47, 0], turn: [Math.PI / 2, 0, 0] }),
  ...eyes('#7affd8', 0.12, 2.28, 0.33, 0.1, 3),
  ...[-0.3, -0.15, 0, 0.15, 0.3].map((x, index) => limb([x, 2.05, 0.6], [x * 1.3, 1.25 - index * 0.13, 0.9], 0.065, 0.065, reed, 1.4)),
  block([0.78, 0.09, 0.1], peat, [0, 1.85, 0.68]),
  ...bothSides((side) => [
    limb(mirror(side, [0.28, 1.9, 0]), mirror(side, [0.6, 1.55, 0.35]), 0.11, 0.09, heather),
    limb(mirror(side, [0.6, 1.55, 0.35]), mirror(side, [0.3, 1.75, 0.68]), 0.09, 0.08, silver),
  ]),
  ...[-0.35, 0.3].map((x) => spike([x, 1.8, -0.4], [x * 2, 3, -0.8], 0.07, reed, 1.3)),
]

const bogGiant = () => [
  rock(1.15, peat, [0, 2.3, 0], [1.15, 1, 0.9]),
  rock(0.9, peatDark, [0, 1.3, 0], [1, 0.8, 0.9]),
  rock(0.55, peat, [0, 3.2, 0.7], [1, 0.9, 1]),
  block([0.7, 0.16, 0.2], '#2a1a18', [0, 3.0, 1.15]),
  ...eyes('#d6ff5a', 0.22, 3.35, 1.18, 0.18, 3.2),
  rock(0.85, moss, [-0.35, 3.25, -0.35], [1.4, 0.65, 1.1], 1.1),
  ...ringOf(6, (angle) => spike([Math.sin(angle) * 0.7 - 0.2, 3.5, Math.cos(angle) * 0.55 - 0.45], [Math.sin(angle) * 1.2 - 0.25, 4.45, Math.cos(angle) * 0.9 - 0.6], 0.22, heather, 1.4)),
  part(tube(0.16, 0.26, 1.7, 5), silver, { at: [0.75, 3.85, -0.4], turn: [0, 0, -0.2] }),
  ...bothSides((side) => [
    limb(mirror(side, [1.15, 2.7, 0]), mirror(side, [1.95, 1.65, 0.3]), 0.42, 0.34, peat),
    limb(mirror(side, [1.95, 1.65, 0.3]), mirror(side, [1.85, 0.6, 0.9]), 0.34, 0.5, peatDark),
    rock(0.55, moss, mirror(side, [1.85, 0.55, 0.95]), [1, 0.85, 1]),
    limb(mirror(side, [0.55, 1.1, 0]), mirror(side, [0.75, 0.1, 0.1]), 0.45, 0.42, peatDark),
    orb(0.13, glint, mirror(side, [1.45, 2.55, 0.5]), [1, 1, 1], 2.4),
  ]),
]

export const whisperMoor = {
  swarmling: { build: heatherImp, gait: { style: 'hop', height: 0.6 } },
  footman: { build: peatWalker, gait: { style: 'lumber', height: 0.25 } },
  charger: { build: moorHound, gait: { style: 'gallop', height: 0.6 } },
  shooter: { build: reedPiper, gait: { style: 'hop', height: 0.2 } },
  crusher: { build: bogGiant, gait: { style: 'stomp', height: 0.4 } },
} satisfies Partial<Record<EnemyRole, Creature>>
