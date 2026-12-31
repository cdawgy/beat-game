import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const copper = '#e08a48'
const darkCopper = '#9a5430'
const verdigris = '#4fbfa0'
const bolt = '#9fd8ff'
const charge = '#4aa8ff'
const violet = '#7a68c8'
const deepViolet = '#4c3f8a'
const slate = '#6c7694'
const darkSlate = '#465070'
const pale = '#e4eeff'

const zigzag = (points: [number, number, number][], radius: number, colour: string, glow: number) =>
  points.slice(1).map((to, index) => limb(points[index], to, radius, radius * 0.7, colour, glow, 3))

const spark = () => [
  orb(0.24, pale, [0, 0.55, 0], [1, 1, 1], 1.9),
  ...ringOf(5, (angle, index) => spike([Math.sin(angle) * 0.15, 0.55 + Math.cos(angle) * 0.15, 0], [Math.sin(angle) * 0.62, 0.55 + Math.cos(angle) * 0.62, index % 2 ? -0.2 : 0.1], 0.14, charge, 1.6)),
  ...eyes('#10183a', 0.09, 0.57, 0.22, 0.1, 1),
]

const hoodedAcolyte = () => [
  part(cone(0.72, 1.6, 6), violet, { at: [0, 0.8, 0] }),
  band(0.66, 0.07, copper, [0, 0.16, 0], 1.2),
  part(cone(0.55, 0.55, 6), deepViolet, { at: [0, 1.45, 0] }),
  orb(0.42, violet, [0, 1.92, -0.02]),
  part(cone(0.38, 0.8, 6), violet, { at: [0, 2.35, -0.2], turn: [-0.45, 0, 0] }),
  block([0.46, 0.46, 0.14], '#141022', [0, 1.88, 0.32]),
  ...eyes(bolt, 0.12, 1.92, 0.42, 0.12, 2.8),
  block([0.16, 1, 0.08], copper, [0, 0.9, 0.52], [-0.38, 0, 0], 1.2),
  ...bothSides((side) => [
    limb(mirror(side, [0.32, 1.45, 0]), mirror(side, [0.3, 1.1, 0.55]), 0.16, 0.19, deepViolet),
    orb(0.13, copper, mirror(side, [0.36, 1.6, 0.05]), [1, 1, 1], 1.3),
  ]),
  part(cone(0.26, 0.36, 7), copper, { at: [0, 1.08, 0.68], glow: 1.25 }),
  orb(0.11, pale, [0, 0.86, 0.68], [1, 1, 1], 2.6),
]

const stormRam = () => [
  rock(0.85, slate, [0, 1.15, -0.35], [1, 0.95, 1.3]),
  rock(0.66, darkSlate, [0, 1.4, 0.45]),
  rock(0.45, pale, [0, 1.45, 1], [0.95, 1.05, 1.1]),
  block([0.42, 0.34, 0.45], slate, [0, 1.18, 1.4], [0.25, 0, 0]),
  ...eyes(charge, 0.28, 1.55, 1.42, 0.17, 2.8),
  ...zigzag([[0, 1.95, 0.6], [0.14, 2.45, 0.2], [-0.1, 2.05, -0.15], [0.12, 2.5, -0.55], [-0.08, 2, -0.9], [0, 2.3, -1.35]], 0.12, charge, 1.7),
  ...bothSides((side) => [
    part(arc(0.55, 0.21, Math.PI * 1.55, 9), copper, { turn: [0, Math.PI / 2, 0], at: mirror(side, [0.66, 1.68, 0.8]), glow: 1.15 }),
    spike(mirror(side, [0.66, 1.3, 1.15]), mirror(side, [0.95, 1.45, 1.8]), 0.14, copper, 1.3),
    block([0.28, 0.75, 0.3], pale, mirror(side, [0.48, 0.37, 0.45])),
    block([0.28, 0.75, 0.3], pale, mirror(side, [0.48, 0.37, -0.95])),
    block([0.34, 0.2, 0.4], darkCopper, mirror(side, [0.48, 0.1, 0.47])),
    block([0.34, 0.2, 0.4], darkCopper, mirror(side, [0.48, 0.1, -0.93])),
    ...zigzag([mirror(side, [0.82, 1.55, 0.1]), mirror(side, [0.95, 1.15, -0.3]), mirror(side, [0.85, 1.35, -0.6]), mirror(side, [0.9, 0.95, -1])], 0.06, bolt, 1.8),
  ]),
]

const handBell = ([x, y, z]: [number, number, number], size: number) => [
  part(tube(size * 0.45, size, size * 1.35, 8), copper, { at: [x, y, z], glow: 1.2 }),
  part(tube(size * 1.15, size * 1.15, size * 0.18, 8), darkCopper, { at: [x, y - size * 0.68, z] }),
  orb(size * 0.3, pale, [x, y - size * 0.9, z], [1, 1, 1], 1.8),
]

const bellRinger = () => [
  ...bothSides((side) => [
    block([0.26, 0.55, 0.3], darkSlate, mirror(side, [0.2, 0.28, 0])),
    limb(mirror(side, [0.4, 1.5, 0]), mirror(side, [1.15, 2.05, 0.1]), 0.13, 0.11, violet),
    ...handBell(mirror(side, [1.3, 1.6, 0.2]), 0.36),
    limb(mirror(side, [1.15, 2.05, 0.1]), mirror(side, [1.3, 1.95, 0.2]), 0.05, 0.05, pale, 1, 3),
  ]),
  part(cone(0.6, 1.3, 7), deepViolet, { at: [0, 1.1, 0] }),
  band(0.4, 0.08, copper, [0, 1.2, 0], 1.2),
  orb(0.38, violet, [0, 1.75, 0]),
  orb(0.3, pale, [0, 1.92, 0.18]),
  part(cone(0.55, 0.45, 8), copper, { at: [0, 2.35, 0.05], glow: 1.2 }),
  orb(0.12, bolt, [0, 2.65, 0.05], [1, 1, 1], 2.4),
  ...eyes('#10183a', 0.11, 1.98, 0.46, 0.1, 1),
  block([0.26, 0.08, 0.05], '#10183a', [0, 1.78, 0.46]),
]

const copperGolem = () => [
  ...bothSides((side) => [
    part(tube(0.42, 0.55, 1.25, 7), darkCopper, { at: mirror(side, [0.75, 0.62, 0]) }),
    part(tube(0.6, 0.6, 0.2, 7), verdigris, { at: mirror(side, [0.75, 0.18, 0]) }),
    rock(0.78, verdigris, mirror(side, [1.65, 3.55, -0.1])),
    limb(mirror(side, [1.65, 3.3, 0]), mirror(side, [2.15, 2.1, 0.6]), 0.34, 0.4, darkCopper),
    part(tube(0.45, 0.72, 1.1, 8), copper, { at: mirror(side, [2.25, 1.45, 0.85]), glow: 1.1 }),
    part(tube(0.8, 0.8, 0.18, 8), verdigris, { at: mirror(side, [2.25, 0.9, 0.85]) }),
    limb(mirror(side, [1.7, 4, -0.3]), mirror(side, [2.05, 5.35, -0.55]), 0.11, 0.07, darkSlate),
    orb(0.22, bolt, mirror(side, [2.07, 5.45, -0.57]), [1, 1, 1], 2.6),
    ...zigzag([mirror(side, [2, 5.3, -0.55]), mirror(side, [1.35, 4.9, -0.4]), mirror(side, [1.15, 5.15, -0.3]), mirror(side, [0.45, 4.65, 0])], 0.07, bolt, 1.8),
  ]),
  part(tube(0.95, 1.55, 2.3, 9), copper, { at: [0, 2.6, 0] }),
  part(tube(1.7, 1.7, 0.28, 9), darkCopper, { at: [0, 1.5, 0] }),
  band(1.2, 0.14, verdigris, [0, 3.15, 0]),
  orb(0.95, darkCopper, [0, 3.75, 0], [1.1, 0.6, 1]),
  part(tube(0.45, 0.62, 0.8, 8), verdigris, { at: [0, 4.25, 0.35] }),
  block([0.8, 0.22, 0.1], '#10183a', [0, 4.3, 0.92]),
  ...eyes(bolt, 0.2, 4.3, 0.98, 0.19, 3.2),
  orb(0.42, bolt, [0, 2.55, 1.3], [1, 1.2, 0.55], 2.2),
  ...zigzag([[0, 3.2, 1.2], [0.35, 2.85, 1.38], [0, 2.55, 1.5]], 0.07, pale, 1.8),
]

const batWing = (side: number) => [
  sheet([mirror(side, [0.2, 1, 0.1]), mirror(side, [0.85, 1.15, 0.6]), mirror(side, [2, 1.05, 0.15]), mirror(side, [1.45, 1, -0.1]), mirror(side, [1.55, 0.98, -0.65]), mirror(side, [0.95, 0.99, -0.3]), mirror(side, [0.75, 0.97, -0.75]), mirror(side, [0.2, 0.97, -0.35])], violet),
  limb(mirror(side, [0.2, 1.03, 0.1]), mirror(side, [0.85, 1.18, 0.62]), 0.08, 0.06, bolt, 1.5, 3),
  limb(mirror(side, [0.85, 1.18, 0.62]), mirror(side, [2, 1.08, 0.15]), 0.06, 0.03, bolt, 1.5, 3),
]

const thunderBat = () => [
  orb(0.34, deepViolet, [0, 0.95, 0], [1, 1, 1.25]),
  orb(0.28, violet, [0, 1.15, 0.35]),
  ...eyes(pale, 0.13, 1.22, 0.6, 0.12, 3),
  ...bothSides((side) => [
    ...batWing(side),
    spike(mirror(side, [0.13, 1.32, 0.3]), mirror(side, [0.35, 1.75, 0.2]), 0.12, violet),
    spike(mirror(side, [0.08, 1.05, 0.58]), mirror(side, [0.1, 0.85, 0.66]), 0.04, pale, 1.5, 3),
  ]),
  ...zigzag([[0, 0.95, -0.35], [0.18, 0.95, -0.75], [-0.1, 0.95, -0.95], [0.06, 0.95, -1.4]], 0.07, charge, 1.7),
]

export const stormTemple = {
  swarmling: { build: spark, gait: { style: 'scuttle', height: 0.35 } },
  footman: { build: hoodedAcolyte, gait: { style: 'hover', height: 0.1 } },
  charger: { build: stormRam, gait: { style: 'gallop', height: 0.45 } },
  shooter: { build: bellRinger, gait: { style: 'hop', height: 0.4 } },
  crusher: { build: copperGolem, gait: { style: 'stomp', height: 0.3 } },
  drifter: { build: thunderBat, gait: { style: 'flutter', height: 0.35, elevation: 1.5 }, wings: { root: 0.3, floor: 0.6, strength: 1.1 } },
} satisfies Partial<Record<EnemyRole, Creature>>
