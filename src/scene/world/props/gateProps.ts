import { box, buildProp, cone, gem, glow, hoop, tube, type Part } from '../parts'

const white = '#ded8c8'
const black = '#22202c'
const brass = '#d0a038'
const brassShade = '#96701e'
const gold = '#ffc93c'
const paper = '#e8dcb4'
const bindings = ['#6a4a2a', '#3f6a40', '#57545e', '#8a6030']
const satchels = ['#c08038', '#d09a50', '#a86830']

const book = (index: number, width: number, y: number, x = 0, turn = 0, covers = bindings, depth = 0.72): Part[] => [
  box(covers[index % covers.length], [width, 0.12, width * depth], [x, y + 0.06, 0], [0, turn, 0]),
  box(paper, [width * 0.93, 0.32, width * (depth - 0.06)], [x, y + 0.28, 0], [0, turn, 0]),
  box(covers[index % covers.length], [width, 0.12, width * depth], [x, y + 0.5, 0], [0, turn, 0]),
  box(gold, [width * 0.06, 0.58, width * (depth + 0.02)], [x - Math.cos(turn) * width * 0.34, y + 0.28, Math.sin(turn) * width * 0.34], [0, turn, 0]),
]

export const giantLedgers = () =>
  buildProp([
    ...book(0, 2.7, 0, 0, 0.08, bindings, 1.05),
    ...book(1, 2.5, 0.58, 0.1, -0.2, bindings, 1.05),
    ...book(3, 2.3, 1.16, -0.08, 0.25, bindings, 1.05),
    ...book(2, 2.4, 1.74, 0.05, -0.05, bindings, 1.05),
    ...book(0, 1.9, 2.32, -0.15, 0.4, bindings, 1.05),
    ...book(1, 1.7, 2.9, 0.08, -0.3, bindings, 1.05),
    glow(box(gold, [0.5, 0.05, 0.3], [0.1, 3.52, 0])),
  ])

const pan = (side: number): Part[] => [
  box(black, [0.03, 1, 0.03], [side * 1.2 - 0.25, 2.3 - side * 0.15, 0], [0, 0, 0.25]),
  box(black, [0.03, 1, 0.03], [side * 1.2 + 0.25, 2.3 - side * 0.15, 0], [0, 0, -0.25]),
  tube(brass, 0.6, 0.35, 0.18, [side * 1.2, 1.8 - side * 0.15, 0], undefined, 8),
  glow(gem(gold, [0.18, 0.14, 0.18], [side * 1.2, 2 - side * 0.15, 0])),
]

export const brassScales = () =>
  buildProp([
    tube(black, 1.55, 1.7, 0.4, [0, 0.2, 0], undefined, 8),
    tube(white, 1.15, 1.3, 0.35, [0, 0.57, 0], undefined, 8),
    tube(black, 0.8, 0.95, 0.35, [0, 0.9, 0], undefined, 8),
    tube(brassShade, 0.14, 0.22, 2.9, [0, 1.75, 0]),
    box(brass, [2.6, 0.14, 0.18], [0, 2.95, 0], [0, 0, -0.12]),
    cone(brass, 0.28, 0.5, [0, 3.45, 0]),
    ...pan(-1),
    ...pan(1),
  ])

export const inkPot = () =>
  buildProp([
    tube(black, 0.6, 0.75, 0.75, [0, 0.38, 0], undefined, 8),
    tube(black, 0.3, 0.6, 0.25, [0, 0.88, 0], undefined, 8),
    hoop(gold, 0.3, 0.07, Math.PI * 2, [0, 1.04, 0], [Math.PI / 2, 0, 0]),
    box(brass, [0.45, 0.3, 0.05], [0, 0.4, 0.72], [-0.12, 0, 0]),
    tube('#3a5a9a', 0.03, 0.03, 1.2, [0.3, 1.55, 0], [0, 0, -0.45], 4),
    box('#3a5a9a', [0.3, 0.7, 0.04], [0.55, 2, 0], [0, 0, -0.45]),
  ])

export const coinStacks = () =>
  buildProp([
    ...[[0, 0, 7], [0.55, 0.15, 4], [-0.45, 0.35, 3], [0.1, -0.5, 5]].flatMap(([x, z, count]) =>
      Array.from({ length: count }, (_, level) => tube(level % 2 ? brass : brassShade, 0.27, 0.27, 0.11, [x + (level % 2) * 0.03, 0.06 + level * 0.12, z], undefined, 8)),
    ),
    glow(gem(gold, [0.12, 0.12, 0.12], [0, 1.02, 0])),
  ])

export const gatePillar = () =>
  buildProp([
    box(black, [1.7, 0.4, 1.7], [0, 0.2, 0]),
    ...[0, 1, 2, 3, 4].flatMap((level) => [-1, 1].flatMap((across) => [-1, 1].map((deep) => box((level + (across > 0 ? 1 : 0) + (deep > 0 ? 1 : 0)) % 2 ? white : black, [0.6, 0.6, 0.6], [across * 0.3, 0.7 + level * 0.6, deep * 0.3])))),
    box(black, [1.6, 0.3, 1.6], [0, 3.55, 0]),
    cone(brass, 0.55, 0.9, [0, 4.15, 0], undefined, 4),
    glow(gem(gold, [0.22, 0.3, 0.22], [0, 4.85, 0])),
  ])

export const gateFence = () =>
  buildProp([
    box(black, [2.3, 0.5, 0.5], [0, 0.25, 0]),
    ...[-0.9, -0.45, 0, 0.45, 0.9].flatMap((x) => [tube('#3a3848', 0.07, 0.07, 1.4, [x, 1.2, 0]), cone(brass, 0.13, 0.3, [x, 2.05, 0], undefined, 4)]),
    box(brassShade, [2.3, 0.1, 0.14], [0, 1.65, 0]),
  ])

export const floorSquares = () =>
  buildProp([
    box(black, [1.1, 0.03, 1.1], [-0.55, 0.02, -0.55]),
    box(black, [1.1, 0.03, 1.1], [0.55, 0.02, 0.55]),
    box('#c8c2b2', [1.1, 0.02, 1.1], [0.55, 0.015, -0.55]),
    box('#c8c2b2', [1.1, 0.02, 1.1], [-0.55, 0.015, 0.55]),
  ])

export const auditSquare = (side: number) => () => buildProp([box('#565260', [side - 0.15, 0.2, side - 0.15], [0, 0.1, 0])])

export const ledgerStack = () =>
  buildProp([
    ...book(0, 1.7, 0, 0, 0, satchels),
    ...book(1, 1.55, 0.58, 0.06, 0.3, satchels),
    ...book(2, 1.4, 1.16, -0.05, -0.25, satchels),
    box('#20a0b0', [0.16, 1.78, 1.3], [0.25, 0.88, 0]),
    glow(gem(gold, [0.18, 0.22, 0.18], [0, 1.98, 0])),
  ])
