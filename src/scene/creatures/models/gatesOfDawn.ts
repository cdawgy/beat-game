import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const royal = '#2a48b8'
const deepBlue = '#1c2a70'
const indigo = '#3a2a7a'
const plum = '#6a2a88'
const teal = '#0f8a90'
const gilt = '#e8a818'
const halo = '#ffe27a'
const white = '#f4f0ff'
const face = '#f2b48c'
const ink = '#14102c'
const flame = '#ff8a18'
const flameCore = '#ffc840'

const cherub = () => [
  orb(0.34, face, [0, 0.7, 0.02]),
  orb(0.3, gilt, [0, 0.88, -0.12]),
  ...eyes(ink, 0.12, 0.72, 0.32, 0.11, 1),
  part(arc(0.24, 0.055, Math.PI * 2, 7), halo, { at: [0, 1.28, -0.05], turn: [Math.PI / 2, 0, 0], glow: 1.9 }),
  ...bothSides((side) => [sheet([mirror(side, [0.22, 0.68, -0.1]), mirror(side, [0.85, 1.15, -0.25]), mirror(side, [0.95, 0.75, -0.25]), mirror(side, [0.65, 0.45, -0.2])], royal, 1.1)]),
]

const gildedGuard = () => [
  ...bothSides((side) => [
    block([0.28, 0.65, 0.34], deepBlue, mirror(side, [0.22, 0.33, 0])),
    block([0.32, 0.18, 0.44], gilt, mirror(side, [0.22, 0.09, 0.05])),
    rock(0.3, gilt, mirror(side, [0.56, 1.55, 0])),
  ]),
  part(tube(0.48, 0.36, 0.95, 7), royal, { at: [0, 1.18, 0] }),
  band(0.4, 0.07, gilt, [0, 0.82, 0]),
  orb(0.3, ink, [0, 1.93, 0.03]),
  part(cone(0.36, 0.5, 7), gilt, { at: [0, 2.23, 0.02] }),
  ...eyes(white, 0.11, 1.92, 0.3, 0.1, 2.6),
  sheet([[0, 2.38, 0.15], [0, 3, -0.05], [0, 2.85, -0.6], [0, 2.15, -0.75], [0, 2.3, -0.25]], plum, 1.1),
  sheet([[0, 1.65, -0.35], [-0.62, 1.5, -0.45], [-0.75, 0.35, -0.75], [0, 0.5, -0.65], [0.75, 0.35, -0.75], [0.62, 1.5, -0.45]], deepBlue),
  limb([0.82, 0.1, 0.45], [0.82, 2.75, 0.45], 0.06, 0.06, indigo),
  spike([0.82, 2.7, 0.45], [0.82, 3.3, 0.45], 0.17, white, 1.3),
  limb([0.6, 1.5, 0], [0.82, 1.2, 0.45], 0.13, 0.11, royal),
  part(tube(0.56, 0.56, 0.14, 6), gilt, { at: [-0.7, 1.15, 0.45], turn: [Math.PI / 2, 0, -0.25] }),
  part(tube(0.4, 0.4, 0.18, 6), royal, { at: [-0.7, 1.15, 0.47], turn: [Math.PI / 2, 0, -0.25] }),
  orb(0.13, halo, [-0.73, 1.15, 0.58], [1, 1, 1], 1.8),
]

const lionWing = (side: number) => [
  sheet([mirror(side, [0.45, 1.8, 0.15]), mirror(side, [1.25, 2.75, 0.2]), mirror(side, [2.45, 2.85, -0.45]), mirror(side, [1.85, 2.4, -0.65]), mirror(side, [2, 2, -1.05]), mirror(side, [1.3, 2, -0.9]), mirror(side, [1.3, 1.65, -1.3]), mirror(side, [0.45, 1.6, -0.6])], teal, 1.1),
  limb(mirror(side, [0.45, 1.85, 0.15]), mirror(side, [1.25, 2.8, 0.2]), 0.13, 0.1, white),
  limb(mirror(side, [1.25, 2.8, 0.2]), mirror(side, [2.45, 2.88, -0.45]), 0.1, 0.03, white),
]

const wingedLion = () => [
  orb(0.6, indigo, [0, 1.15, -0.4], [0.9, 0.9, 1.5]),
  orb(0.68, indigo, [0, 1.35, 0.3]),
  rock(0.78, plum, [0, 1.8, 0.8], [1.05, 1.05, 0.7]),
  ...ringOf(7, (angle) => spike([Math.sin(angle) * 0.55, 1.8 + Math.cos(angle) * 0.55, 0.75], [Math.sin(angle) * 1.15, 1.8 + Math.cos(angle) * 1.15, 0.55], 0.25, plum, 1.15)),
  orb(0.42, gilt, [0, 1.8, 1.25], [1, 0.95, 0.9]),
  block([0.34, 0.24, 0.3], white, [0, 1.62, 1.6]),
  orb(0.09, ink, [0, 1.74, 1.77]),
  ...eyes(white, 0.18, 1.92, 1.62, 0.14, 2.8),
  limb([0, 1.3, -1.2], [0, 1.9, -1.9], 0.1, 0.07, indigo),
  rock(0.24, plum, [0, 2, -2]),
  ...bothSides((side) => [
    ...lionWing(side),
    spike(mirror(side, [0.25, 2.1, 1.1]), mirror(side, [0.45, 2.45, 1]), 0.14, gilt),
    limb(mirror(side, [0.48, 1.2, 0.45]), mirror(side, [0.6, 0.15, 0.85]), 0.24, 0.16, indigo),
    limb(mirror(side, [0.42, 1.05, -0.9]), mirror(side, [0.55, 0.15, -1.05]), 0.23, 0.14, indigo),
    block([0.34, 0.18, 0.44], gilt, mirror(side, [0.6, 0.1, 0.95])),
    block([0.3, 0.18, 0.4], gilt, mirror(side, [0.55, 0.1, -0.98])),
  ]),
]

const featherWing = (side: number, height: number, colour: string, edge: string) => [
  sheet([mirror(side, [0.3, height, -0.25]), mirror(side, [1.2, height + 0.85, -0.45]), mirror(side, [2.05, height + 0.55, -0.6]), mirror(side, [1.5, height + 0.25, -0.6]), mirror(side, [1.75, height - 0.25, -0.65]), mirror(side, [1.15, height - 0.25, -0.55]), mirror(side, [1.15, height - 0.8, -0.55]), mirror(side, [0.35, height - 0.45, -0.3])], colour, 1.1),
  limb(mirror(side, [0.3, height + 0.03, -0.22]), mirror(side, [1.2, height + 0.9, -0.42]), 0.09, 0.07, edge),
  limb(mirror(side, [1.2, height + 0.9, -0.42]), mirror(side, [2.05, height + 0.58, -0.58]), 0.07, 0.02, edge),
]

const harpArcher = () => [
  part(cone(0.6, 1.45, 7), indigo, { at: [0, 0.95, 0] }),
  band(0.54, 0.06, gilt, [0, 0.35, 0], 1.2),
  orb(0.34, royal, [0, 1.55, 0], [1.1, 0.9, 0.9]),
  orb(0.3, face, [0, 2.02, 0.06]),
  orb(0.33, plum, [0, 2.14, -0.06]),
  ...eyes(ink, 0.11, 2.02, 0.34, 0.1, 1),
  part(arc(0.3, 0.05, Math.PI * 2, 8), halo, { at: [0, 2.58, -0.05], turn: [Math.PI / 2, 0, 0], glow: 1.9 }),
  ...bothSides((side) => featherWing(side, 1.7, royal, white)),
  limb([-0.38, 1.65, 0], [-0.7, 1.55, 0.6], 0.12, 0.1, royal),
  limb([0.38, 1.65, 0], [0.05, 1.5, 0.45], 0.12, 0.1, royal),
  part(arc(0.85, 0.11, Math.PI, 9), gilt, { at: [-0.45, 1.45, 0.72], turn: [0, 0, Math.PI / 2], glow: 1.25 }),
  limb([-0.45, 0.6, 0.72], [-0.45, 2.3, 0.72], 0.08, 0.08, gilt, 1.25),
  ...[-0.75, -0.95, -1.13].map((x) => limb([x, 0.9, 0.72], [x, 2, 0.72], 0.022, 0.022, white, 2, 3)),
  limb([0.05, 1.45, -0.1], [-0.62, 1.45, 1.35], 0.035, 0.035, ink, 1, 3),
  spike([-0.55, 1.45, 1.2], [-0.8, 1.45, 1.75], 0.12, white, 1.6),
]

const trumpetAngel = () => [
  part(cone(1.25, 2.9, 8), royal, { at: [0, 1.75, 0] }),
  band(1.12, 0.13, gilt, [0, 0.7, 0], 1.2),
  band(0.62, 0.11, gilt, [0, 2.3, 0]),
  orb(0.75, deepBlue, [0, 3.1, 0], [1.2, 0.95, 0.95]),
  orb(0.55, face, [0, 4.1, 0.15]),
  orb(0.6, plum, [0, 4.3, -0.1]),
  ...eyes(ink, 0.2, 4.1, 0.66, 0.17, 1),
  part(arc(0.6, 0.1, Math.PI * 2, 10), halo, { at: [0, 5.15, -0.1], turn: [Math.PI / 2, 0, 0], glow: 1.9 }),
  ...bothSides((side) => [
    ...featherWing(side, 3.4, indigo, white).map((geometry) => geometry.translate(0, -3.4, 0.35).scale(1.55, 1.55, 1.2).translate(0, 3.4, -0.35)),
    ...featherWing(side, 2.5, teal, gilt),
    orb(0.38, gilt, mirror(side, [0.9, 3.35, 0])),
  ]),
  limb([-0.9, 3.3, 0], [-0.25, 3.25, 1.3], 0.24, 0.2, royal),
  limb([0.9, 3.3, 0], [0.3, 3.15, 2], 0.24, 0.2, royal),
  limb([0, 3.85, 0.75], [0, 2.85, 3.15], 0.12, 0.17, gilt, 1.25, 7),
  limb([0, 2.85, 3.15], [0, 2.45, 4.05], 0.17, 0.75, gilt, 1.25, 9),
  part(arc(0.75, 0.09, Math.PI * 2, 10), halo, { at: [0, 2.45, 4.05], turn: [0.42, 0, 0], glow: 1.5 }),
  sheet([[0.02, 3.4, 1.8], [0.02, 3.2, 2.4], [0.02, 2.2, 2.5], [0.02, 2.55, 2.1], [0.02, 2.25, 1.7]], plum),
  ...bothSides((side) => [rock(0.5, ink, mirror(side, [0.45, 0.25, 0.35]), [1, 0.6, 1.3])]),
]

const vane = (side: number) => [
  sheet([[0, 1, 0], [side * 0.08, 1.05, 1.15], [side * 0.55, 1.14, 0.65], [side * 0.72, 1.18, 0.05], [side * 0.3, 1.05, -0.15], [side * 0.68, 1.16, -0.45], [side * 0.4, 1.08, -0.9], [0, 1, -0.7]], indigo, 1.1),
  ...[0.55, 0.05, -0.55].map((z, index) => limb([0, 1.06, z - 0.15], [side * (0.55 + (index % 2) * 0.15), 1.21, z], 0.05, 0.02, plum, 1.2, 3)),
  spike([side * 0.55, 1.14, 0.65], [side * 0.9, 1.3, 0.05], 0.13, flame, 1.5),
  spike([side * 0.68, 1.16, -0.45], [side * 0.8, 1.3, -1.1], 0.12, flame, 1.5),
]

const burningFeather = () => [
  ...bothSides(vane),
  limb([0, 1.06, -1.35], [0, 1.1, 1.25], 0.07, 0.035, white, 1.2, 4),
  spike([0, 1.1, 1.2], [0, 1.12, 1.75], 0.12, flameCore, 2),
  ...eyes(flameCore, 0.19, 1.18, 0.45, 0.16, 3.2),
  spike([0, 1.06, -0.75], [0, 1.2, -2.1], 0.27, flame, 1.5),
  spike([0, 1.1, -0.8], [0, 1.35, -1.65], 0.15, flameCore, 2),
]

export const gatesOfDawn = {
  swarmling: { build: cherub, gait: { style: 'hover', height: 0.2, elevation: 0.3 } },
  footman: { build: gildedGuard, gait: { style: 'stomp', height: 0.35 } },
  charger: { build: wingedLion, gait: { style: 'gallop', height: 0.6 }, wings: { root: 0.6, floor: 1.55, strength: 0.6 } },
  shooter: { build: harpArcher, gait: { style: 'hover', height: 0.25, elevation: 0.6 }, wings: { root: 1.2, floor: 1, strength: 0.5 } },
  crusher: { build: trumpetAngel, gait: { style: 'lumber', height: 0.25 } },
  drifter: { build: burningFeather, gait: { style: 'flutter', height: 0.45, elevation: 1.5 }, wings: { root: 0.1, floor: 0.6, strength: 0.7 } },
} satisfies Partial<Record<EnemyRole, Creature>>
