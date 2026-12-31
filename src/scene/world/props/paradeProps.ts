import { box, buildProp, cone, dome, gem, glow, hoop, rock, tube, type Part } from '../parts'

const plaster = '#6a5688'
const rose = '#8a5a78'
const sage = '#4a7478'
const roof = '#4e4484'
const ironwork = '#1c1830'
const lamp = '#ffc45c'
const mint = '#7fe3c0'
const pink = '#f08ac8'
const gold = '#d8a040'
const cream = '#e8d8b8'

const pane = (x: number, y: number, z: number): Part[] => [
  box(cream, [0.42, 0.62, 0.06], [x, y, z]),
  glow(box(lamp, [0.3, 0.5, 0.06], [x, y, z + 0.03])),
  box(ironwork, [0.04, 0.5, 0.03], [x, y, z + 0.08]),
]

const balcony = (width: number, y: number, z: number): Part[] => [
  box(ironwork, [width, 0.09, 0.42], [0, y, z]),
  box(mint, [width, 0.05, 0.05], [0, y + 0.36, z + 0.2]),
  ...Array.from({ length: 9 }, (_, index) => box(ironwork, [0.05, 0.34, 0.05], [(index / 8 - 0.5) * (width - 0.08), y + 0.19, z + 0.2])),
]

export const balconyHouse = () =>
  buildProp([
    box(plaster, [2.7, 2.3, 2.3], [0, 1.15, 0]),
    box(cream, [2.8, 0.14, 2.4], [0, 2.36, 0]),
    cone(roof, 1.95, 0.9, [0, 2.88, 0], [0, Math.PI / 4, 0], 4),
    ...[-0.75, 0, 0.75].flatMap((x) => pane(x, 1.75, 1.16)),
    ...balcony(2.6, 1.22, 1.32),
    ...[-0.75, 0.75].flatMap((x) => pane(x, 0.6, 1.16)),
    box(sage, [0.55, 0.95, 0.1], [0, 0.47, 1.17]),
    box('#4a3a5c', [0.3, 0.7, 0.3], [0.75, 3, -0.4]),
  ])

export const paradeFloat = () =>
  buildProp([
    box('#5a3a70', [2.5, 0.8, 2], [0, 0.65, 0]),
    box(gold, [2.6, 0.14, 2.1], [0, 1.1, 0]),
    ...[-1, 1].flatMap((side) => [-0.7, 0.7].map((x) => tube(ironwork, 0.38, 0.38, 0.16, [x, 0.38, side * 1.05], [Math.PI / 2, 0, 0], 8))),
    tube(cream, 0.9, 1.1, 0.5, [0, 1.42, 0], undefined, 8),
    tube(pink, 0.6, 0.8, 0.45, [0, 1.9, 0], undefined, 8),
    cone(mint, 0.55, 0.8, [0, 2.5, 0], undefined, 8),
    ...[-0.9, -0.3, 0.3, 0.9].map((x, index) => glow(gem([lamp, mint, pink, lamp][index], [0.14, 0.18, 0.1], [x, 0.7, 1.05]))),
    glow(gem(lamp, [0.2, 0.3, 0.2], [0, 3.1, 0])),
    ...[-1, 1].map((side) => hoop(gold, 0.55, 0.07, Math.PI, [side * 0.9, 1.15, 0], [0, Math.PI / 2, 0])),
  ])

export const gasLamp = () =>
  buildProp([
    tube('#5a4e76', 0.6, 0.72, 0.36, [0, 0.18, 0], undefined, 8),
    tube(ironwork, 0.3, 0.4, 0.28, [0, 0.5, 0], undefined, 8),
    tube(ironwork, 0.07, 0.11, 1.9, [0, 1.2, 0]),
    box(ironwork, [0.9, 0.06, 0.06], [0, 1.75, 0]),
    glow(box(lamp, [0.34, 0.42, 0.34], [0, 2.35, 0])),
    cone(mint, 0.36, 0.3, [0, 2.72, 0], [0, Math.PI / 4, 0], 4),
    gem(gold, [0.08, 0.12, 0.08], [0, 2.95, 0]),
    ...[-1, 1].map((side) => glow(rock(side > 0 ? pink : mint, [0.09, 0.14, 0.09], [side * 0.42, 1.55, 0]))),
  ])

export const parasolStand = () =>
  buildProp([
    tube(gold, 0.36, 0.44, 0.34, [0, 0.17, 0], undefined, 7),
    tube(cream, 0.04, 0.04, 1.5, [0, 1, 0], undefined, 5),
    ...Array.from({ length: 8 }, (_, index) => cone(index % 2 ? pink : cream, 0.34, 0.95, [Math.sin(index * 0.785) * 0.42, 1.72, Math.cos(index * 0.785) * 0.42], [Math.PI / 2 - 0.28, index * 0.785 + Math.PI, 0], 3)),
    gem(mint, [0.09, 0.16, 0.09], [0, 1.96, 0]),
  ])

export const beadTree = () =>
  buildProp([
    tube('#4a3450', 0.16, 0.28, 1.4, [0, 0.7, 0]),
    rock('#2f5a5c', [1.05, 0.8, 1.05], [0, 1.95, 0]),
    rock('#3a6a62', [0.7, 0.6, 0.7], [0.5, 2.5, 0.2]),
    rock('#34605e', [0.65, 0.55, 0.65], [-0.55, 2.35, -0.1]),
    ...Array.from({ length: 4 }, (_, strand) => Array.from({ length: 5 }, (_, bead) => glow(gem([pink, lamp, mint, lamp][strand], [0.07, 0.09, 0.07], [Math.sin(strand * 1.6 + 0.3) * (0.95 + bead * 0.03), 1.9 - bead * 0.19, Math.cos(strand * 1.6 + 0.3) * (0.95 + bead * 0.03)])))).flat(),
  ])

export const shopRow = () =>
  buildProp([
    box(rose, [2.3, 1.7, 0.9], [0, 0.85, 0]),
    box(cream, [2.35, 0.12, 0.98], [0, 1.75, 0]),
    box(roof, [2.3, 0.3, 0.7], [0, 1.95, -0.05]),
    ...[-0.62, 0.62].flatMap((x) => pane(x, 1.2, 0.46)),
    ...balcony(2.2, 0.72, 0.6),
    ...[-0.7, 0, 0.7].map((x, index) => box(index % 2 ? cream : mint, [0.68, 0.08, 0.4], [x, 0.56, 0.58], [0.4, 0, 0])),
    glow(box(lamp, [1.6, 0.3, 0.05], [0, 0.22, 0.46])),
  ])

export const slateRoof = () =>
  buildProp([
    box(plaster, [2, 0.8, 1.8], [0, 0.4, 0]),
    cone(roof, 1.6, 1, [0, 1.28, 0], [0, Math.PI / 4, 0], 4),
    box(sage, [0.5, 0.5, 0.5], [0, 1.1, 0.75]),
    cone(mint, 0.45, 0.35, [0, 1.52, 0.75], [0, Math.PI / 4, 0], 4),
    glow(box(lamp, [0.28, 0.3, 0.05], [0, 1.1, 1.02])),
    box('#4a3a5c', [0.28, 0.7, 0.28], [-0.55, 1.3, -0.3]),
  ])

export const droppedBeads = () =>
  buildProp([
    ...Array.from({ length: 9 }, (_, index) => gem([pink, gold, mint][index % 3], [0.09, 0.07, 0.09], [Math.sin(index * 0.7) * 0.55, 0.06, Math.cos(index * 0.9) * 0.35])),
    dome(gold, 0.16, 0.5, [0.2, 0.01, 0.1]),
  ])

export const beadBox = () =>
  buildProp([
    box('#3a6a78', [1.5, 0.85, 1.15], [0, 0.43, 0]),
    ...[-0.7, 0.7].map((x) => box(gold, [0.14, 0.92, 1.22], [x, 0.45, 0])),
    box(gold, [1.56, 0.12, 1.22], [0, 0.86, 0]),
    box('#3a6a78', [1.5, 0.14, 1.1], [0, 1.35, -0.7], [-1.0, 0, 0]),
    ...Array.from({ length: 12 }, (_, index) => glow(gem([pink, lamp, mint][index % 3], [0.17, 0.17, 0.17], [((index % 4) - 1.5) * 0.3, 1 + (index % 2) * 0.1, (Math.floor(index / 4) - 1) * 0.3]))),
    glow(gem(lamp, [0.15, 0.2, 0.08], [0, 0.45, 0.62])),
  ])
