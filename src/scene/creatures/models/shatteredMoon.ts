import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const violet = '#6a2fd0'
const deepViolet = '#3d1c80'
const night = '#1e1648'
const plum = '#8a3ab0'
const teal = '#12b8a0'
const deepTeal = '#0c6a70'
const starGold = '#ffc22a'
const brass = '#b8801c'
const lilac = '#b89ae8'
const hollow = '#0c0820'

const moonMote = () => [
  rock(0.34, violet, [0, 0.6, 0], [1, 1.1, 1]),
  ...eyes('#8afff0', 0.12, 0.66, 0.31, 0.13, 2.8),
  spike([0, 0.88, 0], [0, 1.34, -0.1], 0.17, deepViolet),
  spike([0, 0.32, 0], [0, 0.02, -0.05], 0.15, deepViolet),
  ...bothSides((side) => [spike(mirror(side, [0.3, 0.6, 0]), mirror(side, [0.75, 0.75, -0.1]), 0.12, teal, 1.2)]),
]

const hollowAstronomer = () => [
  part(cone(0.7, 1.6, 7), deepViolet, { at: [0, 0.8, 0] }),
  band(0.63, 0.07, starGold, [0, 0.18, 0], 1.2),
  orb(0.34, hollow, [0, 1.78, 0.04]),
  ...eyes('#8afff0', 0.12, 1.8, 0.35, 0.11, 3),
  part(tube(0.62, 0.62, 0.08, 10), night, { at: [0, 2.05, 0] }),
  part(cone(0.42, 1.15, 7), night, { at: [0, 2.62, -0.12], turn: [-0.2, 0, 0] }),
  band(0.38, 0.06, starGold, [0, 2.17, -0.02], 1.3),
  ...[[0.12, 2.55, 0.16], [-0.14, 2.82, 0.04]].map((at) => rock(0.09, starGold, at as [number, number, number], [1, 1, 1], 2)),
  spike([0, 1.55, 0.3], [0, 0.95, 0.55], 0.2, lilac),
  ...bothSides((side) => [limb(mirror(side, [0.3, 1.45, 0]), mirror(side, [0.65, 1.15, 0.4]), 0.14, 0.18, violet)]),
  limb([0.75, 0.6, 0.45], [0.82, 1.75, 0.5], 0.05, 0.05, brass, 1, 4),
  part(arc(0.34, 0.045, Math.PI * 2, 9), brass, { at: [0.84, 2.05, 0.5], glow: 1.3 }),
  part(arc(0.34, 0.045, Math.PI * 2, 9), brass, { at: [0.84, 2.05, 0.5], turn: [Math.PI / 2, 0, 0.4], glow: 1.3 }),
  orb(0.13, teal, [0.84, 2.05, 0.5], [1, 1, 1], 2.4),
]

const cometHound = () => [
  orb(0.58, violet, [0, 1.05, -0.35], [0.85, 0.85, 1.5]),
  orb(0.66, deepViolet, [0, 1.25, 0.35], [1, 1, 0.95]),
  orb(0.42, violet, [0, 1.62, 1.05], [1, 0.95, 1.05]),
  block([0.36, 0.28, 0.6], night, [0, 1.52, 1.55]),
  orb(0.12, '#8afff0', [0, 1.6, 1.88], [1, 1, 1], 2.4),
  ...eyes(starGold, 0.21, 1.76, 1.4, 0.17, 3.2),
  ...[-0.28, 0, 0.28].map((x, index) => spike([x, 1.6 + (index % 2) * 0.2, 0.2], [x * 3, 2.1 + (index % 2) * 0.35, -2.2 - (index % 2) * 0.6], 0.28, teal, 1.25)),
  spike([0, 1.2, -1], [0, 1.45, -3.1], 0.34, deepTeal, 1.15),
  ...ringOf(3, (angle, index) => rock(0.11, '#8afff0', [Math.sin(angle) * 0.5, 1.7 + index * 0.2, -2.1 - index * 0.35], [1, 1, 1], 2)),
  ...bothSides((side) => [
    spike(mirror(side, [0.25, 1.9, 1]), mirror(side, [0.55, 2.35, 0.55]), 0.17, night),
    limb(mirror(side, [0.45, 1.15, 0.5]), mirror(side, [0.55, 0.1, 0.95]), 0.22, 0.12, night),
    limb(mirror(side, [0.4, 1, -0.85]), mirror(side, [0.52, 0.1, -1.2]), 0.21, 0.11, night),
  ]),
]

const starGazer = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.3, 1.15, 0]), mirror(side, [0.8, 0.08, 0.35]), 0.1, 0.08, brass),
    spike(mirror(side, [0.8, 0.08, 0.35]), mirror(side, [0.95, 0, 0.8]), 0.09, night),
  ]),
  limb([0, 1.15, -0.2], [0, 0.08, -0.85], 0.1, 0.08, brass),
  rock(0.5, deepViolet, [0, 1.3, -0.05]),
  band(0.5, 0.07, starGold, [0, 1.3, -0.05], 1.2),
  limb([0, 1.75, -0.6], [0, 2.25, 0.85], 0.3, 0.46, violet, 1, 8),
  limb([0, 2.21, 0.73], [0, 2.32, 1.06], 0.55, 0.55, brass, 1.2, 8),
  orb(0.38, '#8afff0', [0, 2.33, 1.04], [1, 1, 0.55], 2.2),
  orb(0.15, hollow, [0, 2.35, 1.24], [1, 1, 0.5]),
  limb([0, 1.7, -0.75], [0, 1.82, -0.42], 0.19, 0.19, brass, 1.2, 8),
  limb([0, 1.45, -0.1], [0, 1.95, 0.05], 0.14, 0.14, night),
  ...bothSides((side) => [
    sheet([mirror(side, [0.3, 1.5, -0.2]), mirror(side, [1.35, 2.1, -0.5]), mirror(side, [0.95, 1.55, -0.55]), mirror(side, [1.25, 1, -0.65])], plum, 1.1),
    rock(0.16, starGold, mirror(side, [1.35, 2.15, -0.5]), [1, 1, 1], 2),
  ]),
]

const craterWard = ([x, y, z]: [number, number, number], radius: number, tilt: [number, number, number]) => [
  part(arc(radius, radius * 0.34, Math.PI * 2, 8), lilac, { at: [x, y, z], turn: [Math.PI / 2 + tilt[0], 0, tilt[2]] }),
  orb(radius * 0.85, teal, [x, y - 0.04, z], [1, 0.35, 1], 1.9),
]

const craterToad = () => [
  rock(1.55, deepViolet, [0, 1.95, -0.35], [1.25, 0.95, 1.1]),
  rock(1.2, violet, [0, 1.6, 0.75], [1.25, 0.8, 1]),
  block([2.5, 0.22, 0.4], hollow, [0, 1.55, 1.85]),
  block([2.3, 0.3, 0.55], lilac, [0, 1.24, 1.72], [0.15, 0, 0]),
  ...craterWard([0, 3.4, -0.45], 0.55, [0, 0, 0]),
  ...craterWard([1.15, 2.95, -0.75], 0.38, [-0.3, 0, -0.55]),
  ...craterWard([-1.05, 3.05, -0.05], 0.42, [0.2, 0, 0.5]),
  ...craterWard([-0.6, 2.75, -1.55], 0.34, [-0.75, 0, 0.3]),
  ...bothSides((side) => [
    orb(0.55, violet, mirror(side, [0.85, 2.7, 1]), [1, 1, 1]),
    orb(0.3, starGold, mirror(side, [0.9, 2.82, 1.45]), [1, 1, 0.7], 2.4),
    block([0.1, 0.34, 0.08], hollow, mirror(side, [0.9, 2.82, 1.68])),
    rock(0.8, night, mirror(side, [1.85, 0.95, -0.7]), [0.95, 1.1, 1.35]),
    limb(mirror(side, [1.35, 1.6, 0.85]), mirror(side, [1.9, 0.3, 1.5]), 0.45, 0.3, deepViolet),
    ...[-0.35, 0, 0.35].map((spread) => spike(mirror(side, [1.9 + spread * 0.4, 0.2, 1.5]), mirror(side, [1.9 + spread * 1.5, 0.1, 2.35]), 0.19, teal)),
  ]),
]

const mothWing = (side: number) => [
  sheet([mirror(side, [0.15, 1, 0.15]), mirror(side, [0.9, 1.14, 1]), mirror(side, [1.95, 1.18, 0.85]), mirror(side, [1.6, 1.08, -0.05])], violet),
  sheet([mirror(side, [0.15, 1, 0.15]), mirror(side, [1.6, 1.08, -0.05]), mirror(side, [1.35, 1.05, -0.8]), mirror(side, [0.65, 1, -1.05]), mirror(side, [0.12, 0.98, -0.3])], deepViolet),
  sheet([mirror(side, [0.3, 1.06, 0.17]), mirror(side, [0.95, 1.18, 0.82]), mirror(side, [1.65, 1.2, 0.73]), mirror(side, [1.35, 1.12, 0.08])], lilac, 1.15),
  orb(0.19, night, mirror(side, [1.25, 1.19, 0.48]), [1, 0.35, 1]),
  orb(0.09, starGold, mirror(side, [1.25, 1.27, 0.48]), [1, 0.5, 1], 2.4),
  orb(0.14, teal, mirror(side, [0.8, 1.08, -0.55]), [1, 0.35, 1], 2),
]

const paleMoth = () => [
  orb(0.27, lilac, [0, 1.02, 0.15]),
  orb(0.26, night, [0, 0.98, -0.3], [0.85, 0.85, 1.6]),
  orb(0.21, lilac, [0, 1.1, 0.45]),
  ...eyes(hollow, 0.13, 1.14, 0.64, 0.13, 1),
  ...bothSides((side) => [
    ...mothWing(side),
    limb(mirror(side, [0.08, 1.25, 0.52]), mirror(side, [0.45, 1.5, 0.95]), 0.03, 0.02, night, 1, 3),
    spike(mirror(side, [0.45, 1.5, 0.95]), mirror(side, [0.62, 1.58, 1.15]), 0.09, night),
  ]),
]

export const shatteredMoon = {
  swarmling: { build: moonMote, gait: { style: 'hover', height: 0.18, elevation: 0.25 } },
  footman: { build: hollowAstronomer, gait: { style: 'hover', height: 0.15 } },
  charger: { build: cometHound, gait: { style: 'gallop', height: 0.75 } },
  shooter: { build: starGazer, gait: { style: 'scuttle', height: 0.2 } },
  crusher: { build: craterToad, gait: { style: 'hop', height: 1.1 } },
  drifter: { build: paleMoth, gait: { style: 'flutter', height: 0.4, elevation: 1.5 }, wings: { root: 0.3, floor: 0.6, strength: 1 } },
} satisfies Partial<Record<EnemyRole, Creature>>
