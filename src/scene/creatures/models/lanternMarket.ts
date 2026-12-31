import type { EnemyRole } from '../../../world/state'
import type { Creature } from '../creature'
import { arc, bothSides, cone, part, tube } from '../parts'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'

const flame = '#ffb347'
const pale = '#fff0b8'
const mint = '#5fe0b0'
const goblin = '#9ed65a'
const cream = '#f3e2bc'
const orange = '#e8822a'
const violet = '#9a6ad0'
const brown = '#8a5a3c'
const dark = '#2a2038'

const willOWick = () => [
  orb(0.34, flame, [0, 0.95, 0.05], [1, 1.1, 1], 2.2),
  orb(0.2, pale, [0, 0.95, 0.25], [1, 1, 1], 2.6),
  spike([0, 1.05, -0.1], [0, 1.6, -0.85], 0.22, flame, 2),
  spike([0.18, 0.95, -0.1], [0.52, 1.2, -0.55], 0.1, mint, 2),
  spike([-0.18, 0.95, -0.1], [-0.52, 1.2, -0.55], 0.1, mint, 2),
  spike([0, 0.7, -0.1], [0, 0.2, -0.45], 0.14, mint, 1.6),
  band(0.36, 0.035, dark, [0, 1.2, 0.05]),
  ...eyes(dark, 0.13, 1.05, 0.42, 0.1, 1),
]

const stallGoblin = () => [
  ...bothSides((side) => [
    block([0.24, 0.5, 0.28], brown, mirror(side, [0.2, 0.25, 0])),
    block([0.3, 0.14, 0.44], dark, mirror(side, [0.2, 0.07, 0.08])),
    spike(mirror(side, [0.3, 1.55, 0]), mirror(side, [1.15, 1.82, -0.2]), 0.18, goblin, 1.15),
    limb(mirror(side, [0.38, 1.1, 0]), mirror(side, [0.66, 0.85, 0.42]), 0.11, 0.09, goblin),
  ]),
  part(tube(0.3, 0.48, 0.75, 6), orange, { at: [0, 0.85, 0] }),
  block([0.46, 0.55, 0.08], cream, [0, 0.78, 0.42], [-0.22, 0, 0]),
  orb(0.38, goblin, [0, 1.52, 0.05], [1, 0.95, 1], 1.1),
  spike([0, 1.45, 0.38], [0, 1.35, 0.72], 0.09, goblin, 1.1),
  ...eyes(pale, 0.15, 1.6, 0.39, 0.1),
  part(tube(0.3, 0.34, 0.14, 7), cream, { at: [0, 1.86, 0] }),
  part(cone(0.24, 0.4, 7), violet, { at: [0, 2.12, 0] }),
  part(tube(0.34, 0.34, 0.07, 8), brown, { at: [0, 0.98, 0.72] }),
  ...[-0.14, 0.14].map((x) => orb(0.11, flame, [x, 1.1, 0.72], [1, 1, 1], 1.8)),
]

const tumblingDrum = () => [
  part(tube(0.72, 0.72, 2, 9), orange, { at: [0, 0.85, -0.1], turn: [Math.PI / 2, 0, 0] }),
  part(tube(0.8, 0.8, 0.7, 9), violet, { at: [0, 0.85, -0.1], turn: [Math.PI / 2, 0, 0] }),
  ...[-1.1, 0.9].map((z) => part(arc(0.74, 0.11, Math.PI * 2, 9), cream, { at: [0, 0.85, z], glow: 1.1 })),
  part(tube(0.62, 0.62, 0.06, 9), cream, { at: [0, 0.85, 0.93], turn: [Math.PI / 2, 0, 0], glow: 1.3 }),
  ...eyes(dark, 0.24, 1.0, 0.98, 0.18, 1),
  block([0.46, 0.1, 0.06], dark, [0, 0.62, 0.98]),
  ...[-0.7, -0.1, 0.5].map((z, index) => block([0.14, 0.1, 0.5], flame, [0, 1.6, z], [0, index % 2 ? 0.6 : -0.6, 0], 2)),
  spike([0, 1.45, -1], [0, 2.05, -1.55], 0.16, mint, 1.6),
  ...bothSides((side) => [
    limb(mirror(side, [0.62, 0.7, 0.55]), mirror(side, [0.95, 0.1, 0.85]), 0.14, 0.12, goblin),
    limb(mirror(side, [0.62, 0.7, -0.75]), mirror(side, [0.95, 0.1, -0.95]), 0.14, 0.12, goblin),
    limb(mirror(side, [0.7, 1.1, 0.6]), mirror(side, [1.15, 1.7, 1.15]), 0.07, 0.07, brown),
    orb(0.17, cream, mirror(side, [1.15, 1.7, 1.15])),
  ]),
]

const firecrackerImp = () => [
  ...bothSides((side) => [
    sheet([mirror(side, [0.25, 1.35, -0.1]), mirror(side, [1.0, 2.0, -0.25]), mirror(side, [1.75, 1.75, -0.45]), mirror(side, [1.3, 1.45, -0.4]), mirror(side, [1.45, 1.05, -0.55]), mirror(side, [0.8, 1.2, -0.35])], violet, 1.35),
    spike(mirror(side, [0.16, 1.85, 0.1]), mirror(side, [0.45, 2.35, -0.05]), 0.09, cream),
    limb(mirror(side, [0.15, 0.85, 0]), mirror(side, [0.25, 0.35, 0.25]), 0.08, 0.05, orange),
    limb(mirror(side, [0.22, 1.25, 0.1]), mirror(side, [0.42, 1.2, 0.55]), 0.07, 0.06, orange),
  ]),
  orb(0.3, orange, [0, 1.15, 0], [1, 1.25, 0.9]),
  orb(0.3, orange, [0, 1.7, 0.08]),
  ...eyes(pale, 0.12, 1.75, 0.35, 0.1),
  part(tube(0.17, 0.17, 1.15, 7), mint, { at: [0, 1.22, 0.62], turn: [Math.PI / 2, 0, 0], glow: 1.1 }),
  part(cone(0.24, 0.34, 7), cream, { at: [0, 1.22, 1.36], turn: [Math.PI / 2, 0, 0] }),
  ...ringOf(4, (angle) => spike([0, 1.22, 0.05], [Math.cos(angle + 0.7) * 0.34, 1.22 + Math.sin(angle + 0.7) * 0.34, -0.4], 0.07, flame, 2.6)),
  spike([0, 0.95, -0.2], [0, 0.6, -0.9], 0.07, flame, 1.4),
]

const potBelliedJuggler = () => [
  ...bothSides((side) => [
    part(tube(0.42, 0.55, 0.95, 7), violet, { at: mirror(side, [0.72, 0.48, -0.1]) }),
    rock(0.45, dark, mirror(side, [0.76, 0.2, 0.25]), [1, 0.6, 1.4]),
    spike(mirror(side, [0.8, 0.25, 0.75]), mirror(side, [0.95, 0.75, 1.15]), 0.18, mint, 1.3),
    limb(mirror(side, [1.35, 2.75, 0]), mirror(side, [2.25, 2.3, 0.55]), 0.34, 0.28, orange),
    limb(mirror(side, [2.25, 2.3, 0.55]), mirror(side, [2.0, 2.6, 1.4]), 0.28, 0.24, goblin),
    rock(0.34, goblin, mirror(side, [1.98, 2.65, 1.5])),
    spike(mirror(side, [0.25, 4.15, 0.45]), mirror(side, [1.45, 4.5, 0.2]), 0.3, side > 0 ? mint : violet, 1.3),
    orb(0.16, flame, mirror(side, [1.5, 4.45, 0.2]), [1, 1, 1], 2.4),
  ]),
  rock(1.55, cream, [0, 1.85, 0.15], [1.05, 0.95, 1.05]),
  rock(1.1, orange, [0, 2.75, -0.35], [1.35, 0.85, 1]),
  band(1.55, 0.14, violet, [0, 1.65, 0.15]),
  ...[1.35, 1.95, 2.45].map((y) => orb(0.15, mint, [0, y, 1.65 - (y - 1.85) ** 2 * 0.5], [1, 1, 1], 1.8)),
  orb(0.62, goblin, [0, 3.55, 0.5], [1, 0.95, 1], 1.1),
  ...eyes(pale, 0.25, 3.7, 1.07, 0.17),
  block([0.6, 0.12, 0.12], dark, [0, 3.35, 1.08]),
  spike([0, 3.9, 0.3], [0, 4.95, -0.35], 0.34, orange, 1.2),
  orb(0.19, flame, [0, 4.95, -0.35], [1, 1, 1], 2.4),
  orb(0.38, flame, [-1.55, 4.05, 1.3], [1, 1, 1], 1.9),
  orb(0.38, mint, [0, 4.75, 1.4], [1, 1, 1], 1.9),
  orb(0.38, '#d89aff', [1.55, 4.05, 1.3], [1, 1, 1], 1.9),
]

export const lanternMarket = {
  swarmling: { build: willOWick, gait: { style: 'hover', height: 0.2 }, scale: 1.2, burst: { colour: flame, glow: 1.8 } },
  footman: { build: stallGoblin, gait: { style: 'hop', height: 0.6 } },
  charger: { build: tumblingDrum, gait: { style: 'gallop', height: 0.45 } },
  shooter: { build: firecrackerImp, gait: { style: 'flutter', height: 0.3, elevation: 0.7 }, wings: { root: 0.4, floor: 0.9, strength: 1 } },
  crusher: { build: potBelliedJuggler, gait: { style: 'lumber', height: 0.35 } },
} satisfies Partial<Record<EnemyRole, Creature>>
