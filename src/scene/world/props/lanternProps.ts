import { ball, box, buildProp, cone, dome, glow, hoop, rock, tube, type Triple } from '../parts'

const wood = '#8a5a3c'
const darkWood = '#5a3a30'
const amber = '#ffb347'
const mint = '#5fe0b0'
const cream = '#f3e2bc'
const violet = '#6b4a8c'

const lantern = (hex: string, [x, y, z]: Triple, size = 1) => [
  tube(darkWood, 0.14 * size, 0.14 * size, 0.1 * size, [x, y + 0.4 * size, z]),
  glow(tube(hex, 0.3 * size, 0.2 * size, 0.34 * size, [x, y + 0.18 * size, z], undefined, 8)),
  glow(tube(hex, 0.2 * size, 0.3 * size, 0.34 * size, [x, y - 0.16 * size, z], undefined, 8)),
  tube(darkWood, 0.14 * size, 0.14 * size, 0.1 * size, [x, y - 0.38 * size, z]),
]

export const marketStall = (stripe: string) => () =>
  buildProp([
    box(wood, [2.6, 0.8, 1.3], [0, 0.4, 0]),
    box(darkWood, [2.7, 0.14, 1.45], [0, 0.86, 0]),
    ...[-1.25, 1.25].flatMap((x) => [tube(darkWood, 0.09, 0.09, 2.4, [x, 1.2, -0.6]), tube(darkWood, 0.09, 0.09, 2, [x, 1, 0.6])]),
    ...[-1.2, -0.72, -0.24, 0.24, 0.72, 1.2].flatMap((x, index) => [
      box(index % 2 ? cream : stripe, [0.48, 0.1, 1.9], [x, 2.3, 0], [0.24, 0, 0]),
      cone(index % 2 ? cream : stripe, 0.27, 0.36, [x, 1.88, 0.96], [Math.PI, 0, 0], 4),
    ]),
    ...[-0.8, -0.25, 0.35].map((x) => ball(amber, [0.24, 0.2, 0.24], [x, 1.08, 0.2])),
    ball(mint, [0.22, 0.18, 0.22], [0.85, 1.06, 0.25]),
    ...lantern(amber, [1.45, 1.75, 0.7], 0.8),
  ])

export const lanternString = () =>
  buildProp([
    ...[-1.5, 1.5].flatMap((x) => [tube(darkWood, 0.09, 0.14, 3.4, [x, 1.7, 0]), rock(violet, [0.25, 0.18, 0.25], [x, 0.1, 0])]),
    box(darkWood, [3.1, 0.05, 0.05], [0, 3.3, 0]),
    ...lantern(amber, [-0.85, 2.85, 0]),
    ...lantern(mint, [0, 2.7, 0], 0.85),
    ...lantern('#ffd27a', [0.85, 2.85, 0]),
  ])

export const lanternPost = () =>
  buildProp([
    tube(darkWood, 0.1, 0.18, 2.6, [0, 1.3, 0]),
    box(darkWood, [0.9, 0.1, 0.1], [0.38, 2.55, 0]),
    ...lantern(amber, [0.75, 2.05, 0]),
    tube(violet, 0.3, 0.38, 0.22, [0, 0.11, 0]),
  ])

export const steamPot = () =>
  buildProp([
    ...[0, 2.1, 4.2].map((angle) => rock('#4a3c58', [0.2, 0.16, 0.2], [Math.cos(angle) * 0.6, 0.1, Math.sin(angle) * 0.6])),
    glow(cone(amber, 0.4, 0.45, [0, 0.24, 0])),
    tube('#4c4a68', 0.72, 0.55, 0.75, [0, 0.72, 0], undefined, 9),
    hoop('#8a86a8', 0.73, 0.08, Math.PI * 2, [0, 1.1, 0], [Math.PI / 2, 0, 0]),
    glow(tube(mint, 0.62, 0.62, 0.06, [0, 1.12, 0], undefined, 9)),
    ball('#9ab4b0', [0.34, 0.26, 0.34], [0.1, 1.55, 0]),
    ball('#b4ccc6', [0.26, 0.2, 0.26], [-0.14, 2, 0.08]),
    ball('#cfe0da', [0.16, 0.13, 0.16], [0.08, 2.36, -0.04]),
  ])

export const crateStack = () =>
  buildProp([
    box(wood, [0.9, 0.7, 0.9], [0, 0.35, 0]),
    box(darkWood, [0.96, 0.1, 0.96], [0, 0.7, 0]),
    box('#a06c44', [0.62, 0.55, 0.62], [0.08, 1.02, -0.05], [0, 0.5, 0]),
    tube(violet, 0.3, 0.26, 0.6, [0.78, 0.3, 0.2], undefined, 8),
    ball(amber, [0.16, 0.13, 0.16], [-0.1, 1.38, 0]),
    ball(mint, [0.14, 0.11, 0.14], [0.2, 1.36, 0.1]),
  ])

export const bunting = () =>
  buildProp([
    tube(darkWood, 0.06, 0.09, 2.2, [-1, 1.1, 0]),
    tube(darkWood, 0.06, 0.09, 2.2, [1, 1.1, 0]),
    box(darkWood, [2.1, 0.04, 0.04], [0, 2.15, 0]),
    ...[-0.75, -0.25, 0.25, 0.75].map((x, index) => cone([amber, cream, mint, '#c58adf'][index], 0.2, 0.42, [x, 1.93, 0], [Math.PI, 0, 0], 3)),
  ])

export const marketGate = () =>
  buildProp([
    ...[-1.6, 1.6].flatMap((x) => [
      tube(violet, 0.3, 0.4, 4.2, [x, 2.1, 0]),
      glow(tube(mint, 0.36, 0.36, 0.14, [x, 2.6, 0])),
      cone('#ffcf80', 0.45, 0.8, [x, 4.6, 0]),
    ]),
    box(darkWood, [3.8, 0.45, 0.3], [0, 4, 0]),
    ...[-0.9, 0, 0.9].flatMap((x, index) => lantern(index === 1 ? mint : amber, [x, 3.35, 0])),
    glow(hoop(amber, 1.5, 0.09, Math.PI, [0, 4.2, 0])),
  ])

export const paperLantern = () =>
  buildProp([
    tube(darkWood, 0.55, 0.7, 0.2, [0, 0.1, 0], undefined, 8),
    tube(darkWood, 0.1, 0.1, 0.4, [0, 0.35, 0]),
    glow(tube('#e8922a', 0.82, 0.45, 0.45, [0, 0.72, 0], undefined, 9)),
    glow(tube('#ffc060', 0.82, 0.82, 0.5, [0, 1.18, 0], undefined, 9)),
    glow(tube('#e8922a', 0.45, 0.82, 0.45, [0, 1.64, 0], undefined, 9)),
    ...[0.94, 1.42].map((height) => tube('#9a5a28', 0.86, 0.86, 0.07, [0, height, 0], undefined, 9)),
    tube(darkWood, 0.36, 0.42, 0.16, [0, 1.94, 0], undefined, 8),
    hoop(mint, 0.22, 0.05, Math.PI, [0, 2.02, 0]),
    dome(cream, 0.14, 1, [0, 2.0, 0]),
  ])

export const cratePile = () =>
  buildProp([
    ...[[-0.75, -0.55, 0.1], [0.75, -0.6, -0.15], [-0.7, 0.7, -0.1], [0.72, 0.68, 0.2]].flatMap(([x, z, turn], index) => [
      box(index % 2 ? '#a06c44' : wood, [1.3, 1.2, 1.2], [x, 0.6, z], [0, turn, 0]),
      box(darkWood, [1.38, 0.14, 1.28], [x, 1.22, z], [0, turn, 0]),
    ]),
    box(wood, [1.3, 1, 1.2], [0, 1.8, -0.1], [0, 0.6, 0]),
    box(darkWood, [1.38, 0.12, 1.28], [0, 2.33, -0.1], [0, 0.6, 0]),
    tube(violet, 0.42, 0.36, 0.85, [-0.95, 1.7, 0.45], undefined, 8),
    ...[[0.55, 1.45, 0.75], [0.95, 1.43, 0.5], [0.75, 1.62, 0.6]].map(([x, y, z], index) => ball(index === 1 ? mint : amber, [0.26, 0.22, 0.26], [x, y, z])),
    ...lantern(amber, [0, 2.95, -0.1], 1.2),
  ])

export const greatCauldron = () =>
  buildProp([
    tube('#4a3c58', 1.6, 1.7, 0.3, [0, 0.15, 0], undefined, 10),
    ...[0, 1, 2, 3, 4].map((index) => glow(cone(amber, 0.3, 0.6, [Math.cos(index * 1.256) * 1.35, 0.6, Math.sin(index * 1.256) * 1.35]))),
    tube('#4c4a68', 1.55, 1.15, 1.6, [0, 1.15, 0], undefined, 10),
    hoop('#8a86a8', 1.55, 0.14, Math.PI * 2, [0, 1.95, 0], [Math.PI / 2, 0, 0]),
    glow(tube('#2fa88a', 1.4, 1.4, 0.08, [0, 1.98, 0], undefined, 10)),
    ball('#9ab4b0', [0.6, 0.42, 0.6], [0.3, 2.35, 0]),
    ball('#b4ccc6', [0.42, 0.32, 0.42], [-0.3, 2.9, 0.15]),
    ball('#cfe0da', [0.26, 0.2, 0.26], [0.15, 3.4, -0.1]),
  ])
