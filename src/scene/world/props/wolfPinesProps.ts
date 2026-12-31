import { box, buildProp, cone, gem, glow, rock, tube, type Part, type Triple } from '../parts'

const needle = '#152038'
const needleLit = '#223256'
const bark = '#2a2234'
const stone = '#343c60'
const stoneDark = '#1c2238'
const frost = '#7c8cb4'
const frostShade = '#5e6e98'
const wood = '#6a4a40'
const warm = '#ffcf80'
const cold = '#a8c8ff'

const pine = ([x, y, z]: Triple, scale: number): Part[] => [
  tube(bark, 0.16 * scale, 0.24 * scale, 1.2 * scale, [x, y + 0.6 * scale, z], undefined, 5),
  ...[
    [1.25, 1.7, 1.6],
    [0.98, 1.6, 2.6],
    [0.7, 1.5, 3.55],
    [0.42, 1.3, 4.45],
  ].flatMap(([radius, height, at], index) => [
    cone(index % 2 ? needleLit : needle, radius * scale, height * scale, [x, y + at * scale, z], [0, index * 0.5, 0], 6),
    cone(frostShade, radius * 0.5 * scale, height * 0.4 * scale, [x, y + (at + height * 0.32) * scale, z], [0, index * 0.5, 0], 6),
  ]),
]

export const blackPine = () => buildProp([rock(stoneDark, [1.55, 0.4, 1.5], [0, 0.15, 0]), ...pine([0, 0, 0], 1.3)])

export const pineCluster = () => buildProp([...pine([-0.7, 0, 0], 1), ...pine([0.75, 0, -0.3], 0.8), ...pine([0.1, 0, 0.75], 0.55)])

export const deadfall = () =>
  buildProp([
    rock(stoneDark, [1.5, 0.45, 1.35], [0, 0.2, 0]),
    tube(wood, 0.42, 0.5, 3, [0, 0.8, -0.35], [0, 0.25, Math.PI / 2], 7),
    tube(bark, 0.34, 0.4, 2.6, [0.1, 0.6, 0.65], [0, -0.3, Math.PI / 2], 7),
    tube(wood, 0.14, 0.18, 1.2, [-0.5, 1.45, -0.3], [0.3, 0, 0.5], 5),
    ...[-0.8, 0.45].map((x) => rock(frost, [0.55, 0.16, 0.4], [x, 1.25, -0.35 + x * -0.2])),
    tube('#8a6a58', 0.34, 0.34, 0.06, [1.48, 0.8, -0.74], [0, 0.25, Math.PI / 2], 7),
  ])

export const frostStump = () =>
  buildProp([
    tube(bark, 0.55, 0.75, 0.8, [0, 0.4, 0], undefined, 7),
    rock(frost, [0.62, 0.16, 0.6], [0, 0.85, 0]),
    ...[0.4, 2.5, 4.4].map((angle) => cone(bark, 0.2, 0.7, [Math.sin(angle) * 0.7, 0.14, Math.cos(angle) * 0.7], [Math.cos(angle) * 1.45, 0, -Math.sin(angle) * 1.45], 4)),
    glow(gem(cold, [0.07, 0.12, 0.07], [0.15, 1.05, 0.1])),
  ])

export const woodPile = () =>
  buildProp([
    ...[[-0.36, 0.22], [0.36, 0.22], [0, 0.62]].flatMap(([x, y]) => [
      tube(wood, 0.3, 0.3, 1.2, [x, y, 0], [Math.PI / 2, 0, 0], 7),
      tube('#8a6a58', 0.22, 0.22, 0.06, [x, y, 0.62], [Math.PI / 2, 0, 0], 7),
    ]),
    box(frost, [0.5, 0.12, 1.1], [0, 0.96, 0]),
    ...[-0.72, 0.72].map((x) => tube(bark, 0.08, 0.09, 0.8, [x, 0.4, 0], undefined, 5)),
  ])

export const watchingBush = () =>
  buildProp([
    ...[[0, 0.55, 0, 0.75], [-0.6, 0.35, 0.1, 0.5], [0.6, 0.4, -0.05, 0.55]].map(([x, y, z, size]) => rock(needle, [size, size * 0.85, size * 0.8], [x, y, z])),
    ...[-0.7, -0.2, 0.3, 0.75].map((x, index) => cone(needleLit, 0.2, 0.55, [x, 0.95 - (index % 2) * 0.1, -0.1], [0, 0, -x * 0.5], 4)),
    ...[-0.17, 0.17].map((x) => glow(box(warm, [0.14, 0.09, 0.05], [x, 0.6, 0.62], [0, 0, x * -1.4]))),
  ])

export const pineWall = () =>
  buildProp([
    ...pine([-0.75, 0, 0], 0.62),
    ...pine([0.1, 0, -0.2], 0.85),
    ...pine([0.85, 0, 0.1], 0.55),
    rock(stoneDark, [1.3, 0.35, 0.6], [0, 0.15, 0.15]),
  ])

export const snowDrift = () =>
  buildProp([
    rock(stoneDark, [1.3, 0.55, 0.95], [0, 0.25, 0]),
    rock(frostShade, [1.2, 0.3, 0.85], [0.05, 0.65, 0]),
    ...[-0.6, 0.15, 0.7].map((x, index) => cone(needleLit, 0.1, 0.5, [x, 0.9 - index * 0.04, 0.2], [0, 0, -x * 0.4], 4)),
  ])

export const granite = () =>
  buildProp([
    rock(stoneDark, [1.4, 1.5, 1.3], [0, 0.9, 0]),
    rock(stone, [0.9, 1, 0.9], [0.75, 0.7, 0.45], [0.2, 0.8, 0.1]),
    rock(frostShade, [1, 0.28, 0.95], [-0.05, 2.2, 0]),
  ])

export const huntersFence = () =>
  buildProp([
    ...[-0.9, -0.3, 0.3, 0.9].map((x, index) => tube(bark, 0.09, 0.11, 1.3 - (index % 2) * 0.2, [x, 0.65 - (index % 2) * 0.1, 0], undefined, 5)),
    ...[0.5, 0.95].map((y, index) => box(wood, [2.4, 0.11, 0.11], [0, y, 0.08], [0, 0, index ? 0.06 : -0.04])),
    rock(frostShade, [0.45, 0.12, 0.3], [-0.6, 0.08, 0.2]),
    glow(gem(warm, [0.1, 0.15, 0.1], [-0.9, 1.45, 0])),
  ])

export const warmHut = () =>
  buildProp([
    box(stoneDark, [6, 1, 5], [0, 0.5, 0]),
    box(wood, [4.4, 2.2, 3.4], [0, 2.1, 0]),
    ...[1.55, 2.2, 2.85].map((y) => box(bark, [4.55, 0.14, 3.55], [0, y, 0])),
    ...[-1, 1].map((side) => box(frostShade, [5, 0.32, 2.6], [0, 4, side * 1.05], [side * 0.6, 0, 0])),
    box(wood, [4.3, 1.1, 0.3], [0, 3.55, 1.2]),
    box(stone, [0.7, 1.6, 0.7], [1.3, 4.7, -0.5]),
    ...[-1.2, 1.2].map((x) => glow(box(warm, [0.9, 0.75, 0.1], [x, 2.2, 1.75]))),
    ...[-1.2, 1.2].flatMap((x) => [box(bark, [0.1, 0.8, 0.14], [x, 2.2, 1.76]), box(bark, [0.95, 0.1, 0.14], [x, 2.2, 1.76])]),
    box(bark, [0.9, 1.5, 0.14], [0, 1.75, 1.73]),
    ...pine([-4, 0, -0.5], 1.2),
    ...pine([4.1, 0, 0], 1),
  ])

export const pineCone = () =>
  buildProp([
    tube('#5a3826', 0.55, 0.3, 0.4, [0, 0.2, 0], undefined, 8),
    ...[
      [8, 0.62, 0.45],
      [8, 0.78, 0.82],
      [7, 0.66, 1.2],
      [6, 0.45, 1.55],
    ].flatMap(([count, radius, y], row) =>
      Array.from({ length: count }, (_, index) => {
        const angle = ((index + row * 0.5) / count) * Math.PI * 2
        return cone(row % 2 ? '#b0703c' : '#94582e', 0.27, 0.6, [Math.sin(angle) * radius, y, Math.cos(angle) * radius], [Math.cos(angle) * 0.75, 0, -Math.sin(angle) * 0.75], 4)
      }),
    ),
    cone('#b0703c', 0.3, 0.6, [0, 1.95, 0], undefined, 6),
    glow(gem(warm, [0.17, 0.26, 0.17], [0, 2.5, 0])),
  ])
