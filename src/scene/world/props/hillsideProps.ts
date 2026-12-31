import { box, buildProp, cone, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const teal = '#2c6c78'
const clay = '#8c5048'
const mustard = '#8c7438'
const plum = '#6c4890'
const leaf = '#4c7c54'
const concrete = '#6c6488'
const dark = '#231d3c'
const lamp = '#ffd890'
const lime = '#c6ff4a'
const pink = '#ff7ad8'
const cyan = '#70e0ff'

const roofs: Record<string, string> = { [teal]: '#3c92a0', [clay]: '#b46a5c', [mustard]: '#b09448', [plum]: '#8c60b8' }

const home = ([x, y, z]: Triple, [width, height, depth]: Triple, hex: string, pane = lamp): Part[] => [
  box(hex, [width, height, depth], [x, y + height / 2, z]),
  box(roofs[hex] ?? concrete, [width + 0.14, 0.12, depth + 0.14], [x, y + height + 0.04, z]),
  box(dark, [0.46, 0.46, 0.06], [x - width * 0.2, y + height * 0.52, z + depth / 2]),
  glow(box(pane, [0.32, 0.32, 0.04], [x - width * 0.2, y + height * 0.52, z + depth / 2 + 0.03])),
  box(dark, [0.36, height * 0.7, 0.06], [x + width * 0.24, y + height * 0.35, z + depth / 2]),
]

export const boxHouses = () =>
  buildProp([
    ...home([0, 0, -0.1], [2.5, 1.4, 2.3], teal),
    ...home([-0.35, 1.46, -0.35], [1.6, 1.2, 1.6], clay, cyan),
    ...home([0.3, 2.72, -0.5], [1.1, 0.9, 1.1], mustard, pink),
    tube(concrete, 0.3, 0.3, 0.5, [0.85, 1.75, 0.45], undefined, 7),
    box(dark, [0.05, 0.9, 0.05], [0.3, 4.1, -0.5]),
    glow(gem(lime, [0.1, 0.14, 0.1], [0.3, 4.62, -0.5])),
  ])

export const stairBlock = () =>
  buildProp([
    ...[0, 1, 2, 3, 4].map((step) => box(step % 2 ? concrete : '#584f74', [1.15, 0.34 * (step + 1), 0.48], [-0.65, 0.17 * (step + 1), 1 - step * 0.5])),
    ...home([0.65, 0, -0.1], [1.3, 2.1, 2.4], plum, lime),
    box('#584f74', [1.25, 1.7, 0.6], [-0.65, 0.85, -1.4]),
    ...[0, 1, 2, 3, 4].map((step) => glow(box(lime, [1.1, 0.05, 0.04], [-0.65, 0.34 * (step + 1) - 0.04, 1.26 - step * 0.5]))),
  ])

export const cablePole = () =>
  buildProp([
    rock(concrete, [0.75, 0.25, 0.7], [0, 0.08, 0]),
    tube('#70503c', 0.09, 0.13, 2.8, [0, 1.4, 0], undefined, 6),
    ...[2.3, 2.7].map((y, index) => box('#70503c', [1.2 - index * 0.3, 0.1, 0.1], [0, y, 0])),
    ...[-0.55, 0.55].flatMap((x) => [box(dark, [0.04, 0.04, 1.1], [x * 0.9, 2.12, 0.5], [0.5, 0, 0]), tube(cyan, 0.06, 0.06, 0.14, [x, 2.42, 0], undefined, 5)]),
    box(dark, [0.35, 0.45, 0.3], [0.18, 1.7, 0]),
    glow(box(pink, [0.14, 0.14, 0.04], [0.18, 1.72, 0.17])),
    glow(gem(lamp, [0.13, 0.18, 0.13], [0, 2.98, 0])),
  ])

export const washTub = () =>
  buildProp([
    tube(concrete, 0.7, 0.55, 0.6, [-0.1, 0.3, 0], undefined, 8),
    hoop(dark, 0.7, 0.05, Math.PI * 2, [-0.1, 0.6, 0], [Math.PI / 2, 0, 0]),
    ...[[-0.3, teal], [0.1, mustard]].map(([x, hex]) => rock(hex as string, [0.32, 0.18, 0.28], [x as number, 0.62, 0])),
    box(plum, [0.3, 0.7, 0.08], [0.62, 0.35, 0.25], [0, 0.3, -0.2]),
    glow(gem(cyan, [0.09, 0.05, 0.09], [-0.1, 0.82, 0.1])),
  ])

export const looseCables = () =>
  buildProp([
    ...[[0, 0, 0.4], [0.35, 0.22, -0.8], [-0.35, -0.15, 1.9]].map(([x, z, turn]) => box(dark, [0.85, 0.04, 0.05], [x, 0.03, z], [0, turn, 0])),
    box(concrete, [0.3, 0.14, 0.24], [0.2, 0.07, -0.3], [0, 0.6, 0]),
    glow(box(lime, [0.08, 0.05, 0.08], [0.2, 0.16, -0.3])),
    rock(clay, [0.12, 0.08, 0.16], [-0.4, 0.05, 0.35]),
  ])

export const stairWall = () =>
  buildProp([
    box(concrete, [2.4, 0.7, 0.8], [0, 0.35, 0]),
    ...[-0.8, 0, 0.8].flatMap((x, index) => home([x, 0.7, -0.05], [0.74, 0.65 + (index % 2) * 0.55, 0.7], [teal, mustard, clay][index], [lamp, pink, cyan][index])),
  ])

export const hillHouse = () =>
  buildProp([
    ...home([-0.45, 0, 0.2], [1.3, 1, 1.4], mustard, cyan),
    ...home([0.65, 0, -0.3], [1.1, 1.8, 1.2], plum),
    ...home([0.55, 1.86, -0.35], [0.8, 0.7, 0.8], teal, pink),
    ...home([-0.55, 1.06, 0.1], [0.85, 0.65, 0.9], clay, lime),
  ])

export const hornPole = () =>
  buildProp([
    box(concrete, [0.8, 0.4, 0.8], [0, 0.2, 0]),
    tube(dark, 0.09, 0.12, 2.8, [0, 1.8, 0], undefined, 6),
    ...[-1, 1].flatMap((side) => [cone('#9498b8', 0.48, 0.85, [side * 0.55, 3.05, 0], [0, 0, side * (Math.PI / 2)], 7), glow(gem(side > 0 ? pink : lime, [0.07, 0.2, 0.2], [side * 1.0, 3.05, 0]))]),
    box(leaf, [0.3, 0.3, 0.3], [0, 3.35, 0]),
  ])

export const paintedPot = () =>
  buildProp([
    tube('#e07848', 0.95, 0.5, 0.7, [0, 0.35, 0], undefined, 10),
    tube('#e07848', 0.55, 0.95, 0.65, [0, 1.02, 0], undefined, 10),
    glow(tube(lime, 0.98, 0.98, 0.14, [0, 0.7, 0], undefined, 10)),
    glow(tube(pink, 0.76, 0.84, 0.1, [0, 0.98, 0], undefined, 10)),
    hoop('#f0e0c0', 0.56, 0.1, Math.PI * 2, [0, 1.36, 0], [Math.PI / 2, 0, 0]),
    tube('#3c3050', 0.48, 0.48, 0.04, [0, 1.37, 0], undefined, 10),
    ...[-1, 1].map((side) => hoop('#f0e0c0', 0.26, 0.08, Math.PI * 2, [side * 0.82, 1.15, 0])),
    ...[0, 1, 2, 3, 4].map((index) => glow(box(cyan, [0.14, 0.14, 0.05], [Math.sin(index * 1.256) * 0.8, 0.44, Math.cos(index * 1.256) * 0.8], [0, index * 1.256, Math.PI / 4]))),
    glow(gem('#f8ffd0', [0.24, 0.36, 0.24], [0, 1.95, 0])),
  ])
