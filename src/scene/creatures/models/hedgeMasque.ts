import type { EnemyRole } from '../../../world/state'
import type { Creature } from '../creature'
import { arc, bothSides, cone, part, tube } from '../parts'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'

const lime = '#b8f070'
const leaf = '#5cb878'
const dark = '#20182c'
const porcelain = '#f2eefa'
const violet = '#c79bff'
const plum = '#8a5ab8'
const mint = '#9affc8'
const bark = '#a87858'
const tusk = '#f4ecd0'

const leafSprite = () => [
  ...[0, 2.094, -2.094].map((angle) =>
    sheet([[0, 0.75, 0], [Math.sin(angle - 0.5) * 0.5, 0.9, Math.cos(angle - 0.5) * 0.5], [Math.sin(angle) * 0.95, 0.82, Math.cos(angle) * 0.95], [Math.sin(angle + 0.5) * 0.5, 0.9, Math.cos(angle + 0.5) * 0.5]], lime, 1.2),
  ),
  orb(0.24, leaf, [0, 0.95, 0]),
  ...eyes(dark, 0.09, 1.02, 0.22, 0.08, 1),
  spike([0, 1.1, 0], [0.12, 1.55, -0.2], 0.08, mint, 1.8),
  ...bothSides((side) => [limb(mirror(side, [0.1, 0.8, 0]), mirror(side, [0.25, 0.25, 0.1]), 0.05, 0.03, bark)]),
]

const maskedGuest = () => [
  ...bothSides((side) => [block([0.18, 0.2, 0.34], dark, mirror(side, [0.18, 0.1, 0.1]))]),
  part(cone(0.56, 1.35, 6), plum, { at: [0, 0.82, -0.05] }),
  band(0.4, 0.06, mint, [0, 0.65, -0.05], 1.6),
  part(cone(0.42, 0.45, 6), violet, { at: [0, 1.35, -0.05], turn: [Math.PI, 0, 0] }),
  orb(0.42, porcelain, [0, 1.75, 0.08], [0.95, 1.15, 0.55], 1.1),
  ...bothSides((side) => [
    block([0.2, 0.1, 0.08], dark, mirror(side, [0.16, 1.82, 0.32]), [0, 0, side * 0.3]),
    spike(mirror(side, [0.22, 2.1, 0]), mirror(side, [0.62, 2.55, -0.2]), 0.12, side > 0 ? mint : violet, 1.4),
  ]),
  block([0.22, 0.06, 0.06], plum, [0, 1.5, 0.3]),
  limb([0.35, 1.2, 0], [0.72, 1.1, 0.35], 0.09, 0.07, plum),
  sheet([[0.72, 1.1, 0.35], [0.55, 1.6, 0.45], [0.85, 1.72, 0.48], [1.15, 1.55, 0.45], [1.15, 1.2, 0.38]], mint, 1.2),
]

const topiaryBoar = () => [
  rock(0.72, leaf, [0, 0.95, -0.35], [0.95, 0.95, 1.5]),
  rock(0.55, '#4a9868', [0, 1.3, 0.35], [1.05, 0.9, 1]),
  rock(0.46, leaf, [0, 0.95, 1.05], [0.95, 0.9, 1.05]),
  part(tube(0.22, 0.3, 0.45, 7), bark, { at: [0, 0.8, 1.55], turn: [Math.PI / 2, 0, 0] }),
  ...eyes(violet, 0.25, 1.15, 1.45, 0.14, 3),
  ...[-0.95, -0.5, -0.05, 0.4].map((z) => spike([0, 1.5, z], [0, 2.0, z - 0.3], 0.16, lime, 1.3)),
  spike([0, 1.05, -1.3], [0, 1.5, -1.75], 0.1, lime),
  ...bothSides((side) => [
    spike(mirror(side, [0.22, 0.65, 1.55]), mirror(side, [0.55, 1.05, 1.95]), 0.1, tusk, 1.2),
    spike(mirror(side, [0.3, 1.3, 0.95]), mirror(side, [0.7, 1.65, 0.8]), 0.14, lime),
    ...[0.45, -0.95].map((z) => limb(mirror(side, [0.45, 0.75, z]), mirror(side, [0.55, 0.05, z + 0.12]), 0.19, 0.11, bark)),
    orb(0.11, porcelain, mirror(side, [0.62, 1.25, -0.4]), [1, 1, 1], 1.4),
  ]),
]

const dartPoet = () => [
  ...bothSides((side) => [limb(mirror(side, [0.1, 0.85, 0]), mirror(side, [0.2, 0.05, 0.05]), 0.08, 0.05, dark), block([0.14, 0.08, 0.28], violet, mirror(side, [0.2, 0.04, 0.12]))]),
  part(tube(0.2, 0.3, 0.8, 6), violet, { at: [0, 1.2, 0] }),
  sheet([[0, 1.55, -0.2], [-0.45, 0.6, -0.55], [0, 0.75, -0.65], [0.45, 0.6, -0.55]], plum, 1.1),
  orb(0.22, porcelain, [0, 1.78, 0.02]),
  ...eyes(dark, 0.08, 1.8, 0.23, 0.06, 1),
  part(tube(0.62, 0.62, 0.06, 9), plum, { at: [0, 1.95, 0], turn: [-0.12, 0, 0] }),
  part(cone(0.24, 0.35, 7), violet, { at: [0, 2.15, -0.03] }),
  sheet([[0.1, 2.1, -0.1], [0.55, 2.6, -0.5], [0.75, 2.55, -0.9], [0.4, 2.2, -0.6]], mint, 1.6),
  limb([-0.22, 1.45, 0], [-0.55, 1.6, 0.35], 0.07, 0.05, violet),
  limb([-0.6, 1.75, -0.35], [-0.5, 1.5, 1.2], 0.045, 0.045, tusk, 1.3),
  spike([-0.5, 1.5, 1.15], [-0.47, 1.45, 1.6], 0.11, mint, 2.2),
  limb([0.22, 1.45, 0], [0.55, 1.15, 0.3], 0.07, 0.05, violet),
  block([0.36, 0.45, 0.06], tusk, [0.6, 1.2, 0.38], [-0.3, -0.3, 0], 1.2),
]

const hedgeGiant = () => [
  ...bothSides((side) => [
    part(tube(0.35, 0.6, 1.5, 6), bark, { at: mirror(side, [0.75, 0.75, 0]) }),
    rock(0.45, '#6a4a38', mirror(side, [0.85, 0.2, 0.35]), [1.1, 0.5, 1.5]),
    block([1.55, 1.55, 1.55], '#3f9060', mirror(side, [1.55, 3.45, -0.1]), [0, side * 0.2, side * 0.12]),
    block([1.1, 0.25, 1.1], lime, mirror(side, [1.65, 4.3, -0.1]), [0, side * 0.2, side * 0.12]),
    limb(mirror(side, [1.8, 2.9, 0.1]), mirror(side, [2.4, 1.8, 0.7]), 0.4, 0.3, bark),
    limb(mirror(side, [2.4, 1.8, 0.7]), mirror(side, [2.45, 0.95, 1.35]), 0.3, 0.24, bark),
    ...[-0.3, 0, 0.3].map((x) => spike(mirror(side, [2.45 + x * 0.5, 0.95, 1.35]), mirror(side, [2.45 + x, 0.35, 1.8]), 0.14, bark)),
    spike(mirror(side, [0.3, 4.6, 0.3]), mirror(side, [1.0, 5.7, 0.0]), 0.2, bark),
    orb(0.17, violet, mirror(side, [1.55, 4.0, 0.75]), [1, 1, 1], 2.4),
  ]),
  block([1.9, 2.1, 1.45], leaf, [0, 2.45, 0], [0, 0, 0]),
  block([1.45, 0.8, 1.2], '#4a9868', [0, 3.6, -0.1]),
  block([1.15, 1.05, 1.0], '#3f9060', [0, 4.35, 0.45]),
  orb(0.52, porcelain, [0, 4.25, 1.05], [0.95, 1.2, 0.45], 1.1),
  ...bothSides((side) => [block([0.26, 0.12, 0.1], dark, mirror(side, [0.2, 4.4, 1.32]), [0, 0, side * 0.35])]),
  block([0.3, 0.08, 0.08], violet, [0, 3.95, 1.28], [0, 0, 0], 2),
  ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.4, 4.9, 0.4 + Math.cos(angle) * 0.4], [Math.sin(angle) * 0.9, 5.5, 0.4 + Math.cos(angle) * 0.9], 0.14, lime, 1.3)),
  ...[[-0.5, 2.9], [0.45, 2.2], [-0.2, 1.7]].map(([x, y]) => orb(0.14, mint, [x, y, 0.78], [1, 1, 1], 1.8)),
  part(arc(0.85, 0.1, Math.PI * 2, 9), bark, { at: [0, 1.6, 0], turn: [Math.PI / 2, 0, 0] }),
]

export const hedgeMasque = {
  swarmling: { build: leafSprite, gait: { style: 'flutter', height: 0.25 }, burst: { colour: lime, glow: 1.6 } },
  footman: { build: maskedGuest, gait: { style: 'hop', height: 0.55 } },
  charger: { build: topiaryBoar, gait: { style: 'gallop', height: 0.4 } },
  shooter: { build: dartPoet, gait: { style: 'hop', height: 0.35, elevation: 0.3 } },
  crusher: { build: hedgeGiant, gait: { style: 'lumber', height: 0.3 }, scale: 0.85 },
} satisfies Partial<Record<EnemyRole, Creature>>
