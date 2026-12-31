import { arc, bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const oak = '#c8884a'
const dark = '#6a4a40'
const iron = '#9aa4c0'
const orange = '#ff9a4a'
const blue = '#8fd0ff'
const fur = '#a89ab0'
const cloth = '#4a78a8'
const tan = '#e8c890'
const bottle = '#3a9a70'

const dockRat = () => [
  rock(0.36, fur, [0, 0.38, -0.1], [0.85, 0.8, 1.3]),
  rock(0.22, fur, [0, 0.46, 0.42], [0.9, 0.85, 1.1]),
  spike([0, 0.44, 0.55], [0, 0.36, 0.95], 0.13, tan),
  ...eyes('#ffe0a0', 0.11, 0.55, 0.6, 0.09, 3.2),
  limb([0, 0.35, -0.55], [0.25, 0.2, -1.05], 0.08, 0.05, tan),
  limb([0.25, 0.2, -1.05], [-0.05, 0.45, -1.45], 0.05, 0.02, tan),
  ...bothSides((side) => [
    part(tube(0.17, 0.17, 0.05, 6), tan, { at: mirror(side, [0.2, 0.72, 0.3]), turn: [Math.PI / 2, 0, side * 0.3], glow: 1.3 }),
    ...[-0.35, 0.2].map((z) => limb(mirror(side, [0.22, 0.3, z]), mirror(side, [0.4, 0.02, z + 0.1]), 0.08, 0.05, dark)),
  ]),
]

const stevedore = () => [
  ...bothSides((side) => [
    block([0.3, 0.6, 0.34], dark, mirror(side, [0.24, 0.3, 0])),
    orb(0.3, cloth, mirror(side, [0.55, 1.38, 0])),
    limb(mirror(side, [0.6, 1.35, 0]), mirror(side, [0.78, 0.82, 0.32]), 0.16, 0.14, tan),
  ]),
  block([0.95, 0.85, 0.58], cloth, [0, 1.08, 0]),
  block([0.14, 0.86, 0.06], orange, [-0.24, 1.1, 0.31], [0, 0, 0], 1.5),
  block([0.14, 0.86, 0.06], orange, [0.24, 1.1, 0.31], [0, 0, 0], 1.5),
  orb(0.32, tan, [0, 1.75, 0.1]),
  ...eyes(blue, 0.12, 1.77, 0.4, 0.1, 3),
  part(tube(0.34, 0.36, 0.18, 8), dark, { at: [0, 2.02, 0.06] }),
  block([0.42, 0.06, 0.26], dark, [0, 1.96, 0.38]),
  rock(0.46, '#c8b890', [-0.5, 1.95, -0.35], [1.25, 0.85, 0.95]),
  band(0.2, 0.06, dark, [-0.5, 2.3, -0.35]),
  part(arc(0.24, 0.06, Math.PI * 1.35, 9), iron, { at: [0.85, 0.55, 0.55], turn: [0, 0, Math.PI * 0.85], glow: 1.5 }),
  limb([0.78, 0.82, 0.35], [0.85, 0.72, 0.55], 0.06, 0.06, iron),
]

const rollingBarrel = () => [
  part(tube(0.66, 0.66, 0.75, 9), oak, { at: [0, 0.86, -0.05], turn: [Math.PI / 2, 0, 0] }),
  part(tube(0.66, 0.5, 0.55, 9), oak, { at: [0, 0.86, -0.7], turn: [-Math.PI / 2, 0, 0] }),
  part(tube(0.66, 0.52, 0.55, 9), oak, { at: [0, 0.86, 0.6], turn: [Math.PI / 2, 0, 0] }),
  ...[-0.62, -0.12, 0.45].map((z) => part(arc(0.67, 0.08, Math.PI * 2, 10), iron, { at: [0, 0.86, z], glow: 1.2 })),
  part(tube(0.5, 0.5, 0.08, 9), dark, { at: [0, 0.86, 0.9], turn: [Math.PI / 2, 0, 0] }),
  ...eyes(orange, 0.2, 1.05, 0.96, 0.16, 3.2),
  ...[-0.24, -0.08, 0.08, 0.24].map((x) => spike([x, 0.75, 0.96], [x, 0.56, 1.04], 0.08, tan, 1.3)),
  limb([0, 0.72, 0.95], [0, 0.7, 1.35], 0.1, 0.1, iron),
  part(arc(0.14, 0.05, Math.PI * 2, 6), orange, { at: [0, 0.88, 1.38], turn: [Math.PI / 2, 0, 0], glow: 1.7 }),
  ...[-0.55, 0, 0.5].map((z) => spike([0, 1.45, z], [0, 1.95, z - 0.25], 0.14, iron, 1.3)),
  ...bothSides((side) => [-0.6, 0.45].map((z) => part(tube(0.3, 0.3, 0.2, 8), dark, { at: mirror(side, [0.68, 0.3, z]), turn: [0, 0, Math.PI / 2] }))),
]

const corkGunner = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.12, 0.85, 0]), mirror(side, [0.36, 0.08, 0.05]), 0.09, 0.06, dark),
    block([0.18, 0.12, 0.34], dark, mirror(side, [0.36, 0.07, 0.14])),
    limb(mirror(side, [0.26, 1.35, 0]), mirror(side, [0.32, 1.15, 0.55]), 0.09, 0.07, fur),
  ]),
  part(tube(0.2, 0.26, 0.65, 6), '#b06a48', { at: [0, 1.18, 0] }),
  orb(0.26, fur, [0, 1.75, 0]),
  ...eyes(blue, 0.11, 1.8, 0.23, 0.1, 3),
  part(tube(0.14, 0.3, 0.3, 7), orange, { at: [0, 2.04, 0], glow: 1.3 }),
  part(tube(0.26, 0.26, 0.85, 8), bottle, { at: [0, 1.2, 0.65], turn: [Math.PI / 2 - 0.15, 0, 0], glow: 1.2 }),
  part(tube(0.11, 0.26, 0.3, 8), bottle, { at: [0, 1.29, 1.2], turn: [Math.PI / 2 - 0.15, 0, 0], glow: 1.2 }),
  part(tube(0.11, 0.11, 0.42, 7), bottle, { at: [0, 1.35, 1.52], turn: [Math.PI / 2 - 0.15, 0, 0], glow: 1.2 }),
  orb(0.17, tan, [0, 1.42, 1.83], [1, 1, 1.2], 2.2),
  block([0.56, 0.3, 0.34], tan, [0, 1.22, 0.62], [-0.15, 0, 0], 1.2),
  part(tube(0.2, 0.2, 0.55, 7), oak, { at: [0, 1.3, -0.34] }),
  ...[1.14, 1.46].map((y) => part(arc(0.21, 0.04, Math.PI * 2, 8), iron, { at: [0, y, -0.34], turn: [Math.PI / 2, 0, 0] })),
]

const craneHulk = () => [
  ...bothSides((side) => [
    block([0.75, 0.55, 1.7], dark, mirror(side, [0.95, 0.3, 0])),
    ...[-0.55, 0, 0.55].map((z) => part(tube(0.3, 0.3, 0.82, 8), iron, { at: mirror(side, [0.95, 0.32, z]), turn: [0, 0, Math.PI / 2] })),
    limb(mirror(side, [1.25, 2.2, 0.2]), mirror(side, [1.85, 1.15, 0.85]), 0.3, 0.26, iron),
    rock(0.5, dark, mirror(side, [1.9, 1, 1])),
    ...[-0.2, 0.2].map((x) => spike(mirror(side, [1.9 + x, 0.95, 1.3]), mirror(side, [1.9 + x, 0.55, 1.9]), 0.16, iron, 1.3)),
  ]),
  block([1.9, 1.7, 1.5], '#c87848', [0, 1.8, 0]),
  block([2, 0.18, 1.6], dark, [0, 1.5, 0]),
  block([2, 0.18, 1.6], dark, [0, 2.3, 0]),
  block([1.1, 0.75, 0.6], cloth, [0, 3, 0.5]),
  block([0.85, 0.3, 0.1], '#fff0c0', [0, 3.05, 0.82], [0, 0, 0], 2.8),
  block([1.25, 0.16, 0.8], dark, [0, 3.45, 0.55]),
  orb(0.24, orange, [0, 1.9, 0.82], [1, 1, 0.5], 2.6),
  limb([-0.35, 2.6, -0.4], [0.5, 5, 0.2], 0.22, 0.18, orange, 1.2),
  limb([0.5, 5, 0.2], [1.6, 4.9, 2.3], 0.18, 0.12, orange, 1.2),
  limb([-0.35, 3.3, -0.55], [0.5, 5, 0.2], 0.06, 0.06, iron),
  limb([1.6, 4.9, 2.3], [1.6, 3.2, 2.3], 0.05, 0.05, iron),
  part(arc(0.34, 0.1, Math.PI * 1.45, 9), iron, { at: [1.6, 2.85, 2.3], turn: [0, 0, Math.PI * 0.8], glow: 1.4 }),
  part(tube(0.45, 0.45, 0.7, 8), oak, { at: [-0.3, 2.9, -0.75] }),
  ...[2.65, 3.1].map((y) => part(arc(0.46, 0.06, Math.PI * 2, 9), iron, { at: [-0.3, y, -0.75], turn: [Math.PI / 2, 0, 0] })),
  ...ringOf(4, (angle) => orb(0.1, blue, [0.5 + Math.sin(angle) * 0.22, 5 + Math.cos(angle) * 0.22, 0.2], [1, 1, 1], 2.6)),
]

export const barrelYards = {
  swarmling: { build: dockRat, gait: { style: 'scuttle', height: 0.2 } },
  footman: { build: stevedore, gait: { style: 'stomp', height: 0.4 } },
  charger: { build: rollingBarrel, gait: { style: 'gallop', height: 0.25 } },
  shooter: { build: corkGunner, gait: { style: 'hop', height: 0.3 } },
  crusher: { build: craneHulk, gait: { style: 'lumber', height: 0.25 } },
} satisfies Partial<Record<EnemyRole, Creature>>
