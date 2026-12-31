import { bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const char = '#2e2834'
const ashGrey = '#564c60'
const navy = '#28305c'
const plum = '#52245c'
const flame = '#ff8a10'
const yellow = '#ffd040'
const gold = '#e8a828'

const burntPage = () => [
  sheet([[0, 0.95, 0.05], [-0.5, 1.15, 0], [-0.45, 0.55, 0.12], [0, 0.35, 0.18], [0.45, 0.55, 0.12], [0.5, 1.15, 0]], char),
  ...[0.95, 0.75].map((height) => block([0.55, 0.05, 0.05], ashGrey, [0, height, 0.14])),
  orb(0.22, ashGrey, [0, 1.3, 0.05]),
  ...eyes(yellow, 0.1, 1.32, 0.25, 0.08, 3),
  ...[-0.3, 0, 0.3].map((x) => spike([x, 1.05, -0.05], [x * 1.3, 1.75 - Math.abs(x), -0.25], 0.12, flame, 2.4)),
  ...bothSides((side) => [limb(mirror(side, [0.14, 0.45, 0.1]), mirror(side, [0.24, 0.04, 0.2]), 0.06, 0.05, char)]),
]

const footmanInAsh = () => [
  ...bothSides((side) => [
    block([0.2, 0.75, 0.24], char, mirror(side, [0.2, 0.38, 0])),
    limb(mirror(side, [0.38, 1.6, 0]), mirror(side, [0.65, 1.15, 0.3]), 0.11, 0.09, navy),
    spike(mirror(side, [0.25, 1, -0.3]), mirror(side, [0.4, 0.45, -0.7]), 0.2, navy),
  ]),
  part(tube(0.42, 0.34, 0.95, 6), navy, { at: [0, 1.25, 0] }),
  ...[1.05, 1.3, 1.55].map((height) => block([0.14, 0.09, 0.08], gold, [0, height, 0.4])),
  orb(0.31, ashGrey, [0, 2, 0.02]),
  orb(0.34, '#d8d0c8', [0, 2.14, -0.08], [1.05, 0.9, 1]),
  ...eyes(flame, 0.12, 2.02, 0.32, 0.09, 3),
  block([0.95, 0.08, 0.7], gold, [0.75, 1.2, 0.55]),
  part(tube(0.11, 0.07, 0.24, 6), yellow, { at: [0.95, 1.36, 0.55], glow: 1.8 }),
  spike([0.55, 1.25, 0.6], [0.55, 1.75, 0.6], 0.14, flame, 2.6),
]

const lionOfState = () => [
  orb(0.66, char, [0, 1.05, -0.35], [0.95, 0.9, 1.35]),
  orb(0.5, ashGrey, [0, 1.6, 0.75]),
  ...ringOf(9, (angle) => spike([Math.sin(angle) * 0.4, 1.6 + Math.cos(angle) * 0.4, 0.6], [Math.sin(angle) * 1.05, 1.6 + Math.cos(angle) * 1.05, 0.35], 0.22, flame, 1.9)),
  block([0.4, 0.3, 0.35], ashGrey, [0, 1.45, 1.2]),
  orb(0.11, char, [0, 1.56, 1.4]),
  ...eyes(yellow, 0.2, 1.75, 1.2, 0.12, 3),
  part(tube(0.34, 0.3, 0.2, 7), gold, { at: [0, 2.2, 0.75], glow: 1.3 }),
  ...bothSides((side) => [
    limb(mirror(side, [0.42, 0.95, 0.35]), mirror(side, [0.52, 0.1, 0.65]), 0.21, 0.15, ashGrey),
    block([0.34, 0.2, 0.46], char, mirror(side, [0.52, 0.12, 0.75])),
    limb(mirror(side, [0.42, 0.95, -0.95]), mirror(side, [0.52, 0.1, -1.05]), 0.22, 0.14, ashGrey),
  ]),
  limb([0, 1.2, -1.15], [0.3, 2.1, -1.7], 0.1, 0.07, char),
  orb(0.22, flame, [0.3, 2.2, -1.72], [1, 1.4, 1], 2.6),
]

const candleBearer = () => [
  part(cone(0.75, 1.6, 7), plum, { at: [0, 0.8, 0] }),
  part(tube(0.26, 0.34, 0.55, 7), plum, { at: [0, 1.65, 0] }),
  orb(0.3, ashGrey, [0, 2.15, 0.02]),
  part(cone(0.4, 0.55, 6), char, { at: [0, 2.5, -0.08], turn: [-0.3, 0, 0] }),
  ...eyes(yellow, 0.11, 2.16, 0.3, 0.08, 3),
  limb([0, 1.1, 0.65], [0, 2.3, 0.75], 0.07, 0.07, gold),
  band(0.5, 0.06, gold, [0, 2.3, 0.75], 1.3),
  ...[-0.55, 0, 0.55].flatMap((x) => [
    part(tube(0.09, 0.09, 0.5, 6), '#f4ecd8', { at: [x, 2.6 + (x ? 0 : 0.25), 0.75], glow: 1.1 }),
    spike([x, 2.85 + (x ? 0 : 0.25), 0.75], [x, 3.35 + (x ? 0 : 0.25), 0.75], 0.15, flame, 2.8),
  ]),
  ...bothSides((side) => [limb(mirror(side, [0.3, 1.8, 0]), mirror(side, [0.12, 1.55, 0.65]), 0.1, 0.09, plum)]),
]

const chandelier = () => [
  part(tube(0.28, 0.5, 2.2, 7), char, { at: [0, 2.3, 0] }),
  orb(0.55, gold, [0, 1.15, 0]),
  spike([0, 0.8, 0], [0, 0.05, 0], 0.3, gold),
  orb(0.34, gold, [0, 3.55, 0]),
  limb([0, 3.8, 0], [0, 4.7, 0], 0.09, 0.09, ashGrey),
  band(1.9, 0.16, gold, [0, 2, 0]),
  band(1.05, 0.13, gold, [0, 3.05, 0]),
  ...ringOf(6, (angle) => limb([0, 1.5, 0], [Math.sin(angle) * 1.9, 2, Math.cos(angle) * 1.9], 0.12, 0.09, char)),
  ...ringOf(6, (angle) => spike([Math.sin(angle) * 1.9, 2.35, Math.cos(angle) * 1.9], [Math.sin(angle) * 1.9, 3.1, Math.cos(angle) * 1.9], 0.24, flame, 2.8)),
  ...ringOf(6, (angle) => part(tube(0.14, 0.14, 0.4, 6), '#f4ecd8', { at: [Math.sin(angle) * 1.9, 2.2, Math.cos(angle) * 1.9] })),
  ...ringOf(6, (angle) => spike([Math.sin(angle + 0.52) * 1.85, 1.95, Math.cos(angle + 0.52) * 1.85], [Math.sin(angle + 0.52) * 1.85, 1.2, Math.cos(angle + 0.52) * 1.85], 0.14, '#c8e8ff', 1.6)),
  ...eyes(yellow, 0.22, 2.55, 0.42, 0.17, 3.2),
]

export const burningPalace = {
  swarmling: { build: burntPage, gait: { style: 'hop', height: 0.5 }, scale: 1.15 },
  footman: { build: footmanInAsh, gait: { style: 'hop', height: 0.4 } },
  charger: { build: lionOfState, gait: { style: 'gallop', height: 0.6 } },
  shooter: { build: candleBearer, gait: { style: 'hop', height: 0.15 } },
  crusher: { build: chandelier, gait: { style: 'stomp', height: 0.5 } },
} satisfies Partial<Record<EnemyRole, Creature>>
