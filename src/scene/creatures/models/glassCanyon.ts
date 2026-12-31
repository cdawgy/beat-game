import { arc, bothSides, cone, part } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const glass = '#8fe8ff'
const glassDeep = '#3f7fc8'
const frost = '#e8fbff'
const violet = '#b08cff'
const gold = '#ffe26a'
const mint = '#7affc0'
const stone = '#4a4668'

const glassMite = () => [
  part(cone(0.42, 0.5, 4), glass, { at: [0, 0.65, 0], glow: 1.3 }),
  part(cone(0.42, 0.3, 4), glassDeep, { at: [0, 0.27, 0], turn: [Math.PI, 0, 0] }),
  orb(0.2, frost, [0, 0.55, 0.4], [1, 1, 1], 1.6),
  ...eyes('#ff9ad8', 0.1, 0.6, 0.58, 0.09, 3),
  spike([0, 0.75, -0.1], [0, 1.35, -0.35], 0.14, violet, 1.6),
  ...bothSides((side) =>
    [-0.3, 0.05, 0.4].flatMap((z) => [
      limb(mirror(side, [0.25, 0.45, z * 0.8]), mirror(side, [0.65, 0.65, z]), 0.06, 0.05, frost, 1.3),
      spike(mirror(side, [0.65, 0.65, z]), mirror(side, [0.9, 0.02, z * 1.2]), 0.07, glass, 1.3),
    ]),
  ),
]

const prismMan = () => [
  part(cone(0.62, 1.0, 3), glass, { at: [0, 1.85, 0], turn: [Math.PI, 0, 0], glow: 1.15 }),
  part(cone(0.4, 0.45, 3), glassDeep, { at: [0, 1.15, 0] }),
  part(cone(0.36, 0.7, 4), frost, { at: [0, 2.95, 0], glow: 1.3 }),
  part(cone(0.36, 0.28, 4), frost, { at: [0, 2.46, 0], turn: [Math.PI, 0, 0] }),
  orb(0.14, gold, [0, 2.7, 0.3], [1, 1, 1], 3),
  orb(0.2, violet, [0, 1.85, 0.42], [1, 1.3, 0.7], 2.4),
  ...bothSides((side) => [
    spike(mirror(side, [0.35, 2.25, 0]), mirror(side, [1.0, 2.75, -0.1]), 0.2, violet, 1.3),
    limb(mirror(side, [0.55, 2.1, 0]), mirror(side, [0.9, 1.45, 0.2]), 0.12, 0.1, glass),
    spike(mirror(side, [0.9, 1.45, 0.2]), mirror(side, [1.0, 0.45, 0.75]), 0.17, frost, 1.2),
    limb(mirror(side, [0.18, 1.15, 0]), mirror(side, [0.35, 0.55, 0.05]), 0.16, 0.12, glassDeep),
    spike(mirror(side, [0.35, 0.6, 0.05]), mirror(side, [0.4, 0, 0.15]), 0.15, glass),
  ]),
]

const shardRam = () => [
  rock(0.68, glassDeep, [0, 1.05, -0.2], [1, 0.95, 1.4]),
  rock(0.45, glass, [0, 1.15, 0.8], [1, 1, 1], 1.1),
  block([0.42, 0.5, 0.5], frost, [0, 0.95, 1.25], [0.4, 0, 0]),
  ...eyes(gold, 0.22, 1.28, 1.42, 0.13, 3.2),
  ...[[-0.3, -0.7], [0.25, -0.35], [-0.1, 0.05], [0.3, 0.3], [0, -0.55]].map(([x, z], index) => spike([x, 1.45, z], [x * 2, 2.1 + (index % 2) * 0.4, z - 0.5], 0.2, index % 2 ? violet : glass, 1.4)),
  ...bothSides((side) => [
    part(arc(0.42, 0.14, Math.PI * 1.35, 7), gold, { at: mirror(side, [0.5, 1.45, 0.8]), turn: [0, Math.PI / 2, -0.4], glow: 1.3 }),
    spike(mirror(side, [0.55, 1.15, 1.1]), mirror(side, [0.85, 1.2, 1.75]), 0.11, gold, 1.3),
    limb(mirror(side, [0.45, 0.8, 0.45]), mirror(side, [0.5, 0, 0.6]), 0.19, 0.11, frost),
    limb(mirror(side, [0.45, 0.8, -0.75]), mirror(side, [0.5, 0, -0.9]), 0.2, 0.11, frost),
  ]),
]

const lightSplitter = () => [
  part(cone(0.55, 0.9, 3), frost, { at: [0, 2.45, 0], glow: 1.15 }),
  part(cone(0.55, 0.9, 3), glass, { at: [0, 1.55, 0], turn: [Math.PI, 0, 0], glow: 1.2 }),
  orb(0.2, '#ffffff', [0, 2.0, 0.3], [1, 1, 1], 3),
  part(arc(0.95, 0.07, Math.PI * 2, 12), violet, { at: [0, 2.0, 0], glow: 1.6 }),
  ...['#ff8ac8', '#ffe26a', '#7affc0', '#7ab8ff', '#b08cff'].map((hue, index) => limb([0, 2.0, 0.45], [(index - 2) * 0.55, 2.0 + (2 - Math.abs(index - 2)) * 0.18, 1.35], 0.03, 0.09, hue, 2.2)),
  ...ringOf(6, (angle) => spike([Math.sin(angle) * 0.95, 2 + Math.cos(angle) * 0.95, 0], [Math.sin(angle) * 1.35, 2 + Math.cos(angle) * 1.35, 0], 0.1, glass, 1.3)),
  spike([0, 1.0, 0], [0, 0.05, 0], 0.22, glassDeep),
  ...bothSides((side) => [spike(mirror(side, [0.35, 1.05, -0.1]), mirror(side, [0.8, 0.1, -0.35]), 0.13, violet, 1.2)]),
]

const geodeHulk = () => [
  rock(1.3, stone, [0, 2.0, -0.15], [1.1, 1, 1]),
  orb(0.85, violet, [0, 2.0, 0.75], [1, 1.1, 0.55], 1.9),
  ...ringOf(8, (angle) => spike([Math.sin(angle) * 0.85, 2 + Math.cos(angle) * 0.9, 0.95], [Math.sin(angle) * 0.35, 2 + Math.cos(angle) * 0.4, 1.45], 0.17, ringIsPale(angle) ? frost : violet, 1.6)),
  rock(0.45, stone, [0, 3.3, 0.55], [1.1, 0.8, 1]),
  ...eyes(mint, 0.18, 3.35, 0.98, 0.15, 3.4),
  ...[[-0.6, -0.6], [0.1, -0.9], [0.7, -0.4], [0.2, -0.1]].map(([x, z], index) => spike([x, 2.8, z], [x * 1.9, 4 + (index % 2) * 0.6, z - 0.5], 0.3, index % 2 ? glass : violet, 1.5)),
  ...bothSides((side) => [
    limb(mirror(side, [1.2, 2.5, 0]), mirror(side, [2.0, 1.55, 0.3]), 0.4, 0.34, stone),
    rock(0.65, stone, mirror(side, [2.05, 0.95, 0.6])),
    spike(mirror(side, [2.0, 1.2, 0.9]), mirror(side, [2.1, 0.5, 2.0]), 0.3, glass, 1.3),
    limb(mirror(side, [0.6, 1.1, 0]), mirror(side, [0.85, 0.15, 0]), 0.45, 0.5, stone),
  ]),
  sheet([[0, 1.0, 0.9], [-0.6, 1.2, 0.8], [0, 0.3, 0.9], [0.6, 1.2, 0.8]], violet, 1.3),
]

const ringIsPale = (angle: number) => Math.round((angle / Math.PI) * 4) % 2 === 0

export const glassCanyon = {
  swarmling: { build: glassMite, gait: { style: 'scuttle', height: 0.18 } },
  footman: { build: prismMan, gait: { style: 'hop', height: 0.45 } },
  charger: { build: shardRam, gait: { style: 'gallop', height: 0.55 }, scale: 0.95 },
  shooter: { build: lightSplitter, gait: { style: 'hover', height: 0.25 } },
  crusher: { build: geodeHulk, gait: { style: 'stomp', height: 0.4 } },
} satisfies Partial<Record<EnemyRole, Creature>>
